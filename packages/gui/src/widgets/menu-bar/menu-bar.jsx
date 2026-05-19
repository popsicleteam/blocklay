import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { surface, button } from '../../theme/theme';
import { AboutDialog } from '../about-dialog/about-dialog';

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
  const activedItem = useSignal(false);

  const isActived = useCallback((...items) => items.includes(activedItem.value), []);

  const hoverActive = useCallback((item) => isActived('file', 'edit') && (activedItem.value = item), []);

  const toggleActive = useCallback((item) => (activedItem.value = isActived(item) ? false : item), []);

  const stopActive = useCallback((e) => activedItem.value && e.stopPropagation(), []);

  const deactiveItem = useCallback(() => (activedItem.value = false), []);

  useSignalEffect(() => {
    if (activedItem.value) {
      window.addEventListener('pointerdown', deactiveItem);
    } else {
      window.removeEventListener('pointerdown', deactiveItem);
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
          {isActived('file') && <FileMenu />}
        </MenuLabel>

        <MenuLabel
          text={<Text id="menu.edit.title">Edit</Text>}
          actived={isActived('edit')}
          onPointerDown={stopActive}
          onPointerEnter={useCallback(() => hoverActive('edit'), [])}
          onClick={useCallback(() => toggleActive('edit'), [])}
        >
          {isActived('edit') && <EditMenu />}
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
            shape: 'icon',
            grain: 'ghost',
            class: 'p-1 rounded-full',
          })}
          onPointerDown={stopActive}
          onClick={useCallback(() => toggleActive('user'), [])}
        >
          <SettingIcon />

          {isActived('user') && <UserMenu onAbout={useCallback(() => toggleActive('about'), [])} />}

          {isActived('about') && <AboutDialog onClose={deactiveItem} />}
        </span>

        <ThemeSwitcher />
      </BarItemGroup>
    </header>
  );
}
