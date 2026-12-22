import { useStored } from './storage';

const light = { dark: false, bg: '#F0F4FF', card: '#FFFFFF', text: '#2B2D42', muted: '#6B7280', border: '#D1D5DB', primary: '#3D5AFE' };
const dark = { dark: true, bg: '#000000', card: '#1C1C1C', text: '#FFFFFF', muted: '#A1A1AA', border: '#333333', primary: '#4F46E5' };

export type Colors = typeof light;

export function useTheme() {
  const [isDark, setDark] = useStored('dark', false);
  return { c: isDark ? dark : light, toggle: () => setDark((v) => !v) };
}
