import { useRef, useEffect, useCallback, useImperativeHandle } from 'preact/hooks';
import { cn } from 'tailwind-variants';
import { useText, Text } from 'preact-i18n';
import { Terminal as XTerm } from '@xterm/xterm';
import { WebglAddon } from '@xterm/addon-webgl';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';

import { useLocaleEffect } from '@blocklay/i18n';
import { createLogger } from '@blocklay/logger';

import { useThemeEffect } from '../../hooks/theme';
import { useBoard, useBoardEffect } from '../../hooks/board';

import { is } from '../../utils/is';
import { debounce } from '../../utils/debounce';

import { bg } from '../../theme/theme';

import { lightTheme, darkTheme } from './terminal-theme';

const logger = createLogger('Terminal');

export function Terminal({ class: className, terminalRef, onChangeSize }) {
  const xtermRef = useRef(null);

  const { board, repl } = useBoard();

  const { waitforConnect } = useText({
    waitforConnect: <Text id="board.waitforConnect">Waiting for board connection...</Text>,
  });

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
        board.value?.removeEventListener('data', readData);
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
          onChangeSize?.({ cols: xterm.cols, rows: xterm.rows });
        }, 10),
      );
      resizer.observe(xtermRef.current);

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
    <div class="relative flex-1">
      <div
        class={bg({
          class: cn('absolute w-full h-full px-1.5 py-0.5', 'flex flex-col-reverse overflow-clip', className),
        })}
        ref={xtermRef}
      ></div>
    </div>
  );
}
