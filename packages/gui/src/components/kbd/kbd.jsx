import { cn } from 'tailwind-variants';

import { is } from '../../utils/is';

import { CmdIcon, OptionIcon, ShiftIcon, CtrlIcon, BackspaceIcon, EnterIcon, EscapeIcon } from './kbd-icons';

const WinKeyMap = {
  escape: 'esc',
  command: 'ctrl',
  option: 'alt',
  return: 'enter',
};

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
          ) : key === 'option' ? (
            <OptionIcon />
          ) : key === 'shift' ? (
            <ShiftIcon />
          ) : key === 'ctrl' ? (
            <CtrlIcon />
          ) : key === 'backspace' ? (
            <BackspaceIcon />
          ) : key === 'return' ? (
            <EnterIcon />
          ) : key === 'escape' ? (
            <EscapeIcon />
          ) : (
            key.replace(/\b\w/g, (c) => c.toUpperCase())
          )
        ) : (
          (i === 0 ? '' : '+') + `${WinKeyMap[key] ?? key}`.replace(/\b\w/g, (c) => c.toUpperCase())
        ),
      )}
  </kbd>
);
