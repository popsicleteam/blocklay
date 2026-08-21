import { Text } from 'preact-i18n';

import { HotKeys } from '../../hooks/hotkeys';
import { Menu, MenuItem } from '../../components/menu/menu';

import { CutIcon, CopyIcon, PasteIcon, DeleteIcon } from './edit-icons';

export function EditMenu() {
  return (
    <Menu withIcon>
      <MenuItem
        icon={<CutIcon />}
        kbd={HotKeys.Cut}
      >
        <Text id="menu.edit.cut">Cut</Text>
      </MenuItem>

      <MenuItem
        icon={<CopyIcon />}
        kbd={HotKeys.Copy}
      >
        <Text id="menu.edit.copy">Copy</Text>
      </MenuItem>

      <MenuItem
        icon={<PasteIcon />}
        kbd={HotKeys.Paste}
      >
        <Text id="menu.edit.paste">Paste</Text>
      </MenuItem>

      <MenuItem
        icon={<DeleteIcon />}
        kbd={HotKeys.Delete}
      >
        <Text id="menu.edit.delete">Delete</Text>
      </MenuItem>
    </Menu>
  );
}
