import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal, effect, batch } from '@preact/signals';

const info = signal(null);

const snapshot = signal(null);

const original = signal('');

const content = signal('');

const recent = signal({});

const file = {
  info,
  snapshot,
  original,
  content,
  recent,
};

const FileContext = createContext(file);

export const useFile = () => useContext(FileContext);

export const FileProvider = ({ children }) => <FileContext.Provider value={file}>{children}</FileContext.Provider>;

effect(() =>
  batch(() => {
    if (info.value) return;
    original.value = '';
    content.value = '';
  }),
);
