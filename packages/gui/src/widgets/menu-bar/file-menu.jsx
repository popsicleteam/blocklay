import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu';

import { RemoteIcon, ExportIcon } from './menu-icons';

export function FileMenu() {
  return (
    <Menu withIcon>
      <MenuItem kbd={['cmd', 'n']}>
        <Text id="menu.file.new">New</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem kbd={['cmd', 'o']}>
        <Text id="menu.file.open">Open</Text>
      </MenuItem>

      <MenuItem
        icon={<RemoteIcon />}
        kbd={['shift', 'cmd', 'o']}
      >
        <Text id="menu.file.openRemote">Open Remote...</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem kbd={['cmd', 's']}>
        <Text id="menu.file.save">Save</Text>
      </MenuItem>

      <MenuItem kbd={['shift', 'cmd', 's']}>
        <Text id="menu.file.saveAs">Save As...</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem icon={<ExportIcon />}>
        <Text id="menu.file.export">Export Blocks As...</Text>
      </MenuItem>
    </Menu>
  );
}
