export interface TreeTheme {
  id: string;
  name: string;
  subtitle: string;
  swatch: [string, string];
  accent: string;
  /** 6 color stops wrapping smoothly along the spiral star ribbons */
  starPalette: [string, string, string, string, string, string];
  /** Translucent hollow bubble gradient (lower skirt -> upper crown) */
  bubbleLow: string;
  bubbleHigh: string;
  /** Swirling galaxy stardust base (inner bright core -> outer diffuse halo) */
  dustCore: string;
  dustOuter: string;
  /** Sky aurora borealis curtain colors */
  auroraPrimary: string;
  auroraSecondary: string;
  /** Apex 4-point star topper */
  topperCore: string;
  topperHalo: string;
  /** Subtle ambient backdrop vignette */
  bgCenter: string;
  bgEdge: string;
  /** Snow tint */
  snowTint: string;
  /** Bloom calibration per palette */
  bloomStrength: number;
}

export const TREE_THEMES: TreeTheme[] = [
  {
    id: 'aurora-prism',
    name: 'Aurora Prism',
    subtitle: 'Iridescent 4-point stars · Emerald aurora',
    swatch: ['#7ef5c5', '#d08bff'],
    accent: '#7ef5c5',
    starPalette: [
      '#ffc933', // vivid buttercup gold
      '#ff6e4a', // lush coral tangerine
      '#ff5cc8', // radiant cotton-candy pink
      '#7d6bff', // deep luminous periwinkle-violet
      '#2ed8ff', // vivid glacier sky cyan
      '#3eff92', // radiant neon mint
    ],
    bubbleLow: '#4be8dc',
    bubbleHigh: '#b78cff',
    dustCore: '#ffe0a3',
    dustOuter: '#d9964a',
    auroraPrimary: '#1ef585',
    auroraSecondary: '#15b8cc',
    topperCore: '#ebffff',
    topperHalo: '#8ff6ff',
    bgCenter: '#0a0d14',
    bgEdge: '#040508',
    snowTint: '#edf6ff',
    bloomStrength: 0.36,
  },
  {
    id: 'frost-crystal',
    name: 'Frost Crystal',
    subtitle: 'Glacial snow & cyan · Polar night',
    swatch: ['#9be7ff', '#6b8cff'],
    accent: '#9be7ff',
    starPalette: [
      '#e8f9ff', // diamond snow white
      '#84ecff', // glacier cyan
      '#38b6ff', // crystal sky
      '#587cff', // winter sapphire
      '#9699ff', // frost periwinkle
      '#47f0de', // polar aqua
    ],
    bubbleLow: '#70e2ff',
    bubbleHigh: '#a8bdff',
    dustCore: '#d8f1ff',
    dustOuter: '#5d8fd1',
    auroraPrimary: '#36ddff',
    auroraSecondary: '#5866ff',
    topperCore: '#ffffff',
    topperHalo: '#a3ebff',
    bgCenter: '#070d18',
    bgEdge: '#03050a',
    snowTint: '#f2faff',
    bloomStrength: 0.38,
  },
  {
    id: 'gilded-noel',
    name: 'Gilded Noel',
    subtitle: 'Champagne gold · Warm holiday glow',
    swatch: ['#ffd27d', '#ff6e6e'],
    accent: '#ffd27d',
    starPalette: [
      '#ffdc73', // champagne gold
      '#ffa826', // molten amber gold
      '#ff4d42', // warm holiday crimson
      '#35cc74', // pine emerald
      '#ffc947', // honey gold
      '#ff7c4d', // warm rose copper
    ],
    bubbleLow: '#ffc670',
    bubbleHigh: '#ff8da3',
    dustCore: '#ffe09c',
    dustOuter: '#c97b30',
    auroraPrimary: '#3ad47e',
    auroraSecondary: '#e8a238',
    topperCore: '#fff8db',
    topperHalo: '#ffd06b',
    bgCenter: '#110c09',
    bgEdge: '#050404',
    snowTint: '#fff7ea',
    bloomStrength: 0.37,
  },
  {
    id: 'sakura-dream',
    name: 'Sakura Dream',
    subtitle: 'Blush starlight · Rose nebula',
    swatch: ['#ff9ed2', '#d2a8ff'],
    accent: '#ffa6d5',
    starPalette: [
      '#ffd6e8', // pearl blush
      '#ff7cc2', // sakura blossom
      '#ff4fa1', // rose quartz
      '#c073ff', // dreamy lilac
      '#ff9c6e', // warm peach cream
      '#948cff', // opal lavender
    ],
    bubbleLow: '#ff8cc8',
    bubbleHigh: '#c796ff',
    dustCore: '#ffd6e6',
    dustOuter: '#d4749c',
    auroraPrimary: '#f05ec0',
    auroraSecondary: '#8c66ff',
    topperCore: '#fff2f8',
    topperHalo: '#ff96d0',
    bgCenter: '#120a14',
    bgEdge: '#050308',
    snowTint: '#fff2f8',
    bloomStrength: 0.38,
  },
  {
    id: 'cyber-neon',
    name: 'Cyber Neon',
    subtitle: 'Electric cyan & violet · Midnight pulse',
    swatch: ['#33f6ff', '#ff47c2'],
    accent: '#42f5ff',
    starPalette: [
      '#1ef5ff', // laser cyan
      '#2eff8b', // cyber lime-mint
      '#ff2eb8', // hot synth magenta
      '#8842ff', // ultraviolet
      '#2ea2ff', // neon azure
      '#ff4d8c', // plasma rose
    ],
    bubbleLow: '#24ebff',
    bubbleHigh: '#ff52d4',
    dustCore: '#8cf7ff',
    dustOuter: '#8d42ff',
    auroraPrimary: '#ff2ec0',
    auroraSecondary: '#1aeaff',
    topperCore: '#e8ffff',
    topperHalo: '#4df4ff',
    bgCenter: '#090716',
    bgEdge: '#030309',
    snowTint: '#e6f7ff',
    bloomStrength: 0.42,
  },
];

export function getThemeById(id: string | null | undefined): TreeTheme {
  return TREE_THEMES.find((t) => t.id === id) ?? TREE_THEMES[0];
}
