import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal, effect } from '@preact/signals';

const theme = signal(localStorage['ui.theme'] ?? 'system');

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;

// sync theme with localStorage and dark mode preference
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

const updateTheme = () => {
  if (theme.value === 'system') {
    delete localStorage['ui.theme'];
  } else {
    localStorage['ui.theme'] = theme.value;
  }
  document.documentElement.classList.toggle(
    'dark',
    theme.value === 'dark' || (!('ui.theme' in localStorage) && darkModeMediaQuery.matches),
  );
};

darkModeMediaQuery.addEventListener('change', updateTheme);
effect(updateTheme);
