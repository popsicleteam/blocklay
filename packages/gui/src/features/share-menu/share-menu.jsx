import { Text } from 'preact-i18n';

import { HotKeys } from '../../hooks/hotkeys';
import { Menu, MenuItem, MenuLine } from '../../components/menu/menu';

export function ShareMenu() {
  return (
    <Menu compact>
      <MenuItem disabled>
        <Text id="menu.share.title">Share</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem disabled>
        <Text id="menu.share.settings">Settings</Text>
      </MenuItem>
    </Menu>
  );
}
