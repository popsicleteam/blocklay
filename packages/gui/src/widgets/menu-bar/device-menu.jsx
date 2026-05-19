import { Text } from 'preact-i18n';

import { Menu, MenuItem, MenuLine } from '../menu/menu';
import { HotKeys } from '../kbd/kbd';

import { UsbIcon, BleIcon, FlagIcon, StopIcon, ResetIcon, DisconnectIcon } from './menu-icons';

export function DeviceMenu() {
  return (
    <Menu
      compact
      withIcon
      placement="bottom-right"
    >
      <MenuItem icon={<BleIcon />}>
        <Text id="menu.device.connectBLE">Connect via BLE</Text>
      </MenuItem>

      <MenuItem icon={<UsbIcon />}>
        <Text id="menu.device.connectUSB">Connect via USB</Text>
      </MenuItem>

      <MenuLine />

      <MenuItem
        icon={<FlagIcon />}
        kbd={HotKeys.Run}
      >
        <Text id="menu.device.run">Run</Text>
      </MenuItem>

      <MenuItem
        icon={<StopIcon />}
        kbd={HotKeys.Stop}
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

      <MenuItem icon={<DisconnectIcon />}>
        <Text id="menu.device.disconnect">Disconnect</Text>
      </MenuItem>
    </Menu>
  );
}
