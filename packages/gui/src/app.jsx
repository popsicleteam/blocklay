import { render } from 'preact';
import './tailwind.css';

import { ThemeProvider } from '@blocklay/utils';
import { LocaleProvider } from '@blocklay/i18n';

import { DocksProvider } from './lib/docks';
import { MenuBar } from './widgets/menu-bar';
import { StatusBar } from './widgets/status-bar';
import { Workspace } from './widgets/workspace';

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
