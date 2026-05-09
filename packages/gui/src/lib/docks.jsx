import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal } from '@preact/signals';

const leftDock = signal(localStorage['ui.leftDock'] ?? 'toolbox');
const rightDock = signal(localStorage['ui.rightDock'] ?? 'property-sheet');
const bottomDock = signal(localStorage['ui.bottomDock'] ?? false);

const DocksContext = createContext();

export const useDocks = () => useContext(DocksContext);

export const DocksProvider = ({ children }) => (
  <DocksContext.Provider
    value={{
      leftDock,
      rightDock,
      bottomDock,
    }}
  >
    {children}
  </DocksContext.Provider>
);
