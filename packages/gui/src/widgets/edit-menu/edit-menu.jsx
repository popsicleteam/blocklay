import { Text } from 'preact-i18n';

import { HotKeys } from '../../lib/hotkeys';
import { Menu, MenuItem, MenuLine } from '../../components/menu/menu';

import { UndoIcon, RedoIcon, CutIcon, CopyIcon, PasteIcon, DeleteIcon } from '../edit-menu/edit-icons';

export function EditMenu() {
  return (
    <Menu withIcon>
      <MenuItem
        icon={<UndoIcon />}
        kbd={HotKeys.Undo}
      >
        <Text id="menu.edit.undo">Undo</Text>
      </MenuItem>

      <MenuItem
        icon={<RedoIcon />}
        kbd={HotKeys.Redo}
      >
        <Text id="menu.edit.redo">Redo</Text>
      </MenuItem>

      <MenuLine />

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
