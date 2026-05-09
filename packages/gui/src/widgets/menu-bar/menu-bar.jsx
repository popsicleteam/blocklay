import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { surface, button } from '../../theme';
import { Portal } from '../../lib/portal';

import { MenuLabel } from './menu-label';
import { FileMenu } from './file-menu';
import { EditMenu } from './edit-menu';
import { DeviceMenu } from './device-menu';
import { UserMenu } from './user-menu';
import { ThemeSwitcher } from './theme-switcher';
import { ChevronDownIcon, ConnectIcon, SettingIcon } from './menu-icons';

const BarItemGroup = ({ children }) => <div class="items-center inline-grid grid-flow-col gap-2 mx-2">{children}</div>;

const Vr = () => <span class="w-1 h-8 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

export function MenuBar() {
  const activedMenu = useSignal(false);

  const isActived = useCallback((...items) => items.includes(activedMenu.value), []);

  const hoverActive = useCallback((item) => isActived('file', 'edit') && (activedMenu.value = item), []);

  const clickActive = useCallback((item) => (activedMenu.value = isActived(item) ? false : item), []);

  const deactiveMenu = useCallback(() => (activedMenu.value = false), []);

  const stopPropagation = useCallback((e) => activedMenu.value && e.stopPropagation(), []);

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
          onPointerDown={stopPropagation}
          onPointerEnter={useCallback(() => hoverActive('file'), [])}
          onClick={useCallback(() => clickActive('file'), [])}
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
          onPointerDown={stopPropagation}
          onPointerEnter={useCallback(() => hoverActive('edit'), [])}
          onClick={useCallback(() => clickActive('edit'), [])}
        >
          {isActived('edit') && (
            <Portal>
              <EditMenu />
            </Portal>
          )}
        </MenuLabel>
      </BarItemGroup>

      <BarItemGroup>
        <span class="inline-flex items-center">
          <span
            class={button({
              size: 'md',
              shape: 'icon',
              grain: 'primary',
              class: 'rounded-r-none border-r-0',
            })}
            onClick={useCallback(() => {}, [])}
          >
            <ConnectIcon />
          </span>

          <span
            class={button({
              size: 'md',
              shape: 'icon',
              grain: 'primary',
              class: 'w-4 p-0.5 rounded-l-none [&>svg]:p-0',
            })}
            onPointerDown={stopPropagation}
            onClick={useCallback(() => clickActive('device'), [])}
          >
            <ChevronDownIcon />

            {isActived('device') && (
              <Portal placement="bottom-right">
                <DeviceMenu />
              </Portal>
            )}
          </span>
        </span>

        <Vr />

        <span
          class={button({
            size: 'md',
            shape: 'icon',
            grain: 'ghost',
            class: 'p-1 rounded-full',
          })}
          onPointerDown={stopPropagation}
          onClick={useCallback(() => clickActive('user'), [])}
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
