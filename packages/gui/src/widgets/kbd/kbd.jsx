import { cn } from 'tailwind-variants';

import { is } from '../../lib/is';

import { CmdIcon, ShiftIcon, CtrlIcon, BackspaceIcon, EnterIcon } from './kbd-icons';

export const Kbd = ({ class: classNames, keys }) => (
  <kbd
    class={cn(
      'text-xs px-1 h-4',
      'rounded-sm inline-flex gap-0.5 items-center',
      'bg-gray-200/40 dark:bg-gray-700/40',
      'border border-gray-200 dark:border-gray-700',
      'not-group-aria-disabled:group-hover:bg-gray-300/60 dark:not-group-aria-disabled:group-hover:bg-gray-600/60',
      'not-group-aria-disabled:group-hover:border-gray-300 dark:not-group-aria-disabled:group-hover:border-gray-600',
      classNames,
    )}
  >
    {keys
      .toLowerCase()
      .split('+')
      .map((key, i) =>
        is.mac ? (
          key === 'command' ? (
            <CmdIcon />
          ) : key === 'shift' ? (
            <ShiftIcon />
          ) : key === 'ctrl' ? (
            <CtrlIcon />
          ) : key === 'backspace' ? (
            <BackspaceIcon />
          ) : key === 'return' ? (
            <EnterIcon />
          ) : (
            key.replace(/\b\w/g, (c) => c.toUpperCase())
          )
        ) : key === 'command' ? (
          `${i === 0 ? '' : '+'}Ctrl`
        ) : (
          `${i === 0 ? '' : '+'}${key.replace(/\b\w/g, (c) => c.toUpperCase())}`
        ),
      )}
  </kbd>
);
