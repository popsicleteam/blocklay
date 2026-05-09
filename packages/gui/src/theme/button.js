import { tv } from 'tailwind-variants';

export const button = tv({
  base: [
    'select-none cursor-pointer inline-flex items-center',
    'border border-transparent dark:border-transparent',
    'hover:shadow-none active:shadow-none] active:translate-y-px active:scale-99',
  ],
  variants: {
    size: {
      sm: 'text-xs h-6 px-2',
      md: 'text-sm h-7 px-3',
      default: 'text-md h-9 px-4',
      lg: 'text-md h-11 px-5',
    },
    shape: {
      icon: 'rounded-sm',
      default: 'rounded-sm',
      rounded: 'rounded-full',
    },
    grain: {
      default: [
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
        'hover:bg-gray-200/40 dark:hover:bg-gray-700/40',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-gray-200)]/40',
        'dark:[--pattern-fg:var(--color-gray-700)]/40',
      ],
      primary: [
        'text-gray-50',
        'bg-violet-600 dark:bg-violet-500 border border-violet-800 dark:border-violet-700',
        'hover:bg-violet-800 dark:hover:bg-violet-700',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-violet-800)]',
        'dark:[--pattern-fg:var(--color-violet-700)]',
      ],
      ghost: 'bg-transparent dark:bg-transparent hover:bg-gray-200 dark:hover:bg-gray-700',
    },
  },
  compoundVariants: [
    {
      size: 'sm',
      shape: 'icon',
      class: 'size-6 p-1',
    },
    {
      size: 'md',
      shape: 'icon',
      class: 'size-7 p-1.5',
    },
    {
      size: 'default',
      shape: 'icon',
      class: 'size-9 p-2',
    },
    {
      size: 'lg',
      shape: 'icon',
      class: 'size-11 p-2.5',
    },
  ],
  defaultVariants: { size: 'default', shape: 'default', grain: 'default' },
});
