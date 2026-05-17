import { useCallback } from 'preact/hooks';
import { cn } from 'tailwind-variants';

import { Kbd } from '../kbd/kbd';

const CheckIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M5 12l5 5l10 -10" />
  </svg>
);

export const MenuItem = ({ children, disabled, checked, icon, kbd, onClick }) => (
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
        class="-ml-1 mr-1 w-4 inline-block"
        data-checkable
      >
        {checked && <CheckIcon />}
      </span>
      <span
        class="-ml-1 mr-1 w-4 inline-block"
        data-icon
      >
        {icon}
      </span>
      {children}
    </span>
    {kbd && <Kbd keys={kbd} />}
  </li>
);

export const MenuLine = () => <li class="mx-2 mb-[1px] pt-[1px] border-b border-gray-200 dark:border-gray-700"></li>;
