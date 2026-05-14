import { createContext } from 'preact';
import { useContext, useEffect } from 'preact/hooks';
import { signal } from '@preact/signals';

const leftDock = signal(localStorage['ui:leftDock'] ?? 'toolbox');
const rightDock = signal(localStorage['ui:rightDock'] ?? 'propertySheet');
const bottomDock = signal(localStorage['ui:bottomDock'] ?? false);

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

// Save dock state on unload
window.addEventListener('beforeunload', () => {
  localStorage['ui:leftDock'] = leftDock.value || '';
  localStorage['ui:rightDock'] = rightDock.value || '';
  localStorage['ui:bottomDock'] = bottomDock.value || '';
});
