import { useRef, useEffect, useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { cn } from 'tailwind-variants';
import { Terminal as XTerm } from '@xterm/xterm';
import { WebglAddon } from '@xterm/addon-webgl';
import { FitAddon } from '@xterm/addon-fit';
import { SearchAddon } from '@xterm/addon-search';
import '@xterm/xterm/css/xterm.css';

import { HotKeys, bindHotKeys, unbindHotKeys } from '../kbd/kbd';

import { useThemeEffect, bg } from '../../theme/theme';
import { debounce } from '../../lib/debounce';
import { is } from '../../lib/is';
import { SearchBox } from '../search-box/search-box';

import { lightTheme, darkTheme } from './terminal-theme';

export function Terminal({ class: className, onChangeSize }) {
  const xtermRef = useRef(null);

  const searchBoxVisible = useSignal(false);

  const searchValue = useSignal('');

  const closeSearchBox = useCallback(() => {
    searchBoxVisible.value = false;
    xtermRef.terminal?.focus();
  }, []);

  useThemeEffect((darkMode) => {
    if (!xtermRef.terminal) return;
    xtermRef.terminal.options.theme = darkMode ? darkTheme : lightTheme;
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
      } catch (err) {
        // [TODO] 错误信息记录
      }

      const fitAddon = new FitAddon();
      xterm.loadAddon(fitAddon);

      // 监听父元素尺寸变化自动更新终端大小
      const resizer = new ResizeObserver(
        debounce(() => {
          fitAddon.fit();
          onChangeSize?.({ cols: xterm.cols, rows: xterm.rows });
        }),
      );
      resizer.observe(xtermRef.current);

      const searchAddon = new SearchAddon();
      xterm.loadAddon(searchAddon);

      // 查询快捷键
      bindHotKeys(HotKeys.TerminalSearch, () => {
        // 只有在终端聚焦时才显示搜索框
        if (xterm._core._renderService._coreBrowserService._isFocused) {
          xterm.blur();
          searchBoxVisible.value = true;
        }
        return false;
      });

      xterm.write(`>>> help()\n\n>>> 1 + 1\n2\n>>> `);

      return () => {
        xterm.clear();
        xterm.dispose();
        resizer.disconnect();
        unbindHotKeys(HotKeys.TerminalSearch);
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
