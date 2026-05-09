import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu';

import { PlayIcon, StopIcon, ResetIcon } from './menu-icons';

export function DeviceMenu() {
  return (
    <Menu
      compact
      withIcon
    >
      <MenuItem>
        <Text id="menu.device.connectBLE">Connect via BLE</Text>
      </MenuItem>

      <MenuItem>
        <Text id="menu.device.connectUSB">Connect via USB</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem
        icon={<PlayIcon />}
        kbd={['cmd', 'enter']}
      >
        <Text id="menu.device.play">Play</Text>
      </MenuItem>

      <MenuItem
        icon={<StopIcon />}
        kbd={['esc']}
      >
        <Text id="menu.device.stop">Stop</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem icon={<ResetIcon />}>
        <Text id="menu.device.reset">Reset</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem>
        <Text id="menu.device.firmware">Update Firmware on Board...</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem>
        <Text id="menu.device.disconnect">Disconnect</Text>
      </MenuItem>
    </Menu>
  );
}
