export const subbrandConfigs = {
  ah: {
    name: 'Ash Designs',
    navItems: [
      // { label: 'Garden Party', path: 'gardenparty' },
      { label: 'Loliware', path: '/loliware/web' },
      { label: 'Game Hive', path: '/gamehive/app' },
      { label: 'Coo App', path: '/coo/coo-about' },
      { label: 'Meet Ash', path: 'about' },
    ],
  },
  gamehive: {
    name: 'Game Hive',
    navItems: [
      { label: 'App', path: 'app' },
      { label: 'Back', path: '/' },
    ],
  },
  coo: {
    name: 'Coo',
    navItems: [
      { label: 'About', path: 'coo-about' },
      { label: 'Brand', path: 'coo-brand' },
      { label: 'Process', path: 'coo-process' },
      { label: 'Back', path: '/' },
    ],
  },
  loliware: {
    name: 'LoliWare',
    navItems: [
      { label: 'Info', path: 'info' },
      { label: 'Website', path: 'web' },
      { label: 'Branding', path: 'brand' },
      { label: 'Process', path: 'process' },
      { label: 'Back', path: '/' },
    ],
  },
} as const;

export type SubbrandKey = keyof typeof subbrandConfigs;
