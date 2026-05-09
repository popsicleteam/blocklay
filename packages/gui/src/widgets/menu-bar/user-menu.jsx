import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu';

export function UserMenu() {
  return (
    <Menu compact>
      <MenuItem kbd={['cmd', ',']}>
        <Text id="menu.user.settings">Settings</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem>
        <Text id="menu.user.about">About...</Text>
      </MenuItem>
    </Menu>
  );
}
