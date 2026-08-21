import { useRef, useCallback, useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { EditorView, keymap } from '@codemirror/view';
import { EditorState, Prec } from '@codemirror/state';
import { history } from '@codemirror/commands';

import { useStorage } from '@blocklay/storage';
import { createLogger } from '@blocklay/logger';

import { useThemeEffect } from '../../hooks/theme';
import { HotKeys } from '../../hooks/hotkeys';

import { is } from '../../utils/is';
import { surface, bg } from '../../theme/theme';

import { SearchBox } from '../search-box/search-box';

import { baseConfig } from './code-mirror-config';
import { historyCompartment, languageCompartment, codeLanguage, changeListener } from './edit-manage';
import { themeCompartment, staticTheme, lightTheme, darkTheme } from './theme';

const logger = createLogger('CodeEditor');

export function CodeEditor({ hidden, searchBoxVisible, onChangeSearchBoxVisible }) {
  const { info, snapshot, original, content, recent } = useStorage();

  const editorRef = useRef(null);

  const closeSearch = useCallback(() => {
    onChangeSearchBoxVisible(false);
  }, []);

  // 显示时自动焦点
  useEffect(() => {
    if (!hidden) {
      editorRef.view?.focus();
    }
  }, [hidden]);

  // 搜索框隐藏时焦点
  useEffect(() => {
    if (!searchBoxVisible) {
      editorRef.view?.focus();
    }
  }, [searchBoxVisible]);

  // 打开新文件
  useEffect(() => {
    if (!editorRef.view) return;
    if (!info.value) return;

    editorRef.view.focus();

    // 从缓存中恢复状态，避免重新配置语言和历史记录
    const cache = recent.value?.[info.value.path];
    if (cache?.state) {
      snapshot.value?.set(cache.state);
      return;
    }

    // 重新配置语言和历史记录
    editorRef.view.dispatch({
      effects: [historyCompartment.reconfigure([]), languageCompartment.reconfigure(codeLanguage(info.value.name))],
      changes: {
        from: 0,
        to: editorRef.view.state.doc.length,
        insert: content.value || original.value,
      },
    });
    editorRef.view.dispatch({
      effects: historyCompartment.reconfigure(history()),
    });
  }, [info.value]);

  useThemeEffect((darkMode) => {
    if (!editorRef.view) return;
    const newTheme = darkMode ? darkTheme : lightTheme;
    editorRef.view.dispatch({
      effects: themeCompartment.reconfigure(newTheme),
    });
  });

  useEffect(() => {
    if (editorRef.current) {
      // 自定义搜索快捷键行为
      const customKeymap = Prec.highest(
        keymap.of([
          {
            key: HotKeys.Search.toString('-').replaceAll('Command', 'Meta'), // CodeMirror 快捷键对齐
            preventDefault: true, // 确保不触发任何其他处理
            run() {
              onChangeSearchBoxVisible(true);
              return true;
            },
          },
          {
            key: HotKeys.Escape.toString(),
            preventDefault: true, // 确保不触发任何其他处理
            run() {
              onChangeSearchBoxVisible(false);
              return true;
            },
          },
        ]),
      );

      const editor = new EditorView({
        parent: editorRef.current,
        state: EditorState.create({
          doc: content.value || original.value || '',
          extensions: [
            baseConfig,
            staticTheme,
            customKeymap,
            historyCompartment.of(history()),
            languageCompartment.of(codeLanguage(info.value?.name)),
            themeCompartment.of(is.darkMode ? darkTheme : lightTheme),
            changeListener((doc) => (content.value = doc)),
          ],
        }),
      });
      editorRef.view = editor;

      // 状态快照工具，用于切换文件时保存/恢复状态
      snapshot.value = {
        get: () => editor.state,
        set: (state) => editor.setState(state),
      };

      return () => {
        editor.destroy();
        snapshot.value = null;
      };
    }
  }, []);

  return (
    <div
      class={surface({
        class: 'flex-1 flex flex-col aria-hidden:hidden',
      })}
      aria-hidden={hidden}
    >
      {searchBoxVisible && <SearchBox onClose={closeSearch} />}

      <div class="relative flex-1">
        <div
          class={bg({
            class: ['absolute w-full h-full overflow-auto text-base', 'border-t border-gray-200 dark:border-gray-700'],
          })}
          ref={editorRef}
        ></div>
      </div>
    </div>
  );
}
