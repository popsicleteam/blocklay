import { cn } from 'tailwind-variants';

import { surface } from '../../theme/surface';

export { MenuItem, MenuLine } from './menu-item';

export const Menu = ({ children, checkable, withIcon, compact }) => (
  <ul
    class={surface({
      border: 'xy',
      shadow: 'sm',
      class: cn(
        'rounded-md overflow-hidden inline-flex flex-col',
        'inset-shadow-[var(--pattern-fg)_0_-2px_0_0]',
        '[--pattern-fg:var(--color-gray-200)]/40',
        'dark:[--pattern-fg:var(--color-gray-700)]/40',
        compact ? 'min-w-32' : 'min-w-48',
        {
          ['[&_[data-checkable]]:hidden']: !checkable,
          ['[&_[data-icon]]:hidden']: !withIcon,
        },
      ),
    })}
  >
    {children}
  </ul>
);
