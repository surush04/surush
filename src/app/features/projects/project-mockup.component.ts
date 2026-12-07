import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Bot, Brain, Kanban, LucideAngularModule, MapPin, Sparkles, Users, WifiOff } from 'lucide-angular';
import type { ProjectMockup } from '../../models/portfolio.models';

/**
 * Abstract, hand-built interface mockups — one visual identity per project.
 * They're illustrative only: no fake metrics, figures or screenshots.
 */
@Component({
  selector: 'app-project-mockup',
  imports: [LucideAngularModule],
  template: `
    <div class="mock" [attr.data-kind]="kind()" aria-hidden="true">
      <div class="win">
        <div class="win__bar"><i></i><i></i><i></i><span class="win__url"></span></div>
        <div class="win__body">
          @switch (kind()) {
            @case ('crm') {
              <aside class="crm-side">
                <b></b>
                @for (n of [1, 2, 3, 4, 5]; track n) {
                  <span [class.on]="n === 2"></span>
                }
              </aside>
              <div class="crm-main">
                <div class="crm-kpis">
                  @for (n of [1, 2, 3]; track n) {
                    <div class="kpi"><span></span><b></b></div>
                  }
                </div>
                <div class="crm-chart">
                  @for (h of [40, 62, 48, 75, 58, 88, 70, 95, 66, 80]; track $index) {
                    <span [style.height.%]="h"></span>
                  }
                </div>
                <div class="rows">
                  @for (n of [1, 2, 3]; track n) {
                    <div class="row"><i></i><span></span><em></em></div>
                  }
                </div>
              </div>
            }
            @case ('travel') {
              <div class="map">
                <svg viewBox="0 0 300 160" preserveAspectRatio="none">
                  <path class="route" d="M20 130 C 80 40, 140 150, 190 70 S 270 30, 285 40" />
                </svg>
                <span class="pin" style="left: 6%; top: 78%"><lucide-icon [img]="icons.MapPin" [size]="16" /></span>
                <span class="pin pin--b" style="left: 61%; top: 38%"><lucide-icon [img]="icons.MapPin" [size]="16" /></span>
                <span class="pin pin--c" style="left: 92%; top: 18%"><lucide-icon [img]="icons.MapPin" [size]="16" /></span>
              </div>
              <div class="trip">
                <div class="avatars">
                  @for (n of [1, 2, 3, 4]; track n) {
                    <i [style.--n]="n"></i>
                  }
                  <span><lucide-icon [img]="icons.Users" [size]="12" /></span>
                </div>
                <div class="lines"><span></span><span></span></div>
              </div>
            }
            @case ('business') {
              <div class="kanban">
                @for (col of kanban; track $index; let c = $index) {
                  <div class="col">
                    <b></b>
                    @for (n of col; track n; let k = $index) {
                      <div class="card" [class.ai]="c === 1 && k === 0">
                        @if (c === 1 && k === 0) {
                          <lucide-icon [img]="icons.Sparkles" [size]="12" />
                        }
                        <span></span><span></span>
                      </div>
                    }
                  </div>
                }
              </div>
              <div class="agent"><lucide-icon [img]="icons.Bot" [size]="14" /><span></span></div>
            }
            @case ('workforce') {
              <div class="sched">
                <div class="sched__head">
                  @for (n of [1, 2, 3, 4, 5, 6, 7]; track n) {
                    <span></span>
                  }
                </div>
                @for (r of rows; track $index) {
                  <div class="sched__row">
                    <i></i>
                    <div class="sched__track">
                      <span [style.left.%]="r[0]" [style.width.%]="r[1]"></span>
                    </div>
                  </div>
                }
              </div>
              <div class="offline"><lucide-icon [img]="icons.WifiOff" [size]="13" /><span></span></div>
            }
            @case ('ai') {
              <div class="ai">
                <svg class="net" viewBox="0 0 200 120">
                  @for (l of links; track $index) {
                    <line [attr.x1]="l[0]" [attr.y1]="l[1]" [attr.x2]="l[2]" [attr.y2]="l[3]" />
                  }
                  @for (n of nodes; track $index) {
                    <circle [attr.cx]="n[0]" [attr.cy]="n[1]" r="4" />
                  }
                </svg>
                <div class="chat">
                  <div class="bubble"><lucide-icon [img]="icons.Brain" [size]="12" /><span></span></div>
                  <div class="bubble bubble--me"><span></span></div>
                  <div class="bubble"><span class="typing"><i></i><i></i><i></i></span></div>
                </div>
              </div>
            }
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './project-mockup.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectMockupComponent {
  readonly kind = input.required<ProjectMockup>();
  readonly icons = { MapPin, Users, Sparkles, Bot, WifiOff, Brain, Kanban };

  readonly kanban = [[1, 2, 3], [1, 2], [1, 2, 3]];

  readonly rows: [number, number][] = [
    [4, 46],
    [30, 52],
    [12, 34],
    [52, 40],
    [20, 60],
  ];

  readonly nodes: [number, number][] = [
    [20, 30], [20, 90], [80, 15], [80, 60], [80, 105], [140, 35], [140, 85], [185, 60],
  ];
  readonly links: [number, number, number, number][] = [
    [20, 30, 80, 15], [20, 30, 80, 60], [20, 90, 80, 60], [20, 90, 80, 105], [20, 30, 80, 105],
    [80, 15, 140, 35], [80, 60, 140, 35], [80, 60, 140, 85], [80, 105, 140, 85], [80, 15, 140, 85],
    [140, 35, 185, 60], [140, 85, 185, 60],
  ];
}
