export type SceneType = 'cube' | 'moon' | 'metaball' | 'molten' | 'folder' | 'dash' | 'editorial';

export interface TemplateItem {
  id: string;
  title: string;
  author: string;
  avatarColor: string;
  category: 'Components' | 'Themes' | 'Templates' | 'Apps';
  price: number;
  copies: number;
  section: 'picked' | 'top' | 'all_only';
  rank?: number;
  sceneType: SceneType;
  prompt: string;
  code: string;
  isMine?: boolean;
}

export const INITIAL_TEMPLATES: TemplateItem[] = [
  {
    id: 'glass-cube',
    title: '3D Glass Cube Hero',
    author: 'Aarav',
    avatarColor: 'bg-emerald-500',
    category: 'Components',
    price: 0,
    copies: 412,
    section: 'picked',
    sceneType: 'cube',
    prompt:
      'Create a 3D Glass Cube Hero section in React Three Fiber + Tailwind CSS. Render floating iridescent glass cubes hovering above a minimal matte circular pedestal on a soft studio background, with an interactive color-palette dot switcher pill below.',
    code: `<div class="relative rounded-2xl bg-zinc-200 p-8 flex flex-col items-center">\n  <canvas id="glass-cube-canvas" class="w-full h-64"></canvas>\n</div>`,
  },
  {
    id: 'gravity-moon',
    title: 'Gravity Space Hero',
    author: 'Rohan',
    avatarColor: 'bg-indigo-500',
    category: 'Templates',
    price: 12,
    copies: 289,
    section: 'picked',
    sceneType: 'moon',
    prompt:
      'Build a pitch-black 3D space hero section using Three.js. Render a high-contrast lit moon surrounded by an orbiting asteroid debris ring on the right, paired with crisp monospace editorial typography ("Interfaces with their own gravity.") on the bottom-left.',
    code: `<section class="relative bg-black text-white min-h-[420px] flex items-end p-8">\n  <h1 class="text-3xl font-medium tracking-tight max-w-xs">Interfaces with<br>their own<br>gravity.</h1>\n</section>`,
  },
  {
    id: 'meatball-3d',
    title: 'Meatball — 3D Metaballs',
    author: 'Darrell',
    avatarColor: 'bg-purple-500',
    category: 'Components',
    price: 0,
    copies: 615,
    section: 'picked',
    sceneType: 'metaball',
    prompt:
      'Create an interactive 3D Metaball ("Meatball") component for React & Tailwind CSS. Use a WebGL fragment shader or gooey radial-gradient canvas where 5-7 glowing spheres organically merge and separate as they orbit and follow the user cursor.',
    code: `<div class="relative h-72 w-full rounded-2xl bg-zinc-950 overflow-hidden">\n  <canvas id="metaball-canvas" class="w-full h-full"></canvas>\n</div>`,
  },
  {
    id: 'molten-ink',
    title: 'Molten Ink Template',
    author: 'Kedhareswer',
    avatarColor: 'bg-orange-500',
    category: 'Templates',
    price: 0,
    copies: 684,
    section: 'top',
    rank: 1,
    sceneType: 'molten',
    prompt:
      'Build a creative agency & portfolio website using the Molten Ink Template style in React, Next.js, and Tailwind CSS. Feature a dark obsidian WebGL molten liquid-ink shader hero with metallic amber/chrome fluid ripples reacting to pointer movement.',
    code: `<section class="relative min-h-[420px] bg-[#070609] text-white overflow-hidden">\n  <canvas id="molten-ink-canvas" class="absolute inset-0 w-full h-full"></canvas>\n  <div class="relative z-10 p-10">Molten Ink Studio</div>\n</section>`,
  },
  {
    id: 'saas-dash',
    title: 'SaaS Project Dashboard',
    author: 'Kabir',
    avatarColor: 'bg-amber-500',
    category: 'Apps',
    price: 0,
    copies: 530,
    section: 'top',
    rank: 2,
    sceneType: 'dash',
    prompt:
      'Build a clean light-mode SaaS project management dashboard in Tailwind CSS with a left sidebar, 3 KPI metric cards (Total, Ended, Active), and a bottom analytics bar.',
    code: `<div class="grid grid-cols-3 gap-4 p-6 bg-zinc-100 rounded-2xl">\n  <div class="p-4 rounded-xl bg-emerald-700 text-white">24 Projects</div>\n</div>`,
  },
  {
    id: 'editorial-hero',
    title: 'Editorial Creator Portfolio',
    author: 'Neha',
    avatarColor: 'bg-rose-500',
    category: 'Themes',
    price: 9,
    copies: 410,
    section: 'top',
    rank: 3,
    sceneType: 'editorial',
    prompt:
      'Create a bold editorial portfolio landing page with oversized orange display typography, warm off-white paper background (#fafaf9), and a clean top navigation bar.',
    code: `<section class="bg-stone-50 text-center py-20"><h1 class="text-7xl font-black text-orange-600">ELIAS</h1></section>`,
  },
  {
    id: 'frosted-folder',
    title: '3D Frosted Glass Folder',
    author: 'Maya',
    avatarColor: 'bg-cyan-500',
    category: 'Components',
    price: 15,
    copies: 356,
    section: 'all_only',
    sceneType: 'folder',
    prompt:
      'Design an interactive 3D Frosted Glass Folder component in Tailwind + CSS 3D transforms. Show a translucent blue-tinted frosted glass document sleeve with a metallic binder clip that tilts toward the cursor on hover.',
    code: `<div class="rounded-2xl bg-zinc-950 p-10 flex items-center justify-center">\n  <div class="w-56 h-40 rounded-2xl bg-sky-400/20 backdrop-blur-xl border border-sky-300/30"></div>\n</div>`,
  },
];
