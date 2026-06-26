import { tv } from 'tailwind-variants';

export const bg = tv({
  base: 'relative bg-white dark:bg-gray-800',
  variants: {
    grain: {
      surface: 'bg-gray-100 dark:bg-gray-900',
      sink: 'bg-gray-200/40 dark:bg-gray-700/40',
      dots: [
        'bg-[image:radial-gradient(circle_at_2px_2px,var(--pattern-fg)_1px,transparent_1px)] bg-[length:24px_24px] bg-fixed',
        '[--pattern-fg:var(--color-gray-950)]/5',
        'dark:[--pattern-fg:var(--color-white)]/5',
      ],
      grid: [
        'bg-[image:repeating-linear-gradient(0deg,var(--pattern-fg)_0px,var(--pattern-fg)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,var(--pattern-fg)_0px,var(--pattern-fg)_1px,transparent_1px,transparent_24px)] bg-fixed',
        '[--pattern-fg:var(--color-gray-950)]/3',
        'dark:[--pattern-fg:var(--color-white)]/3',
      ],
    },
  },
});
