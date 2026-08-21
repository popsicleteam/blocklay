import { useCallback } from 'preact/hooks';
import { Text } from 'preact-i18n';

import { useStorage } from '@blocklay/storage';

import { HotKeys } from '../../hooks/hotkeys';
import { Menu, MenuItem, MenuLine } from '../../components/menu/menu';

import { NewIcon, OpenIcon, RemoteIcon, SaveIcon, ExportIcon } from './file-icons';

export function FileMenu({ onCloseMenu }) {
  const { metadata } = useStorage();

  const createProject = useCallback(() => {
    metadata.value = null; // 关闭老项目
    onCloseMenu();
    setTimeout(() => (metadata.value = true));
  }, []);

  return (
    <Menu withIcon>
      <MenuItem
        icon={<NewIcon />}
        kbd={HotKeys.New}
        onClick={createProject}
      >
        <Text id="menu.file.new">New</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem
        icon={<OpenIcon />}
        kbd={HotKeys.Open}
      >
        <Text id="menu.file.open">Open</Text>
      </MenuItem>

      <MenuItem
        disabled
        icon={<RemoteIcon />}
      >
        <Text id="menu.file.openRemote">Open Remote...</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem
        icon={<SaveIcon />}
        kbd={HotKeys.Save}
      >
        <Text id="menu.file.save">Save</Text>
      </MenuItem>

      <MenuItem>
        <Text id="menu.file.saveAs">Save As...</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem icon={<ExportIcon />}>
        <Text id="menu.file.export">Export Blocks As...</Text>
      </MenuItem>
    </Menu>
  );
}
