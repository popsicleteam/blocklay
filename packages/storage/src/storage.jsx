import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal, effect, batch } from '@preact/signals';
import { nanoid } from 'nanoid';

// 打开的文件
const info = signal(null);

// 编辑器状态快照
const snapshot = signal(null);

// 原始内容
const original = signal('');

// 当前内容
const content = signal('');

// 以打开的文件缓存（文件信息，原始内容、当前内容、编辑器状态）
const recent = signal(null);

// 项目元数据
const metadata = signal(null);

// 项目文件 [{ name, path, dir, items, content }]
const files = signal(null);

const storage = {
  info,
  snapshot,
  original,
  content,
  recent,
  metadata,
  files,
};

const StorageContext = createContext(storage);

export const useStorage = () => useContext(StorageContext);

export const StorageProvider = ({ children }) => (
  <StorageContext.Provider value={storage}>{children}</StorageContext.Provider>
);

effect(() =>
  batch(() => {
    // 关闭文件后，清空原始内容和当前内容
    if (info.value) return;
    original.value = '';
    content.value = '';
  }),
);

effect(() =>
  batch(() => {
    // 关闭项目
    if (!metadata.value) {
      info.value = null;
      recent.value = null;
      files.value = null;
      return;
    }

    // 新建项目
    if (!files.value) {
      content.value = '';
      original.value = 'print("hello!")\n';
      info.value = {
        name: 'main.py',
        path: '/main.py',
      };
      files.value = [
        {
          ...info.value,
          content: original.value,
        },
      ];
      metadata.value = {
        // project.json 文件内容
        name: 'by' + nanoid(), // 项目唯一ID
        description: '', // 用于用户定义项目名（作为保存文件名）
        urls: {
          'main.py': '/main.py',
        },
      };
      recent.value = {
        ...recent.value,
        [info.value.path]: {
          info: info.value,
          content: content.value,
          original: original.value,
        },
      };
    }
  }),
);

// 从浏览器缓存载入之前的项目
const cache = localStorage.getItem('project-cache');
if (cache) {
  batch(() => {});
}
