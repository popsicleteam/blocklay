import { Text } from 'preact-i18n';

import { HotKeys } from '../../hooks/hotkeys';
import { Menu, MenuItem, MenuLine } from '../../components/menu/menu';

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
