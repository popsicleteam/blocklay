import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal } from '@preact/signals';

// 提示（状态条左边）
const tip = signal('');

// 信息（状态条右边）
const info = signal('');

const status = { tip, info };

const StatusContext = createContext(status);

export const useStatus = () => useContext(StatusContext);

export const StatusProvider = ({ children }) => (
  <StatusContext.Provider value={status}>{children}</StatusContext.Provider>
);
