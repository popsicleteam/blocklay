import './theme/styles/tailwind.css';

import { render } from 'preact';

import { LocaleProvider } from '@blocklay/i18n';
import { StorageProvider } from '@blocklay/storage';
import { BoardProvider } from '@blocklay/board';

import { ThemeProvider } from './hooks/theme';
import { DocksProvider } from './hooks/docks';
import { StatusProvider } from './hooks/status';

import { MenuBar } from './features/menu-bar/menu-bar';
import { StatusBar } from './features/status-bar/status-bar';
import { Workspace } from './features/workspace/workspace';

const App = () => (
  <ThemeProvider>
    <LocaleProvider>
      <StorageProvider>
        <BoardProvider>
          <DocksProvider>
            <StatusProvider>
              <MenuBar />
              <Workspace />
              <StatusBar />
            </StatusProvider>
          </DocksProvider>
        </BoardProvider>
      </StorageProvider>
    </LocaleProvider>
  </ThemeProvider>
);

render(<App />, document.getElementById('app'));
