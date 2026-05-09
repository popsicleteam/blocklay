import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu';

import { UndoIcon, RedoIcon, CutIcon, CopyIcon, PasteIcon, DeleteIcon } from './menu-icons';

export function EditMenu() {
  return (
    <Menu withIcon>
      <MenuItem
        icon={<UndoIcon />}
        kbd={['cmd', 'z']}
      >
        <Text id="menu.edit.undo">Undo</Text>
      </MenuItem>

      <MenuItem
        icon={<RedoIcon />}
        kbd={['shift', 'cmd', 'z']}
      >
        <Text id="menu.edit.redo">Redo</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem
        icon={<CutIcon />}
        kbd={['cmd', 'x']}
      >
        <Text id="menu.edit.cut">Cut</Text>
      </MenuItem>

      <MenuItem
        icon={<CopyIcon />}
        kbd={['cmd', 'c']}
      >
        <Text id="menu.edit.copy">Copy</Text>
      </MenuItem>

      <MenuItem
        icon={<PasteIcon />}
        kbd={['cmd', 'v']}
      >
        <Text id="menu.edit.paste">Paste</Text>
      </MenuItem>

      <MenuItem
        icon={<DeleteIcon />}
        kbd={['backspace']}
      >
        <Text id="menu.edit.delete">Delete</Text>
      </MenuItem>
    </Menu>
  );
}
