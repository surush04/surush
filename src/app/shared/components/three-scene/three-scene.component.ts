import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import type * as THREE from 'three';
import { AnimationService } from '../../../core/services/animation.service';
import { ThemeService } from '../../../core/services/theme.service';
import type { Theme } from '../../../models/portfolio.models';

interface Floater {
  mesh: THREE.Object3D;
  base: THREE.Vector3;
  speed: number;
  amp: number;
  phase: number;
  spin: THREE.Vector3;
}

/** Waypoints for the hero "core" as the page scrolls (x, y, z, scale). */
const CORE_PATH: [number, number, number, number][] = [
  [3.6, 0.4, -1.5, 1], // hero — behind the portrait
  [-4.2, 0.2, -3, 0.85], // about
  [4.4, -0.4, -3.5, 0.75], // experience
  [0, 0, -6, 1.25], // skills — big & far
  [-4, 0.5, -3, 0.8], // projects
  [3.2, 0, -2, 0.95], // contact
];

const PALETTE: Record<Theme, { a: number; b: number; core: number; wire: number; fog: number }> = {
  dark: { a: 0x477bff, b: 0x8b5cf6, core: 0x0e1430, wire: 0x6f8dff, fog: 0x080b14 },
  light: { a: 0x3466ee, b: 0x7646ea, core: 0xdfe5ff, wire: 0x3466ee, fog: 0xf3f5fb },
};

/**
 * Full-page WebGL backdrop: a glassy icosahedron "core", orbiting
 * geometric floaters and a particle field. Reacts to pointer + scroll,
 * pauses when the tab is hidden and renders a single static frame for
 * prefers-reduced-motion. Everything is disposed on destroy.
 */
