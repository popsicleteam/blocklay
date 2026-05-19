import hotkeys from 'hotkeys-js';

import { useEffect } from 'preact/hooks';
import { cn } from 'tailwind-variants';

import { is } from '../../lib/is';

import { CmdIcon, ShiftIcon, CtrlIcon, BackspaceIcon, EnterIcon } from './kbd-icons';

const unifiedKeys = (keys) =>
  keys
    .replace(/\s+/g, '')
    .split('+')
    .map((key) =>
      is.mac
        ? key === 'cmd'
          ? 'command'
          : key === 'enter'
            ? 'return'
            : key === 'back'
              ? 'backspace'
              : key
        : key === 'cmd'
          ? 'ctrl'
          : key === 'return'
            ? 'enter'
            : key === 'back'
              ? 'backspace'
              : key,
    )
    .join('+');

export const bindHotKeys = (keys, ...args) => hotkeys(keys, ...args);

export const unbindHotKeys = (keys) => hotkeys.unbind(keys);

export const useHotKeys = (keys, ...args) =>
  useEffect(() => {
    // Set scope if provided, otherwise use the first arg as scope
    const scope = args[0].scope ?? args[0];
    const hasScope = typeof scope === 'string';

    bindHotKeys(keys, ...args);
    if (hasScope) hotkeys.setScope(scope);

    return () => {
      unbindHotKeys(keys);
      if (hasScope) hotkeys.deleteScope(scope);
    };
  }, []);

export const Kbd = ({ class: classNames, keys }) => (
  <kbd
    class={cn(
      'text-xs px-1 h-4',
      'rounded-sm inline-flex gap-0.5 items-center',
      'bg-gray-200/40 dark:bg-gray-700/40',
      'group-hover:bg-gray-300/60 dark:group-hover:bg-gray-600/60',
      'border border-gray-200 dark:border-gray-700',
      'group-hover:border-gray-300 dark:group-hover:border-gray-600',
      classNames,
    )}
  >
    {keys
      .replace(/\s+/g, '')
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
            key.replace(/\b\w/g, (char) => char.toUpperCase())
          )
        ) : key === 'cmd' ? (
          `${i === 0 ? '' : '+'}Ctrl`
        ) : (
          `${i === 0 ? '' : '+'}${key.replace(/\b\w/g, (char) => char.toUpperCase())}`
        ),
      )}
  </kbd>
);

export const HotKeys = {
  Escape: unifiedKeys('esc'),
  // Status bar
  LeftDock: unifiedKeys('cmd+b'),
  BottomDock: unifiedKeys('cmd+j'),
  RightDock: unifiedKeys('cmd+k'),
  ToolboxPanel: unifiedKeys('cmd+u'),
  ExtensionsPanel: unifiedKeys('shift+cmd+x'),
  AgentPanel: unifiedKeys('cmd+/'),
  DataGraphPanel: unifiedKeys('cmd+g'),
  TerminalPanel: unifiedKeys('ctrl+`'),
  PropertySheetPanel: unifiedKeys('cmd+p'),
  FileExplorerPanel: unifiedKeys('shift+cmd+f'),
  DeviceInfoPanel: unifiedKeys('cmd+i'),
  // File menu
  New: unifiedKeys('cmd+n'),
  Open: unifiedKeys('cmd+o'),
  Save: unifiedKeys('cmd+s'),
  // Edit menu
  Undo: unifiedKeys('cmd+z'),
  Redo: unifiedKeys('shift+cmd+z'),
  Cut: unifiedKeys('cmd+x'),
  Copy: unifiedKeys('cmd+c'),
  Paste: unifiedKeys('cmd+v'),
  Delete: unifiedKeys('back'),
  // Device menu
  Run: unifiedKeys('cmd+return'),
  Stop: unifiedKeys('esc'),
  // User menu
  Settings: unifiedKeys('cmd+,'),
  // Terminal
  TerminalSearch: unifiedKeys('cmd+f'),
};
