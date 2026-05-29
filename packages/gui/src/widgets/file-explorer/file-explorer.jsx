import { useCallback } from 'preact/hooks';
import { useSignalEffect, batch } from '@preact/signals';
import { cn } from 'tailwind-variants';
import { Text } from 'preact-i18n';

import { createLogger } from '@blocklay/logger';

import { useBoard } from '../../lib/board';
import { useFile } from '../../lib/file';
import { ChipIcon } from '../status-bar/dock-icons';

import { FileItem } from './file-item';

const logger = createLogger('FileExplorer');

const findLI = (e) => {
  if (!e || e.tagName.toLowerCase() === 'ul') return null;
  return e.parentElement.tagName.toLowerCase() === 'li' ? e.parentElement : findLI(e.parentElement);
};

const lookupSupported = (filename) => /\.(txt|py|json|csv|md)$/i.test(filename);

const updateFiles = (files, indexed, value) => {
  if (indexed.length === 0) return value;
  const [index, ...rest] = indexed;
  if (rest.length === 0) {
    return [...files.slice(0, index), value, ...files.slice(index + 1)];
  }
  const file = files[index];
  if (file.items) {
    file.items = updateFiles(file.items, rest, value);
    return [...files.slice(0, index), file, ...files.slice(index + 1)];
  }
  return [...files.slice(0, index), file, ...files.slice(index + 1)];
};

export function FileExplorer() {
  const { board, files, utils: boardUtils } = useBoard();

  const { info, snapshot, original, content, recent } = useFile();

  const toogleFolder = useCallback(async (e, folder, indexed) => {
    if (folder.items) {
      folder.dir = folder.dir === 1 ? folder.items : 1;
    } else {
      const li = findLI(e.target);
      li?.setAttribute('aria-busy', 'true'); // 显示载入中图标
      try {
        const unsortFiles = await boardUtils.value?.getFiles(folder.path);
        folder.items = unsortFiles?.sort((a, b) => !a.dir - !b.dir);
        folder.dir = folder.items;
        logger.info('Loaded folder:', folder.path);
      } catch (error) {
        logger.error('Failed to load folder:', folder.path, error);
      } finally {
        li?.removeAttribute('aria-busy');
      }
    }
    files.value = updateFiles(files.value, indexed, folder);
  }, []);

  const openFile = useCallback(async (e, file) => {
    if (file.dir) return;
    if (!lookupSupported(file.name)) return;

    // 打开新文件
    let newFile;
    if (!recent.value[file.path]) {
      const li = findLI(e.target);
      li?.setAttribute('aria-busy', 'true'); // 显示载入中图标
      try {
        newFile = await boardUtils.value?.readFile(file.path);
        logger.info('Loaded file:', file.path);
      } catch (error) {
        logger.error('Failed to load file:', file.path, error);
      } finally {
        li?.removeAttribute('aria-busy');
      }
    }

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
      const cache = recent.value[file.path];
      if (cache) {
        info.value = cache.info;
        content.value = cache.content;
        original.value = cache.original;
        return;
      }

      if (newFile) {
        info.value = file;
        content.value = '';
        original.value = newFile;
      }
    });
  }, []);

  const mapFiles = useCallback((files, indexed = []) => {
    return files?.map((file, index) => (
      <>
        <FileItem
          file={file}
          key={file.path}
          selected={info.value?.path === file.path}
          indexed={indexed}
          onClick={(e) => (file.dir ? toogleFolder(e, file, [...indexed, index]) : openFile(e, file))}
        />
        {Array.isArray(file.dir) && mapFiles(file.dir, [...indexed, index])}
      </>
    ));
  }, []);

  useSignalEffect(async () => {
    if (files.value) return;
    const unsortFiles = await boardUtils.value?.getFiles();
    files.value = unsortFiles?.sort((a, b) => !a.dir - !b.dir);
  });

  return (
    <ul
      class={cn({
        '*:hover:bg-gray-200/60 *:dark:hover:bg-gray-700/60': board.value,
      })}
    >
      {board.value ? (
        <FileItem icon={<ChipIcon />}>{boardUtils.value.info.machine}</FileItem>
      ) : (
        <FileItem>
          <Text id="board.terminal.waitforConnect">Waiting for board connection...</Text>
        </FileItem>
      )}
      {mapFiles(files.value)}
    </ul>
  );
}