@Component({
  selector: 'app-three-scene',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      opacity: 0;
      transition: opacity 1.6s ease;
    }
    :host(.is-ready) {
      opacity: 1;
    }
    canvas {
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThreeSceneComponent {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly animation = inject(AnimationService);
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private three?: typeof THREE;
  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private core?: THREE.Group;
  private coreSolid?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  private coreWire?: THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private ring?: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private particles?: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  private lights: { a?: THREE.PointLight; b?: THREE.PointLight } = {};
  private floaters: Floater[] = [];
  private lastTime = 0;
  private elapsed = 0;

  private frameId = 0;
  private running = false;
  private destroyed = false;
  private pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  private scroll = { p: 0, tp: 0 };
  private cleanups: (() => void)[] = [];

  constructor() {
    afterNextRender(() => void this.init());

    effect(() => {
      const theme = this.theme.theme();
      this.applyTheme(theme);
    });

    inject(DestroyRef).onDestroy(() => this.dispose());
  }

  // ---------------------------------------------------------------------------
  private async init(): Promise<void> {
    const canvas = this.canvasRef().nativeElement;
    if (!this.supportsWebGL()) return;

    const T = (this.three = await import('three'));
    if (this.destroyed) return;

    const mobile = this.animation.isMobile();

    const renderer = (this.renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: !mobile,
      powerPreference: 'high-performance',
    }));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.outputColorSpace = T.SRGBColorSpace;

    const scene = (this.scene = new T.Scene());
    scene.fog = new T.FogExp2(PALETTE.dark.fog, 0.045);

    const camera = (this.camera = new T.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100));
    camera.position.set(0, 0, 12);

    // Lighting — blue & violet rim lights around the core
    scene.add(new T.AmbientLight(0xffffff, 0.35));
    const key = new T.DirectionalLight(0xffffff, 1.2);
    key.position.set(2, 4, 6);
    scene.add(key);
    this.lights.a = new T.PointLight(PALETTE.dark.a, 60, 30, 1.6);
    this.lights.a.position.set(-5, 2, 4);
    this.lights.b = new T.PointLight(PALETTE.dark.b, 60, 30, 1.6);
    this.lights.b.position.set(5, -2, 3);
    scene.add(this.lights.a, this.lights.b);

    this.buildCore(T);
    this.buildFloaters(T, mobile);
    this.buildParticles(T, mobile ? 520 : 1600);

    this.applyTheme(this.theme.theme());
    this.bindEvents();
    this.onScroll();
    this.scroll.p = this.scroll.tp;

    this.host.nativeElement.classList.add('is-ready');

    if (this.animation.reducedMotion()) {
      this.renderStatic();
    } else {
      this.start();
    }
  }

  private buildCore(T: typeof THREE): void {
    const group = (this.core = new T.Group());

    const solidGeo = new T.IcosahedronGeometry(1.55, 1);
    const solidMat = new T.MeshPhysicalMaterial({
      color: PALETTE.dark.core,
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      flatShading: true,
      emissive: 0x1a2a6e,
      emissiveIntensity: 0.25,
    });
    this.coreSolid = new T.Mesh(solidGeo, solidMat);

    const wireGeo = new T.EdgesGeometry(new T.IcosahedronGeometry(2.15, 1));
    const wireMat = new T.LineBasicMaterial({ color: PALETTE.dark.wire, transparent: true, opacity: 0.35 });
    this.coreWire = new T.LineSegments(wireGeo, wireMat);

    const ringGeo = new T.TorusGeometry(3.1, 0.012, 8, 160);
    const ringMat = new T.MeshBasicMaterial({ color: PALETTE.dark.b, transparent: true, opacity: 0.55 });
    this.ring = new T.Mesh(ringGeo, ringMat);
    this.ring.rotation.set(Math.PI / 2.4, 0.3, 0);

    group.add(this.coreSolid, this.coreWire, this.ring);
    this.scene!.add(group);
  }

  private buildFloaters(T: typeof THREE, mobile: boolean): void {
    const shapes: { geo: THREE.BufferGeometry; pos: [number, number, number]; color: 'a' | 'b' }[] = [
      { geo: new T.TorusKnotGeometry(0.42, 0.13, 120, 16), pos: [-5.2, 2.6, -2], color: 'b' },
      { geo: new T.OctahedronGeometry(0.55), pos: [-3.4, -2.8, 0], color: 'a' },
      { geo: new T.TorusGeometry(0.45, 0.16, 16, 48), pos: [6.2, 3, -4], color: 'a' },
      { geo: new T.TetrahedronGeometry(0.5), pos: [1.2, -3.6, -1], color: 'b' },
      { geo: new T.DodecahedronGeometry(0.4), pos: [-1.5, 3.8, -5], color: 'a' },
      { geo: new T.OctahedronGeometry(0.32), pos: [6.5, -2.6, -1.5], color: 'b' },
    ];
    const list = mobile ? shapes.slice(0, 3) : shapes;

    for (const s of list) {
      const mat = new T.MeshPhysicalMaterial({
        color: s.color === 'a' ? PALETTE.dark.a : PALETTE.dark.b,
        metalness: 0.4,
        roughness: 0.25,
        clearcoat: 1,
        flatShading: true,
        emissive: s.color === 'a' ? PALETTE.dark.a : PALETTE.dark.b,
        emissiveIntensity: 0.18,
      });
      const mesh = new T.Mesh(s.geo, mat);
      mesh.userData['tone'] = s.color;
      const base = new T.Vector3(...s.pos);
      mesh.position.copy(base);
      this.scene!.add(mesh);
      this.floaters.push({
        mesh,
        base,
        speed: 0.4 + Math.random() * 0.5,
        amp: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        spin: new T.Vector3(Math.random() * 0.5, Math.random() * 0.6, Math.random() * 0.3),
      });
    }
  }

  private buildParticles(T: typeof THREE, count: number): void {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const a = new T.Color(PALETTE.dark.a);
    const b = new T.Color(PALETTE.dark.b);
    const c = new T.Color();

    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 16;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.4;
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 6;
      c.copy(a).lerp(b, Math.random());
      colors.set([c.r, c.g, c.b], i * 3);
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(positions, 3));
    geo.setAttribute('color', new T.BufferAttribute(colors, 3));

    const mat = new T.PointsMaterial({
      size: 0.09,
      map: this.makeDotTexture(T),
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    this.particles = new T.Points(geo, mat);
    this.scene!.add(this.particles);
  }

  private makeDotTexture(T: typeof THREE): THREE.Texture {
    const size = 64;
    const cvs = document.createElement('canvas');
    cvs.width = cvs.height = size;
    const ctx = cvs.getContext('2d')!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new T.CanvasTexture(cvs);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  // ---------------------------------------------------------------------------
  private bindEvents(): void {
    const onPointer = (e: PointerEvent) => {
      this.pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => this.onScroll();
    const onResize = () => this.onResize();
    const onVisibility = () => {
      if (document.hidden) this.stop();
      else if (!this.animation.reducedMotion()) this.start();
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    this.cleanups.push(() => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    });
  }

  private onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scroll.tp = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (this.animation.reducedMotion()) {
      this.scroll.p = this.scroll.tp;
      this.renderStatic();
    }
  }

  private onResize(): void {
    if (!this.renderer || !this.camera) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (this.animation.reducedMotion()) this.renderStatic();
  }

  private start(): void {
    if (this.running || !this.renderer) return;
    this.running = true;
    this.lastTime = performance.now();
    const loop = (now: number) => {
      if (!this.running) return;
      // Clamp the delta so a resumed tab doesn't jump.
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this.elapsed += dt;
      this.update(dt, this.elapsed);
      this.renderer!.render(this.scene!, this.camera!);
      this.frameId = requestAnimationFrame(loop);
    };
    this.frameId = requestAnimationFrame(loop);
  }

  private stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  private renderStatic(): void {
    if (!this.renderer) return;
    this.update(0, 1.2);
    this.renderer.render(this.scene!, this.camera!);
  }

  private update(dt: number, t: number): void {
    const mobile = this.animation.isMobile();
    const ease = Math.min(1, dt * 3.2 || 1);

    // Smooth pointer + scroll
    this.pointer.x += (this.pointer.tx - this.pointer.x) * Math.min(1, dt * 2.5 || 1);
    this.pointer.y += (this.pointer.ty - this.pointer.y) * Math.min(1, dt * 2.5 || 1);
    this.scroll.p += (this.scroll.tp - this.scroll.p) * ease;

    // Core follows its scroll path
    const [x, y, z, s] = this.samplePath(this.scroll.p);
    const core = this.core!;
    const mx = mobile ? x * 0.25 : x;
    core.position.set(mx + this.pointer.x * 0.35, y + Math.sin(t * 0.8) * 0.18 - this.pointer.y * 0.25, z);
    const scale = (mobile ? 0.75 : 1) * s;
    core.scale.setScalar(scale);
    this.coreSolid!.rotation.set(t * 0.12 + this.pointer.y * 0.4, t * 0.18 + this.pointer.x * 0.6, 0);
    this.coreWire!.rotation.set(-t * 0.08, -t * 0.1 + this.scroll.p * Math.PI, 0);
    this.ring!.rotation.z = t * 0.15 + this.scroll.p * 4;

    // Floaters bob, spin and drift with scroll for depth
    for (const f of this.floaters) {
      f.mesh.position.x = f.base.x + this.pointer.x * (0.4 + f.base.z * -0.08);
      f.mesh.position.y =
        f.base.y + Math.sin(t * f.speed + f.phase) * f.amp + this.scroll.p * (f.base.z + 6) * 1.2 - this.pointer.y * 0.3;
      f.mesh.rotation.x += f.spin.x * (dt || 0.016);
      f.mesh.rotation.y += f.spin.y * (dt || 0.016);
      f.mesh.rotation.z += f.spin.z * (dt || 0.016);
    }

    // Particle field slowly turns, camera breathes with scroll
    this.particles!.rotation.y = t * 0.015 + this.scroll.p * 1.2;
    this.particles!.rotation.x = this.scroll.p * 0.4;

    const cam = this.camera!;
    cam.position.x = this.pointer.x * 0.6;
    cam.position.y = -this.pointer.y * 0.4;
    cam.position.z = 12 - Math.sin(this.scroll.p * Math.PI) * 2;
    cam.lookAt(0, 0, -2);
  }

  private samplePath(p: number): [number, number, number, number] {
    const n = CORE_PATH.length - 1;
    const f = p * n;
    const i = Math.min(n - 1, Math.floor(f));
    const k = f - i;
    const e = k * k * (3 - 2 * k); // smoothstep between waypoints
    const a = CORE_PATH[i];
    const b = CORE_PATH[i + 1];
    return [0, 1, 2, 3].map((j) => a[j] + (b[j] - a[j]) * e) as [number, number, number, number];
  }

  // ---------------------------------------------------------------------------
  private applyTheme(theme: Theme): void {
    const T = this.three;
    if (!T || !this.scene) return;
    const pal = PALETTE[theme];
    const light = theme === 'light';

    (this.scene.fog as THREE.FogExp2).color.setHex(pal.fog);
    this.coreSolid!.material.color.setHex(pal.core);
    this.coreSolid!.material.emissive.setHex(light ? 0x000000 : 0x1a2a6e);
    this.coreWire!.material.color.setHex(pal.wire);
    this.coreWire!.material.opacity = light ? 0.45 : 0.35;
    this.ring!.material.color.setHex(pal.b);
    this.lights.a!.color.setHex(pal.a);
    this.lights.b!.color.setHex(pal.b);

    const pm = this.particles!.material;
    pm.blending = light ? T.NormalBlending : T.AdditiveBlending;
    pm.opacity = light ? 0.55 : 0.9;
    pm.size = light ? 0.07 : 0.09;
    pm.needsUpdate = true;

    for (const f of this.floaters) {
      const m = (f.mesh as THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>).material;
      const hex = f.mesh.userData['tone'] === 'a' ? pal.a : pal.b;
      m.color.setHex(hex);
      m.emissive.setHex(hex);
      m.emissiveIntensity = light ? 0.05 : 0.18;
    }

    if (this.animation.reducedMotion()) this.renderStatic();
  }

  private supportsWebGL(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && canvas.getContext('webgl2'));
    } catch {
      return false;
    }
  }

  private dispose(): void {
    this.destroyed = true;
    this.stop();
    this.cleanups.forEach((fn) => fn());
    this.cleanups = [];

    this.scene?.traverse((obj) => {
      const o = obj as THREE.Mesh;
      o.geometry?.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      for (const m of mats) {
        (m as THREE.PointsMaterial).map?.dispose();
        m.dispose();
      }
    });
    this.scene?.clear();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = undefined;
    this.scene = undefined;
    this.floaters = [];
  }
}
