import './tailwind.css';

import { render } from 'preact';

import { ThemeProvider } from '@blocklay/utils';
import { LocaleProvider } from '@blocklay/i18n';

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
