import { useRef, useEffect, useCallback, useImperativeHandle } from 'preact/hooks';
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
import { HotKeys, useHotKeysEffect } from '../../lib/hotkeys';
import { SearchBox } from '../search-box/search-box';

import { lightTheme, darkTheme } from './terminal-theme';

const logger = createLogger('Terminal');

const CTRL_A = '\x01'; // raw repl
const CTRL_B = '\x02'; // exit raw repl
const CTRL_C = '\x03'; // ctrl-c
const CTRL_D = '\x04'; // reset (ctrl-d)
const CTRL_E = '\x05'; // paste mode (ctrl-e)
const CTRL_F = '\x06'; // safe boot (ctrl-f)

export function Terminal({ class: className, terminalRef, onChangeSize }) {
  const xtermRef = useRef(null);

  const searchVisible = useSignal(false);

  const searchValue = useSignal('');

  const { board, repl } = useBoard();

  const { waitforConnect } = useText({
    waitforConnect: <Text id="board.terminal.waitforConnect">Waiting for board connection...</Text>,
  });

  const closeSearch = useCallback(() => {
    searchVisible.value = false;
    xtermRef.view?.focus();
  }, []);

  const refreshTerminal = useCallback(() => {
    if (!xtermRef.view) return;
    xtermRef.view.clear();
    xtermRef.view.write('\x1b[2K\r');
    xtermRef.view.write(repl.value);
    if (!board.value) {
      xtermRef.view.write(waitforConnect);
    }
  }, [waitforConnect]);

  useLocaleEffect(() => {
    if (!board.peek()) refreshTerminal();
  });

  // 查询快捷键
  useHotKeysEffect([HotKeys.Search, HotKeys.Escape], this.__P, (_, handler) => {
    searchVisible.value = HotKeys.Search.test(handler.key);
    if (HotKeys.Escape.test(handler.key)) xtermRef.view?.focus();
    return false;
  });

  // CTRL+? 快捷键
  useHotKeysEffect(HotKeys.TerminalControl, this.__P, (_, handler) => {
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
    if (!xtermRef.view) return;
    xtermRef.view.options.theme = darkMode ? darkTheme : lightTheme;
  });

  useBoardEffect(() => {
    if (!xtermRef.view) return;

    xtermRef.view.options.cursorBlink = !!board.value;
    xtermRef.view.options.disableStdin = !board.value;

    if (board.value) {
      const readData = ({ detail: data }) => xtermRef.view.write(data);
      const dataWriter = xtermRef.view.onData((data) => board.value.write(data));

      board.value.addEventListener('data', readData);
      board.value.addEventListener('disconnect', () => {
        board.value.removeEventListener('data', readData);
        dataWriter.dispose(); // 取消监听
      });

      xtermRef.view.write('\x1b[2K\r');
    } else {
      if (repl.peek().length > 0) {
        xtermRef.view.write('\r\n');
        const cache = new Uint8Array(repl.value.length + 2);
        cache.set(repl.value);
        cache.set([13, 10], repl.value.length); // 加入 \r\n
        repl.value = cache;
      }
      xtermRef.view.write(waitforConnect);
    }
  });

  useImperativeHandle(
    terminalRef,
    () => ({
      focus: () => xtermRef.view?.focus(),
    }),
    [xtermRef.view],
  );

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
      xtermRef.view = xterm;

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
      {searchVisible.value && <SearchBox onClose={closeSearch} />}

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
