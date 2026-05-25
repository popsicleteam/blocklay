import { useRef, useCallback, useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { EditorView, keymap } from '@codemirror/view';
import { EditorState, Prec } from '@codemirror/state';

import { useThemeEffect, bg } from '../../theme/theme';
import { is } from '../../lib/is';
import { HotKeys } from '../../lib/hotkeys';
import { Tabs, TabItem } from '../tabs/tabs';
import { SearchBox } from '../search-box/search-box';

import { baseConfig } from './code-mirror-config';
import { staticTheme, themeCompartment } from './static-theme';
import { lightTheme } from './light-theme';
import { darkTheme } from './dark-theme';

export function CodeEditor({ hidden }) {
  const editorRef = useRef(null);

  const searchVisible = useSignal(false);

  const searchValue = useSignal('');

  const closeSearch = useCallback(() => {
    searchVisible.value = false;
    editorRef.view?.focus();
  }, []);

  useThemeEffect((darkMode) => {
    if (editorRef.view) {
      const newTheme = darkMode ? darkTheme : lightTheme;
      editorRef.view.dispatch({
        effects: themeCompartment.reconfigure(newTheme),
      });
    }
  });

  useEffect(() => {
    if (editorRef.current) {
      // 自定义快捷键
      const customKeymap = Prec.highest(
        keymap.of([
          {
            key: HotKeys.Search.toString('-').replaceAll('Command', 'Meta'), // CodeMirror 快捷键对齐
            preventDefault: true, // 确保不触发任何其他处理
            run() {
              searchVisible.value = true;
              return true;
            },
          },
          {
            key: HotKeys.Escape.toString(),
            preventDefault: true, // 确保不触发任何其他处理
            run() {
              searchVisible.value = false;
              editorRef.view?.focus();
              return true;
            },
          },
        ]),
      );

      const editor = new EditorView({
        parent: editorRef.current,
        state: EditorState.create({
          doc: '',
          extensions: [
            baseConfig,
            staticTheme,
            customKeymap,
            themeCompartment.of(is.darkMode ? darkTheme : lightTheme),
          ],
        }),
      });
      editorRef.view = editor;

      return () => {
        view.destroy();
      };
    }
  }, []);

  return (
    <div
      class={bg({
        class: 'flex-1 flex flex-col aria-hidden:hidden',
      })}
      aria-hidden={hidden}
    >
      <Tabs>
        <TabItem>untitled</TabItem>
      </Tabs>

      {searchVisible.value && <SearchBox onClose={closeSearch} />}

      <div class="relative flex-1">
        <div
          class="absolute w-full h-full overflow-auto"
          ref={editorRef}
        ></div>
      </div>
    </div>
  );
}
