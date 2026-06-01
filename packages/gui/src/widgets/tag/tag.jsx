import { cn } from 'tailwind-variants';

export const Tag = ({ children, class: className, dot }) => (
  <span
    class={cn(
      'px-3 py-1 rounded-full inline-flex items-center gap-1',
      'text-xs text-white bg-gray-200 dark:bg-gray-700',
      className,
    )}
  >
    {dot && (
      <span
        class={cn('size-1.5 rounded-full', {
          'bg-amber-500 dark:bg-amber-400': dot === 'accent',
          'bg-emerald-500 dark:bg-emerald-400': dot === 'success',
          'bg-red-500 dark:bg-red-400': dot === 'error',
        })}
      ></span>
    )}
    {children}
  </span>
);
