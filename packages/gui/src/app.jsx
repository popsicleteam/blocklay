import './tailwind.css';

import { render } from 'preact';

import { LocaleProvider } from '@blocklay/i18n';

import { ThemeProvider } from './theme/theme';
import { DocksProvider } from './lib/docks';
import { MenuBar } from './widgets/menu-bar/menu-bar';
import { StatusBar } from './widgets/status-bar/status-bar';
import { Workspace } from './widgets/workspace/workspace';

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
