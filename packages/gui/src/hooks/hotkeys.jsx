import hotkeys from 'hotkeys-js';

import { useEffect } from 'preact/hooks';

import { is } from '../utils/is';

export const useHotKeysEffect = (keys, scope, callback, autoUnbind) =>
  useEffect(() => {
    if (!keys) return;

    const options = { capture: true };
    if (typeof scope === 'function') {
      autoUnbind = callback;
      callback = scope;
    } else if (typeof scope === 'string') {
      options.scope = scope;
    } else {
      options.element = scope;
    }

    const keysStr = keys.toString();
    hotkeys(keysStr, options, callback);

    if (autoUnbind === true) {
      if (options.scope) {
        hotkeys.setScope(options.scope);
      }

      return () => {
        hotkeys.unbind(keysStr, options.scope);
        if (options.scope) {
          hotkeys.deleteScope(options.scope);
        }
      };
    }
  }, []);

export const HotKeys = (keys) => new HotKeyString(keys);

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
              key === 'cmd' || key === 'mod'
                ? is.mac
                  ? 'command'
                  : 'ctrl'
                : key === 'enter' || key === 'return'
                  ? is.mac
                    ? 'return'
                    : 'enter'
                  : key === 'back'
                    ? 'backspace'
                    : key === 'esc'
                      ? 'escape'
                      : key,
            )
            .map((key) => (key.length === 1 ? key : key.replace(/\b\w/g, (c) => c.toUpperCase())))
            .join('+'),
        )
        .join(','),
    );
  }
  trigger() {
    hotkeys.trigger(this.toString());
  }
  test(key) {
    return this.toString() === key;
  }
  toString(split = '+') {
    if (split !== '+') {
      return super.toString().replaceAll('+', split);
    }
    return super.toString();
  }
}

HotKeys.addScope = (scope) => hotkeys.setScope(scope);
HotKeys.removeScope = (scope) => hotkeys.deleteScope(scope);
HotKeys.currentScope = () => hotkeys.getScope();

// Global
HotKeys.Escape = HotKeys('esc');
HotKeys.Search = HotKeys('cmd+f');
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
HotKeys.BoardInfoPanel = HotKeys('cmd+i');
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
// Board menu
HotKeys.Run = HotKeys('cmd+return');
HotKeys.Stop = HotKeys('ctrl+esc');
// User menu
HotKeys.Settings = HotKeys('cmd+,');
// Terminal
HotKeys.TerminalControl = HotKeys('ctrl+a, ctrl+b, ctrl+c, ctrl+d, ctrl+e, ctrl+f');
HotKeys.TerminalRawRepl = HotKeys('ctrl+a');
HotKeys.TerminalExitRawRepl = HotKeys('ctrl+b');
HotKeys.TerminalStop = HotKeys('ctrl+c');
HotKeys.TerminalReset = HotKeys('ctrl+d');
HotKeys.TerminalPaste = HotKeys('ctrl+e');
HotKeys.TerminalSafeBoot = HotKeys('ctrl+f');
