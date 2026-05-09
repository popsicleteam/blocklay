import { useCallback } from 'preact/hooks';
import { cn } from 'tailwind-variants';

import { button } from '../../theme';

import { ChevronDownIcon } from './menu-icons';

export function MenuLabel({ children, text, actived, ...props }) {
  return (
    <span
      class={button({
        size: 'md',
        grain: 'ghost',
        class: 'group data-actived:bg-gray-200 dark:data-actived:bg-gray-700',
      })}
      data-actived={actived ? true : undefined}
      {...props}
    >
      <span>{text}</span>

      <span
        class={cn(
          'ml-1 w-5 p-1 opacity-30',
          'transition delay-50 duration-200 ease-in-out',
          'group-data-actived:rotate-180 group-data-actived:opacity-100',
        )}
      >
        <ChevronDownIcon />
      </span>

      {children}
    </span>
  );
}
