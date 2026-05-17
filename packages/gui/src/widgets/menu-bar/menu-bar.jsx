import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { surface, button } from '../../theme/theme';
import { Portal } from '../portal/portal';

import { MenuLabel } from './menu-label';
import { FileMenu } from './file-menu';
import { EditMenu } from './edit-menu';
import { UserMenu } from './user-menu';
import { DeviceButton } from './device-button';
import { ThemeSwitcher } from './theme-switcher';
import { SettingIcon } from './menu-icons';

const BarItemGroup = ({ children }) => <div class="items-center inline-grid grid-flow-col gap-2 mx-2">{children}</div>;

const Vr = () => <span class="w-1 h-8 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

export function MenuBar() {
  const activedMenu = useSignal(false);

  const isActived = useCallback((...items) => items.includes(activedMenu.value), []);

  const hoverActive = useCallback((item) => isActived('file', 'edit') && (activedMenu.value = item), []);

  const toggleActive = useCallback((item) => (activedMenu.value = isActived(item) ? false : item), []);

  const stopActive = useCallback((e) => activedMenu.value && e.stopPropagation(), []);

  const deactiveMenu = useCallback(() => (activedMenu.value = false), []);

  useSignalEffect(() => {
    if (activedMenu.value) {
      window.addEventListener('pointerdown', deactiveMenu);
    } else {
      window.removeEventListener('pointerdown', deactiveMenu);
    }
  });

  return (
    <header
      class={surface({
        border: 'b',
        class: 'h-12 z-20 flex justify-between items-center',
      })}
    >
      <BarItemGroup>
        <MenuLabel
          text={<Text id="menu.file.title">File</Text>}
          actived={isActived('file')}
          onPointerDown={stopActive}
          onPointerEnter={useCallback(() => hoverActive('file'), [])}
          onClick={useCallback(() => toggleActive('file'), [])}
        >
          {isActived('file') && (
            <Portal>
              <FileMenu />
            </Portal>
          )}
        </MenuLabel>

        <MenuLabel
          text={<Text id="menu.edit.title">Edit</Text>}
          actived={isActived('edit')}
          onPointerDown={stopActive}
          onPointerEnter={useCallback(() => hoverActive('edit'), [])}
          onClick={useCallback(() => toggleActive('edit'), [])}
        >
          {isActived('edit') && (
            <Portal>
              <EditMenu />
            </Portal>
          )}
        </MenuLabel>

        <Vr />

        <DeviceButton
          actived={isActived('device')}
          onPointerDown={stopActive}
          onActiveMenu={useCallback(() => toggleActive('device'), [])}
        />
      </BarItemGroup>

      <BarItemGroup>
        <span
          class={button({
            size: 'md',
            shape: 'icon',
            grain: 'ghost',
            class: 'p-1 rounded-full',
          })}
          onPointerDown={stopActive}
          onClick={useCallback(() => toggleActive('user'), [])}
        >
          <SettingIcon />

          {isActived('user') && (
            <Portal placement="bottom-left">
              <UserMenu />
            </Portal>
          )}
        </span>

        <ThemeSwitcher />
      </BarItemGroup>
    </header>
  );
}
