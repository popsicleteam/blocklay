import hotkeys from 'hotkeys-js';

import { useEffect } from 'preact/hooks';
import { cn } from 'tailwind-variants';

import { is } from '../../lib/is';

import { CmdIcon, ShiftIcon, CtrlIcon, BackspaceIcon, EnterIcon } from './kbd-icons';

export const useHotKeysEffect = (keys, ...args) =>
  useEffect(() => {
    const keysStr = keys.toString();
    hotkeys(keysStr, ...args);
    return () => hotkeys.unbind(keysStr);
  }, []);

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

export const HotKeys = (keys) => new HotKeyString(keys);

HotKeys.addScope = (scope) => hotkeys.setScope(scope);
HotKeys.removeScope = (scope) => hotkeys.deleteScope(scope);
HotKeys.isScope = (scope) => hotkeys.getScope() === scope;

class HotKeyString extends String {
  constructor(keys) {
    super(
      keys
        .replace(/\s+/g, '')
        .split(',') // ctrl+a,ctrl+b
        .map((key) =>
          key
            .split('+') // ctrl+a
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
            .join('+'),
        )
        .join(','),
    );
  }
  trigger() {
    hotkeys.trigger(this.toString());
  }
}

// Global
HotKeys.Escape = HotKeys('esc');
// Status bar
HotKeys.LeftDock = HotKeys('cmd+b');
HotKeys.BottomDock = HotKeys('cmd+j');
HotKeys.RightDock = HotKeys('cmd+k');
HotKeys.ToolboxPanel = HotKeys('cmd+u');
HotKeys.ExtensionsPanel = HotKeys('shift+cmd+x');
HotKeys.AgentPanel = HotKeys('cmd+/');
HotKeys.DataGraphPanel = HotKeys('cmd+g');
HotKeys.TerminalPanel = HotKeys('ctrl+`');
HotKeys.PropertySheetPanel = HotKeys('cmd+p');
HotKeys.FileExplorerPanel = HotKeys('shift+cmd+f');
HotKeys.DeviceInfoPanel = HotKeys('cmd+i');
// File menu
HotKeys.New = HotKeys('cmd+n');
HotKeys.Open = HotKeys('cmd+o');
HotKeys.Save = HotKeys('cmd+s');
// Edit menu
HotKeys.Undo = HotKeys('cmd+z');
HotKeys.Redo = HotKeys('shift+cmd+z');
HotKeys.Cut = HotKeys('cmd+x');
HotKeys.Copy = HotKeys('cmd+c');
HotKeys.Paste = HotKeys('cmd+v');
HotKeys.Delete = HotKeys('back');
// Device menu
HotKeys.Run = HotKeys('cmd+return');
HotKeys.Stop = HotKeys('esc');
// User menu
HotKeys.Settings = HotKeys('cmd+,');
// Terminal
HotKeys.TerminalSearch = HotKeys('cmd+f');
HotKeys.TerminalControl = HotKeys('ctrl+a, ctrl+b, ctrl+c, ctrl+d, ctrl+e, ctrl+f');
HotKeys.TerminalRawRepl = HotKeys('ctrl+a');
HotKeys.TerminalExitRawRepl = HotKeys('ctrl+b');
HotKeys.TerminalStop = HotKeys('ctrl+c');
HotKeys.TerminalReset = HotKeys('ctrl+d');
HotKeys.TerminalPaste = HotKeys('ctrl+e');
HotKeys.TerminalSafeBoot = HotKeys('ctrl+f');
