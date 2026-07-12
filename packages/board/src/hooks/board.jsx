import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal, effect, batch } from '@preact/signals';

// 主板对象
const board = signal(null);

// 主板工具
const utils = signal(null);

// 主板内项目元数据
const metadata = signal(null);

// 主板内项目文件 [{ name, path, dir, [items] }]
const files = signal(null);

// REPL 缓存信息
const repl = signal('');

const ctx = {
  board,
  utils,
  metadata,
  files,
  repl,
};

const BoardContext = createContext(ctx);

export const useBoard = () => useContext(BoardContext);

export const useBoardEffect = (callback) => useEffect(callback, [board.value]);

export const BoardProvider = ({ children }) => <BoardContext.Provider value={ctx}>{children}</BoardContext.Provider>;

effect(() => {
  if (!board.value) {
    batch(() => {
      utils.value = null;
      metadata.value = null;
      files.value = null;
      repl.value = '';
    });
  }
});
