import { tv } from 'tailwind-variants';

export const surface = tv({
  base: [
    'select-none relative text-sm bg-gray-100 dark:bg-gray-900',
    'shadow-none shadow-gray-200 dark:shadow-gray-700',
  ],
  variants: {
    border: {
      t: 'border-t border-gray-200 dark:border-gray-700',
      b: 'border-b border-gray-200 dark:border-gray-700',
      l: 'border-l border-gray-200 dark:border-gray-700',
      r: 'border-r border-gray-200 dark:border-gray-700',
      x: 'border-x border-gray-200 dark:border-gray-700',
      y: 'border-y border-gray-200 dark:border-gray-700',
      xy: 'border border-gray-200 dark:border-gray-700',
    },
    grain: {
      white: 'bg-white dark:bg-gray-800',
      lines45: [
        'bg-[image:repeating-linear-gradient(45deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px]',
        '[--pattern-fg:var(--color-gray-950)]/5',
        'dark:[--pattern-fg:var(--color-white)]/10',
      ],
      lines315: [
        'bg-[image:repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px]',
        '[--pattern-fg:var(--color-gray-950)]/5',
        'dark:[--pattern-fg:var(--color-white)]/10',
      ],
    },
    shadow: {
      xs: 'shadow-sm',
      sm: 'shadow',
      md: 'shadow-md',
      lg: 'shadow-lg',
    },
  },
});
