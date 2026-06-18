import './theme/tailwind.css';

import { render } from 'preact';

import { LocaleProvider } from '@blocklay/i18n';

import { ThemeProvider } from './hooks/theme';
import { DocksProvider } from './hooks/docks';

import { MenuBar } from './features/menu-bar/menu-bar';
import { StatusBar } from './features/status-bar/status-bar';
import { Workspace } from './features/workspace/workspace';

const App = () => (
  <ThemeProvider>
    <LocaleProvider>
      <DocksProvider>
        <MenuBar />
        <Workspace />
        <StatusBar />
      </DocksProvider>
    </LocaleProvider>
  </ThemeProvider>
);

render(<App />, document.getElementById('app'));
