import { useCallback } from 'preact/hooks';
import { useSignalEffect, batch, useSignal, useComputed } from '@preact/signals';
import { cn } from 'tailwind-variants';

import { useBoard } from '@blocklay/board';
import { useStorage } from '@blocklay/storage';
import { createLogger } from '@blocklay/logger';

import { FileItem } from './file-item';
import { ChipIcon } from './file-icons';

const logger = createLogger('FileExplorer');

const lookupSupported = (filename) => /\.(txt|py|json|csv|md)$/i.test(filename);

// 更新文件夹内容
const updateFolder = (files, indexed, value) => {
  if (indexed.length === 0) return value;
  const [index, ...rest] = indexed;
  if (rest.length === 0) {
    return [...files.slice(0, index), value, ...files.slice(index + 1)];
  }
  const file = files[index];
  if (file.items) {
    file.items = updateFolder(file.items, rest, value);
    return [...files.slice(0, index), file, ...files.slice(index + 1)];
  }
  return [...files.slice(0, index), file, ...files.slice(index + 1)];
};

// 合并两个文件组
const combineFiles = (afiles, bfiles) => {};

export function FileExplorer() {
  const { board, utils: boardUtils, metadata: boardMetadata, files: boardFiles } = useBoard();

  const { info, snapshot, original, content, recent, metadata: localMetadata, files: localFiles } = useStorage();

  const loading = useSignal(false);

  const files = useSignal(null);

  const title = useComputed(() => {
    // 根据项目名或主板名显示
    const name = localMetadata.value?.description || boardUtils.value?.info.machine.split('with')[0];
    return name.trim();
  });

  const toogleFolder = useCallback(async (e, folder, indexed) => {
    if (folder.items) {
      folder.dir = folder.dir === 1 ? folder.items : 1;
    } else {
      loading.value = folder.path;
      try {
        folder.items = await boardUtils.value?.getFolder(folder.path);
        folder.dir = folder.items;
        logger.info('Loaded folder:', folder.path);
      } catch (error) {
        logger.error('Failed to load folder:', folder.path, error);
      } finally {
        loading.value = false;
      }
    }
    files.value = updateFolder(files.value, indexed, folder);
  }, []);

  const openFile = useCallback(async (e, file) => {
    if (loading.value) return;

    if (file.dir) return;
    if (!lookupSupported(file.name)) return;

    const cache = recent.value?.[file.path];

    // 打开新文件
    let newFile;
    if (!cache) {
      loading.value = file.path;
      try {
        newFile = await boardUtils.value?.getFile(file.path);
        logger.info('Loaded file:', file.path);
      } catch (error) {
        logger.error('Failed to load file:', file.path, error);
        return;
      } finally {
        loading.value = false;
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
      if (cache) {
        info.value = cache.info;
        content.value = cache.content;
        original.value = cache.original;
        return;
      }

      // 打开新文件
      info.value = {
        ...file,
        disabled: !boardMetadata.value?.urls[file.path],
      };
      content.value = '';
      original.value = newFile || '';

      // 缓存新文件
      recent.value = {
        ...recent.value,
        [info.value.path]: {
          info: info.value,
          content: content.value,
          original: original.value,
        },
      };
    });
  }, []);

  const mapFiles = useCallback((files, indexed = []) => {
    return (
      files
        ?.sort((a, b) => !a.dir - !b.dir)
        // .sort((a, b) => (a.dir === b.dir ? a.name.localeCompare(b.name) : 0))
        .map((file, index) => (
          <>
            <FileItem
              file={file}
              key={file.path}
              disabled={!boardMetadata.value?.urls[file.path]}
              selected={info.value?.path === file.path}
              busy={loading.value === file.path}
              indexed={indexed}
              onClick={(e) => (file.dir ? toogleFolder(e, file, [...indexed, index]) : openFile(e, file))}
            />
            {Array.isArray(file.dir) && mapFiles(file.dir, [...indexed, index])}
          </>
        ))
    );
  }, []);

  useSignalEffect(async () => {
    if (!boardMetadata.value && !localMetadata.value) return;
    console.log(boardMetadata.value);

    // 首次获取主板内文件
    if (boardMetadata.value && boardUtils.value) {
      const folder = await boardUtils.value?.getFolder();
      // 不展示 project.json 文件
      boardFiles.value = folder?.filter((f) => f.name !== 'project.json');
    }

    // 以主板内文件展示为主

    // 获取文件夹中的文件并排序
    files.value = boardFiles.value;
  });

  return (
    <ul
      class={cn({
        '*:hover:bg-gray-200/60 *:dark:hover:bg-gray-700/60': board.value,
      })}
    >
      <FileItem icon={<ChipIcon />}>{title}</FileItem>

      {mapFiles(files.value)}
    </ul>
  );
}
