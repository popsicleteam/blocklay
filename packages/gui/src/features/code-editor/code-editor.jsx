import { useRef, useCallback, useEffect } from 'preact/hooks';
import { useComputed, useSignal, batch } from '@preact/signals';
import { cn } from 'tailwind-variants';
import { EditorView, keymap } from '@codemirror/view';
import { EditorState, Prec } from '@codemirror/state';
import { history } from '@codemirror/commands';

import { useStorage } from '@blocklay/storage';
import { createLogger } from '@blocklay/logger';

import { useThemeEffect } from '../../hooks/theme';
import { HotKeys } from '../../hooks/hotkeys';

import { is } from '../../utils/is';
import { surface, bg } from '../../theme/theme';
import { Tabs, TabItem } from '../../components/tabs/tabs';

import { SearchBox } from '../search-box/search-box';

import { baseConfig } from './code-mirror-config';
import { historyCompartment, languageCompartment, codeLanguage, changeListener } from './edit-manage';
import { themeCompartment, staticTheme, lightTheme, darkTheme } from './theme';

const logger = createLogger('CodeEditor');

export function CodeEditor({ hidden }) {
  const editorRef = useRef(null);

  const searchVisible = useSignal(false);

  const searchValue = useSignal('');

  const { info, snapshot, original, content, recent } = useStorage();

  const tabs = useComputed(() => {
    if (recent.value) {
      const items = Object.values(recent.value);
      if (info.value && !recent.value[info.value.path]) {
        items.push({ info: info.value });
      }
      return items;
    }
  });

  const closeSearch = useCallback(() => {
    searchVisible.value = false;
    editorRef.view?.focus();
  }, []);

  const openFile = useCallback(async (file) => {
    batch(() => {
      // 缓存当前更改的
      if (info.value) {
        recent.value = {
          ...recent.value,
          [info.value.path]: {
            info: info.value,
            content: content.value,
            original: original.value,
            state: snapshot.value?.get(),
          },
        };
      }

      // 打开缓存的
      const cache = recent.value?.[file.path];
      if (cache) {
        info.value = cache.info;
        content.value = cache.content;
        original.value = cache.original;
      }
    });
  }, []);

  const closeFile = useCallback((file) => {
    batch(() => {
      const oldRecent = recent.value ? Object.entries(recent.value) : [];
      recent.value = Object.fromEntries(oldRecent.filter(([path]) => path !== file.path));

      // 打开临近的文档
      if (info.value.path === file.path) {
        const newRecent = Object.values(recent.value);
        let index = oldRecent.findIndex(([path]) => path === file.path);
        index = Math.min(Math.max(index, 0), newRecent.length - 1);
        info.value = newRecent[index]?.info;
      }
    });

    logger.info('Close file:', file.path);
  }, []);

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
            historyCompartment.of(history()),
            languageCompartment.of(codeLanguage()),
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
        view.destroy();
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
      {tabs.value?.length > 0 && (
        <Tabs>
          {tabs.value.map((tab) => (
            <TabItem
              key={tab.info.path}
              selected={tab.info.path === info.value?.path}
              dot={
                tab.info.path === info.value?.path
                  ? content.value && content.value !== original.value
                  : tab.content && tab.content !== tab.original
              }
              onClick={() => openFile(tab.info)}
              onClose={() => closeFile(tab.info)}
            >
              {tab.info.name}
            </TabItem>
          ))}
        </Tabs>
      )}

      {info.value && (
        <div
          class={surface({
            grain: 'white',
            border: !searchVisible.value ? 'b' : undefined,
            class: 'h-10 px-2 flex items-center',
          })}
        >
          <span class="flex-1">{info.value.path}</span>

          <div class="flex items-center"></div>
        </div>
      )}

      {searchVisible.value && <SearchBox onClose={closeSearch} />}

      <div class="relative flex-1">
        <div
          class={bg({
            class: cn('absolute w-full h-full overflow-auto text-base', {
              hidden: !info.value,
            }),
          })}
          ref={editorRef}
        ></div>
      </div>
    </div>
  );
}
