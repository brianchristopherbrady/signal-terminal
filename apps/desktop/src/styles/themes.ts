export type ThemeName = 'midnight' | 'matrix' | 'ember' | 'high-contrast';

export interface ThemeDefinition {
  name: ThemeName;
  label: string;
  description: string;
}

export const themes: ThemeDefinition[] = [
  { name: 'midnight', label: 'Midnight', description: 'Cool cyan and green on a deep terminal surface.' },
  { name: 'matrix', label: 'Matrix', description: 'Green phosphor terminal palette.' },
  { name: 'ember', label: 'Ember', description: 'Warm amber accents on a near-black shell.' },
  { name: 'high-contrast', label: 'High Contrast', description: 'Sharper borders and brighter text for readability.' },
];

export const defaultTheme: ThemeName = 'midnight';
const defaultStorageKey = 'signal-terminal-theme';

export function isThemeName(value: string): value is ThemeName {
  return themes.some((theme) => theme.name === value);
}

export function getStoredTheme(storageKey = defaultStorageKey, configuredTheme?: string): ThemeName {
  if (configuredTheme && isThemeName(configuredTheme)) {
    return configuredTheme;
  }

  const storedTheme = window.localStorage.getItem(storageKey);
  return storedTheme && isThemeName(storedTheme) ? storedTheme : defaultTheme;
}

export function applyTheme(theme: ThemeName, storageKey = defaultStorageKey) {
  window.localStorage.setItem(storageKey, theme);
}
