import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal, effect, batch } from '@preact/signals';

const board = signal(null);

const utils = signal(null);

const files = signal(null);

const repl = signal('');

const ctx = {
  board,
  utils,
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
      files.value = null;
      repl.value = '';
    });
  }
});
