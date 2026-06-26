import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { signal } from '@preact/signals';

const leftDock = signal(localStorage['ui:leftDock'] ?? 'toolbox');

const rightDock = signal(localStorage['ui:rightDock'] ?? 'propertySheet');

const bottomDock = signal(localStorage['ui:bottomDock'] ?? false);

const docks = {
  leftDock,
  rightDock,
  bottomDock,
};

const DocksContext = createContext(docks);

export const useDocks = () => useContext(DocksContext);

export const DocksProvider = ({ children }) => <DocksContext.Provider value={docks}>{children}</DocksContext.Provider>;

localStorage['ui:closeLeftDock'] = leftDock.value;
localStorage['ui:closeRightDock'] = rightDock.value;
localStorage['ui:closeBottomDock'] = bottomDock.value;
