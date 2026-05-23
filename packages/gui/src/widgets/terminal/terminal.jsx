import { useRef, useEffect, useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { cn } from 'tailwind-variants';
import { useText, Text } from 'preact-i18n';
import { Terminal as XTerm } from '@xterm/xterm';
import { WebglAddon } from '@xterm/addon-webgl';
import { FitAddon } from '@xterm/addon-fit';
import { SearchAddon } from '@xterm/addon-search';
import '@xterm/xterm/css/xterm.css';

import { useLocaleEffect } from '@blocklay/i18n';
import { createLogger } from '@blocklay/logger';

import { useThemeEffect, bg } from '../../theme/theme';
import { useBoard, useBoardEffect } from '../../lib/board';
import { debounce } from '../../lib/debounce';
import { is } from '../../lib/is';
import { SearchBox } from '../search-box/search-box';
import { HotKeys, useHotKeysEffect } from '../kbd/kbd';

import { lightTheme, darkTheme } from './terminal-theme';

const logger = createLogger('Terminal');

const CTRL_A = '\x01'; // raw repl
const CTRL_B = '\x02'; // exit raw repl
const CTRL_C = '\x03'; // ctrl-c
const CTRL_D = '\x04'; // reset (ctrl-d)
const CTRL_E = '\x05'; // paste mode (ctrl-e)
const CTRL_F = '\x06'; // safe boot (ctrl-f)

export function Terminal({ class: className, onChangeSize }) {
  const xtermRef = useRef(null);

  const searchBoxVisible = useSignal(false);

  const searchValue = useSignal('');

  const { board, repl } = useBoard();

  const { waitforConnect } = useText({
    waitforConnect: <Text id="board.terminal.waitforConnect">Waiting for board connection...</Text>,
  });

  const closeSearchBox = useCallback(() => {
    searchBoxVisible.value = false;
    xtermRef.terminal?.focus();
  }, []);

  const refreshTerminal = useCallback(() => {
    if (!xtermRef.terminal) return;
    xtermRef.terminal.clear();
    xtermRef.terminal.write('\x1b[2K\r');
    xtermRef.terminal.write(repl.value);
    if (!board.value) {
      xtermRef.terminal.write(waitforConnect);
    }
  }, [waitforConnect]);

  useLocaleEffect(() => {
    if (!board.peek()) refreshTerminal();
  });

  // 查询快捷键
  useHotKeysEffect(HotKeys.TerminalSearch, () => {
    // 快捷键与系统浏览器冲突，必须全局设置
    if (HotKeys.isScope('terminal')) {
      xtermRef.terminal.blur();
      searchBoxVisible.value = true;
    }
    return false;
  });

  // CTRL+? 快捷键
  useHotKeysEffect(HotKeys.TerminalControl, 'terminal', (_, handler) => {
    if (!board.value) return false; // 只有连接设备后才能用
    switch (handler.key) {
      case HotKeys.TerminalRawRepl.toString():
        return board.value.write(CTRL_A);
      case HotKeys.TerminalExitRawRepl.toString():
        return board.value.write(CTRL_B);
      case HotKeys.TerminalStop.toString():
        return board.value.write(CTRL_C);
      case HotKeys.TerminalReset.toString():
        return board.value.write(CTRL_D);
      case HotKeys.TerminalPaste.toString():
        return board.value.write(CTRL_E);
      case HotKeys.TerminalSafeBoot.toString():
        return board.value.write(CTRL_F);
    }
    return false;
  });

  useThemeEffect((darkMode) => {
    if (!xtermRef.terminal) return;
    xtermRef.terminal.options.theme = darkMode ? darkTheme : lightTheme;
  });

  useBoardEffect(() => {
    if (!xtermRef.terminal) return;

    xtermRef.terminal.options.cursorBlink = !!board.value;
    xtermRef.terminal.options.disableStdin = !board.value;

    if (board.value) {
      const readData = ({ detail: data }) => xtermRef.terminal.write(data);
      const dataWriter = xtermRef.terminal.onData((data) => board.value.write(data));

      board.value.addEventListener('data', readData);
      board.value.addEventListener('disconnect', () => {
        board.value.removeEventListener('data', readData);
        dataWriter.dispose(); // 取消监听
      });

      xtermRef.terminal.write('\x1b[2K\r');
    } else {
      if (repl.peek().length > 0) {
        xtermRef.terminal.write('\r\n');
        const cache = new Uint8Array(repl.value.length + 2);
        cache.set(repl.value);
        cache.set([13, 10], repl.value.length); // 加入 \r\n
        repl.value = cache;
      }
      xtermRef.terminal.write(waitforConnect);
    }
  });

  useEffect(() => {
    if (xtermRef.current) {
      const xterm = new XTerm({
        cols: 20,
        rows: 10,
        convertEol: true,
        disableStdin: true,
        cursorBlink: false,
        cursorStyle: 'block',
        cursorInactiveStyle: 'outline',
        fontFamily: '"Cascadia Code", Menlo, monospace',
        fontSize: 14,
        lineHeight: 1.2,
        windowsMode: is.win32,
        macOptionIsMeta: is.mac,
        macOptionClickForcesSelection: is.mac,
        theme: is.darkMode ? darkTheme : lightTheme,
      });
      xterm.open(xtermRef.current);
      xterm.focus();
      xtermRef.terminal = xterm;

      // 如果支持 WebGL 则启用
      try {
        const webglAddon = new WebglAddon();
        webglAddon.onContextLoss(() => webglAddon.dispose());
        xterm.loadAddon(webglAddon);
      } catch (e) {
        logger.error(e);
      }

      const fitAddon = new FitAddon();
      xterm.loadAddon(fitAddon);

      // 监听父元素尺寸变化自动更新终端大小
      const resizer = new ResizeObserver(
        debounce(() => {
          fitAddon.fit();
          refreshTerminal();
          onChangeSize?.({ cols: xterm.cols, rows: xterm.rows });
        }),
      );
      resizer.observe(xtermRef.current);

      const searchAddon = new SearchAddon();
      xterm.loadAddon(searchAddon);

      // 只有聚焦后才能使用快捷键
      xterm.textarea.addEventListener('focus', () => HotKeys.addScope('terminal'));
      xterm.textarea.addEventListener('blur', () => HotKeys.removeScope('terminal'));

      xterm.write(repl.value);
      if (!board.value) xterm.write(waitforConnect);

      return () => {
        xterm.clear();
        xterm.dispose();
        resizer.disconnect();
      };
    }
  }, []);

  return (
    <>
      {searchBoxVisible.value && <SearchBox onClose={closeSearchBox} />}

      <div class="relative flex-1">
        <div
          class={bg({
            class: cn('absolute w-full h-full px-1.5 py-0.5', className),
          })}
          ref={xtermRef}
        ></div>
      </div>
    </>
  );
}
