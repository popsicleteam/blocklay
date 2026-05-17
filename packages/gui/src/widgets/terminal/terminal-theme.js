const colors = {
  red: 'oklch(63.7% 0.237 25.331)',
  brightred: 'oklch(80.8% 0.114 19.571)',
  green: 'oklch(72.3% 0.219 149.579)',
  brightgreen: 'oklch(87.1% 0.15 154.449)',
  yellow: 'oklch(79.5% 0.184 86.047)',
  brightyellow: 'oklch(94.5% 0.129 101.54)',
  blue: 'oklch(62.3% 0.214 259.815)',
  brightblue: 'oklch(80.9% 0.105 251.813)',
  magenta: 'oklch(66.7% 0.295 322.15)',
  brightmagenta: 'oklch(83.3% 0.145 321.434)',
  cyan: 'oklch(71.5% 0.143 215.221)',
  brightcyan: 'oklch(86.5% 0.127 207.078)',
};

export const lightTheme = {
  cursor: 'oklch(62.3% 0.214 259.815)',
  foreground: 'oklch(27.8% 0.033 256.848)',
  background: '#fff',
  selectionBackground: 'oklch(0.929 0.013 255.508)',
  black: 'oklch(21% 0.034 264.665)',
  brightblack: 'oklch(55.1% 0.027 264.364)',
  brightcyan: 'oklch(86.5% 0.127 207.078)',
  white: 'oklch(92.8% 0.006 264.531)',
  brightwhite: 'oklch(98.5% 0.002 247.839)',
  ...colors,
};

export const darkTheme = {
  cursor: 'oklch(70.7% 0.165 254.624)',
  foreground: 'oklch(98.5% 0.002 247.839)',
  background: 'oklch(27.8% 0.033 256.848)',
  selectionBackground: 'oklch(0.372 0.044 257.287)',
  black: 'oklch(0.208 0.042 265.755)',
  brightblack: 'oklch(0.554 0.046 257.417)',
  white: 'oklch(0.869 0.022 252.894)',
  brightwhite: '#fff',
  ...colors,
};
