import { useCallback } from 'preact/hooks';
import { Text } from 'preact-i18n';

import { button } from '../../theme/button';
import { Portal } from '../portal/portal';

import { DeviceMenu } from './device-menu';
import { CaretDownIcon, FlagSolidIcon } from './menu-icons';

export function DeviceButton({ actived, onPointerDown, onActiveMenu }) {
  return (
    <>
      <span class="inline-flex items-center">
        <span
          class={button({
            size: 'md',
            grain: 'success',
            class: 'rounded-r-none border-r-0',
          })}
          onClick={useCallback(() => {}, [])}
        >
          <span class="w-4 mr-1">
            <FlagSolidIcon />
          </span>
          <Text id="menu.device.run">Run</Text>
        </span>

        <span
          class={button({
            size: 'md',
            shape: 'icon',
            grain: 'success',
            class: 'w-5 p-0.5 rounded-l-none',
          })}
          onPointerDown={onPointerDown}
          onClick={onActiveMenu}
        >
          <CaretDownIcon />

          {actived && (
            <Portal placement="bottom-right">
              <DeviceMenu />
            </Portal>
          )}
        </span>
      </span>
    </>
  );
}
