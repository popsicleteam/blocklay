import { cn } from 'tailwind-variants';

import { button } from '../../theme/button';

import { ChevronDownIcon } from './menu-icons';

export const MenuLabel = ({ children, text, actived, ...props }) => (
  <span
    class={button({
      grain: 'ghost',
      class: 'group aria-actived:bg-gray-200 dark:aria-actived:bg-gray-700',
    })}
    aria-actived={actived}
    {...props}
  >
    <span>{text}</span>

    <span
      class={cn(
        'ml-1 w-5 p-1 opacity-30',
        'transition delay-50 duration-200 ease-in-out',
        'group-aria-actived:rotate-180 group-aria-actived:opacity-100',
      )}
    >
      <ChevronDownIcon />
    </span>

    {children}
  </span>
);
