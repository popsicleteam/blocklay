import { useCallback } from 'preact/hooks';
import { useSignal, useComputed, batch } from '@preact/signals';

import { useStorage } from '@blocklay/storage';
import { createLogger } from '@blocklay/logger';

import { surface } from '../../theme/theme';

import { Button } from '../../components/button/button';
import { Tabs, TabItem } from '../../components/tabs/tabs';

import { SearchBox } from '../search-box/search-box';
import { CodeEditor } from '../code-editor/code-editor';
import { BlocksEditor } from '../blocks-editor/blocks-editor';

import { SearchIcon, CodeIcon } from './tabs-icon';

const logger = createLogger('TabsDock');

export function TabsDock() {
  const { info, snapshot, original, content, recent } = useStorage();

  const codingMode = useSignal(false);

  const searchBoxVisible = useSignal(false);

  const tabs = useComputed(() => {
    if (recent.value) {
      const items = Object.values(recent.value);
      if (info.value && !recent.value[info.value.path]) {
        items.push({ info: info.value });
      }
      return items;
    }
  });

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

    logger.info('Open file:', file.path);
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

  const toggleSearch = useCallback(() => {
    searchBoxVisible.value = !searchBoxVisible.value;
  }, []);

  const toggleCodingMode = useCallback(() => {
    batch(() => {
      searchBoxVisible.value = false;
      codingMode.value = !codingMode.value;
    });
  }, []);

  return (
    <div
      class={surface({
        class: 'flex-1 flex flex-col aria-hidden:hidden',
      })}
      aria-hidden={!info.value}
    >
      <div class="z-1 flex flex-col">
        <Tabs>
          {tabs.value?.map((tab) => (
            <TabItem
              key={tab.info.path}
              selected={tab.info.path === info.value?.path}
              dot={
                tab.info.path === info.value?.path
                  ? content.value && content.value !== original.value
                  : tab.content && tab.content !== tab.original
              }
              onClick={() => openFile(tab.info)}
              onClose={tab.info.path !== '/main.py' ? () => closeFile(tab.info) : null}
            >
              {tab.info.name}
            </TabItem>
          ))}
        </Tabs>

        <div
          class={surface({
            grain: 'white',
            class: 'z-2 h-10 px-1 flex items-center',
          })}
        >
          <div class="flex-1">
            <Button
              small
              ghost
              class="h-5 py-0.5 px-1"
            >
              {info.value?.path}
            </Button>
          </div>

          <div class="flex items-center gap-1">
            {codingMode.value && (
              <Button
                small
                icon
                ghost
                class="size-5 p-0.5 aria-checked:text-blue-500 dark:aria-checked:text-blue-400"
                aria-checked={searchBoxVisible.value}
                onClick={toggleSearch}
              >
                <SearchIcon />
              </Button>
            )}

            <Button
              small
              icon
              ghost
              class="size-5 p-0.5 aria-checked:text-blue-500 dark:aria-checked:text-blue-400"
              aria-checked={codingMode.value}
              onClick={toggleCodingMode}
            >
              <CodeIcon />
            </Button>
          </div>
        </div>
      </div>

      <BlocksEditor hidden={codingMode.value} />

      <CodeEditor
        hidden={!codingMode.value}
        searchBoxVisible={searchBoxVisible.value}
        onChangeSearchBoxVisible={useCallback((value) => (searchBoxVisible.value = value), [])}
      />
    </div>
  );
}
