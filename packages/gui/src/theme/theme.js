import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal, effect } from '@preact/signals';

export { bg } from './bg';
export { button } from './button';
export { surface } from './surface';

const theme = signal(localStorage['ui.theme'] ?? 'system');

const ThemeContext = createContext(theme);

export const useTheme = () => useContext(ThemeContext);

export const useThemeEffect = (callback) => useEffect(() => callback(isDarkMode()), [theme.value]);

export const ThemeProvider = ({ children }) => <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;

export const isDarkMode = () =>
  theme.value.includes('dark') || (!('ui.theme' in localStorage) && darkModeMediaQuery.matches);

// sync theme with localStorage and dark mode preference
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

const updateTheme = (e) => {
  if (theme.value.includes('system')) {
    delete localStorage['ui.theme'];
    if (e) theme.value = `system.${darkModeMediaQuery.matches ? 'dark' : 'light'}`;
  } else {
    localStorage['ui.theme'] = theme.value;
  }
  document.documentElement.classList.toggle('dark', isDarkMode());
};

darkModeMediaQuery.addEventListener('change', updateTheme);
effect(updateTheme);
