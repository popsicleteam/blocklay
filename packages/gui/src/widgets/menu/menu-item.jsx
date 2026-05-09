import { useCallback } from 'preact/hooks';
import { cn } from 'tailwind-variants';

import { kbd } from '../../lib/kbd';

const CheckIcon = () => (
  <svg
    fill="none"
    viewBox="0 0 24 24"
    stroke-width="1.5"
    stroke="currentColor"
  >
    <path
      stroke-linecap="round"
      stroke-linejoin="round"
      d="m4.5 12.75 6 6 9-13.5"
    />
  </svg>
);

export const MenuItem = ({ children, disabled, checked, icon, kbd: keys, onClick }) => (
  <li
    class={cn(
      'px-3 py-1.5 w-full text-nowrap group',
      'inline-flex items-center justify-between',
      disabled ? 'opacity-50' : 'hover:bg-gray-200 dark:hover:bg-gray-700',
    )}
    onClick={!disabled && onClick}
    onPointerDown={useCallback((e) => e.stopPropagation(), [])}
  >
    <span class="mr-4 inline-flex items-center">
      <span
        class="-ml-1 mr-1 p-0.5 w-4 inline-block"
        data-checkable
      >
        {checked && <CheckIcon />}
      </span>
      <span
        class="-ml-1 mr-1 p-0.5 w-4 inline-block"
        data-icon
      >
        {icon}
      </span>
      {children}
    </span>
    {keys && (
      <span
        class={cn(
          'text-xs px-1 h-4',
          'rounded-sm inline-flex gap-0.5 items-center',
          'bg-gray-200/40 dark:bg-gray-700/40',
          'group-hover:bg-gray-300/60 dark:group-hover:bg-gray-600/60',
          'border border-gray-200 dark:border-gray-700',
          'group-hover:border-gray-300 dark:group-hover:border-gray-600',
        )}
      >
        {kbd(keys)}
      </span>
    )}
  </li>
);
