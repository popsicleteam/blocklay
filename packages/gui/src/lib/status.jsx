import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal } from '@preact/signals';

const tip = signal('');

const info = signal('');

const status = { tip, info };

const StatusContext = createContext(status);

export const useStatus = () => useContext(StatusContext);

export const StatusProvider = ({ children }) => (
  <StatusContext.Provider value={status}>{children}</StatusContext.Provider>
);
