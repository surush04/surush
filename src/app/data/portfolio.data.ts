import {
  Award,
  Boxes,
  Code,
  Database,
  GraduationCap,
  Layers,
  Network,
  Palette,
  Server,
  Wrench,
} from 'lucide-angular';
import type {
  EducationItem,
  ExperienceItem,
  NavItem,
  Profile,
  Project,
  SkillGroup,
} from '../models/portfolio.models';

export const PROFILE: Profile = {
  fullName: 'Surushi Qalandar',
  firstName: 'Surushi',
  initials: 'SQ',
  email: 'qalandarshosurush@gmail.com',
  phone: '+992 000 406 246',
  phoneHref: 'tel:+992000406246',
  whatsappUrl: 'https://wa.me/992000406246',
  telegram: '@SurushQ',
  telegramUrl: 'https://t.me/SurushQ',
  photo: '/images/surushi.jpg',
  /** Second portrait, used in the About section. */
  photoAbout: '/images/surushi-about.jpg',
  /** Third portrait, used in the Experience section. */
  photoWork: '/images/surushi-work.jpg',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home' },
  { id: 'about' },
  { id: 'experience' },
  { id: 'skills' },
  { id: 'projects' },
  { id: 'contact' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    key: 'mdo',
    company: 'MDO Furuz',
    current: true,
    stack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
  },
  {
    key: 'fly',
    company: 'FLY.TJ',
    current: false,
    stack: ['React.js', 'JavaScript', 'REST API'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: 'frontend',
    icon: Code,
    skills: ['Angular', 'React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SCSS'],
  },
  { key: 'state', icon: Layers, skills: ['RxJS', 'Redux Toolkit'] },
  { key: 'ui', icon: Palette, skills: ['Bootstrap', 'Angular Material'] },
  { key: 'backend', icon: Server, skills: ['Node.js', 'NestJS'] },
  { key: 'database', icon: Database, skills: ['MySQL', 'SQLite', 'Prisma'] },
  { key: 'tools', icon: Wrench, skills: ['Git', 'GitHub', 'GitLab', 'Jira'] },
  { key: 'api', icon: Network, skills: ['REST API'] },
];

export const PROJECTS: Project[] = [
  {
    key: 'furuz',
    name: 'FuruzCRM',
    tech: ['Angular', 'TypeScript', 'REST API'],
    mockup: 'crm',
    palette: { from: '#1B3BFF', to: '#0A1240', accent: '#6EA0FF' },
  },
  {
    key: 'sayohon',
    name: 'Sayohon',
    tech: [],
    mockup: 'travel',
    palette: { from: '#00B3A4', to: '#06283D', accent: '#5CF2D6' },
  },
  {
    key: 'buzines',
    name: 'Buzines AI',
    tech: ['Angular', 'NestJS', 'Prisma', 'SQLite'],
    mockup: 'business',
    palette: { from: '#8B5CF6', to: '#1E0B4A', accent: '#C4A8FF' },
  },
  {
    key: 'workforce',
    name: 'Workforce Management',
    tech: ['Angular'],
    mockup: 'workforce',
    palette: { from: '#FF8A3D', to: '#3A1206', accent: '#FFC79E' },
  },
  {
    key: 'adolat',
    name: 'AdolatAI',
    tech: [],
    mockup: 'ai',
    palette: { from: '#E0457B', to: '#2A0718', accent: '#FF9CC0' },
  },
];

export const EDUCATION: EducationItem[] = [
  { key: 'softclub', icon: Boxes },
  { key: 'university', icon: GraduationCap },
  { key: 'accounting', icon: Award },
];

/** Used for the decorative tech marquee. */
export const TECH_MARQUEE = [
  'Angular',
  'TypeScript',
  'React.js',
  'RxJS',
  'NestJS',
  'Prisma',
  'SCSS',
  'Redux Toolkit',
  'Node.js',
  'REST API',
  'Angular Material',
  'Git',
];

