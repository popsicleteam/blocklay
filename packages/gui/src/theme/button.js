import { tv } from 'tailwind-variants';

export const button = tv({
  base: [
    'select-none cursor-pointer inline-flex items-center flex-nowrap text-nowrap',
    'border border-transparent dark:border-transparent',
    'hover:shadow-none active:shadow-none] active:translate-y-px active:scale-99',
  ],
  variants: {
    size: {
      sm: 'text-xs h-6 px-2',
      md: 'text-sm h-7 px-3',
      default: 'text-base h-9 px-4',
      lg: 'text-lg h-11 px-5',
    },
    shape: {
      icon: 'rounded-sm [&>svg]:flex-1',
      default: 'rounded-sm',
      rounded: 'rounded-full',
    },
    grain: {
      default: [
        'bg-white dark:bg-gray-800',
        'hover:bg-gray-200 dark:hover:bg-gray-700',
        'border border-gray-200 dark:border-gray-700',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-gray-200)]',
        'dark:[--pattern-fg:var(--color-gray-700)]',
      ],
      primary: [
        'text-gray-50',
        'bg-violet-600 dark:bg-violet-500',
        'hover:bg-violet-700 dark:hover:bg-violet-600',
        'border border-violet-700 dark:border-violet-600',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-violet-700)]',
        'dark:[--pattern-fg:var(--color-violet-600)]',
      ],
      accent: [
        'text-gray-50',
        'bg-amber-500 dark:bg-amber-400',
        'border border-amber-600 dark:border-amber-500',
        'hover:bg-amber-600 dark:hover:bg-amber-500',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-amber-600)]',
        'dark:[--pattern-fg:var(--color-amber-500)]',
      ],
      success: [
        'text-gray-50',
        'bg-emerald-500 dark:bg-emerald-400',
        'hover:bg-emerald-600 dark:hover:bg-emerald-500',
        'border border-emerald-600 dark:border-emerald-500',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-emerald-600)]',
        'dark:[--pattern-fg:var(--color-emerald-500)]',
      ],
      warning: [
        'text-gray-50',
        'bg-red-500 dark:bg-red-400',
        'hover:bg-red-600 dark:hover:bg-red-500',
        'border border-red-600 dark:border-red-500',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-red-600)]',
        'dark:[--pattern-fg:var(--color-red-500)]',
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
