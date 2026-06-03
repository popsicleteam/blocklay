import { cn } from 'tailwind-variants';

import { button } from '../../theme/button';
import { Button } from '../../components/button/button';

import { ChevronDownIcon } from './menu-icons';

export const MenuLabel = ({ children, text, selected, ...props }) => (
  <Button
    ghost
    class="group aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700"
    aria-selected={selected}
    {...props}
  >
    <span>{text}</span>

    <span
      class={cn(
        'ml-1 w-5 p-1 opacity-30',
        'transition delay-50 duration-200 ease-in-out',
        'group-aria-selected:rotate-180 group-aria-selected:opacity-100',
      )}
    >
      <ChevronDownIcon />
    </span>

    {children}
  </Button>
);
