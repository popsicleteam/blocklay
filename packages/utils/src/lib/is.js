import { isDarkMode } from '../theme/theme';

export const is = {
  get darkMode() {
    return isDarkMode();
  },
  get mac() {
    return /Mac/i.test(navigator.platform || navigator.userAgent);
  },
  get win32() {
    return /Win/i.test(navigator.platform || navigator.userAgent);
  },
  get linux() {
    return /Linux/i.test(navigator.platform || navigator.userAgent);
  },
  get desktop() {
    return /Win|Mac|Linux/i.test(navigator.platform || navigator.userAgent);
  },
};
