import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu/menu';
import { HotKeys } from '../kbd/kbd';

export function UserMenu({ onAbout }) {
  return (
    <Menu compact>
      <MenuItem kbd={HotKeys.Settings}>
        <Text id="menu.user.settings">Settings</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem onClick={onAbout}>
        <Text id="menu.user.about">About...</Text>
      </MenuItem>
    </Menu>
  );
}
