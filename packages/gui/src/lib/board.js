import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal } from '@preact/signals';

const board = signal(null);

const repl = signal('');

const boardObj = {
  board,
  repl,
};

const BoardContext = createContext(boardObj);

export const useBoard = () => useContext(BoardContext);

export const useBoardEffect = (callback) => useEffect(callback, [board.value]);

export const BoardProvider = ({ children }) => (
  <BoardContext.Provider value={boardObj}>{children}</BoardContext.Provider>
);
