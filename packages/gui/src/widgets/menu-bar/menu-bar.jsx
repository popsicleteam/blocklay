import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { surface, button } from '../../theme/theme';
import { AboutDialog } from '../about-dialog/about-dialog';
import { BoardButton } from '../board-button/board-button';

import { MenuLabel } from './menu-label';
import { FileMenu } from './file-menu';
import { EditMenu } from './edit-menu';
import { UserMenu } from './user-menu';
import { ThemeSwitcher } from './theme-switcher';
import { SettingIcon } from './menu-icons';

const BarItemGroup = ({ children }) => <div class="items-center inline-grid grid-flow-col gap-2 mx-2">{children}</div>;

const Vr = () => <span class="w-1 h-8 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

export function MenuBar() {
  const selectedItem = useSignal(false);

  const isSelected = useCallback((...items) => items.includes(selectedItem.value), []);

  const hoverSelected = useCallback((item) => isSelected('file', 'edit') && (selectedItem.value = item), []);

  const toggleSelected = useCallback((item) => (selectedItem.value = isSelected(item) ? false : item), []);

  const stopSelected = useCallback((e) => selectedItem.value && e.stopPropagation(), []);

  const unselectItem = useCallback(() => (selectedItem.value = false), []);

  useSignalEffect(() => {
    if (selectedItem.value) {
      window.addEventListener('pointerdown', unselectItem);
    } else {
      window.removeEventListener('pointerdown', unselectItem);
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
          selected={isSelected('file')}
          onPointerDown={stopSelected}
          onPointerEnter={useCallback(() => hoverSelected('file'), [])}
          onClick={useCallback(() => toggleSelected('file'), [])}
        >
          {isSelected('file') && <FileMenu />}
        </MenuLabel>

        <MenuLabel
          text={<Text id="menu.edit.title">Edit</Text>}
          selected={isSelected('edit')}
          onPointerDown={stopSelected}
          onPointerEnter={useCallback(() => hoverSelected('edit'), [])}
          onClick={useCallback(() => toggleSelected('edit'), [])}
        >
          {isSelected('edit') && <EditMenu />}
        </MenuLabel>

        <Vr />

        <BoardButton
          selectedMenu={isSelected('board')}
          onActiveMenu={useCallback(() => toggleSelected('board'), [])}
          onCloseMenu={unselectItem}
        />
      </BarItemGroup>

      <BarItemGroup>
        <span
          class={button({
            shape: 'icon',
            grain: 'ghost',
            class: 'p-1 rounded-full',
          })}
          onClick={useCallback(() => toggleSelected('user'), [])}
        >
          <SettingIcon />

          {isSelected('user') && <UserMenu onAbout={useCallback(() => toggleSelected('about'), [])} />}

          {isSelected('about') && <AboutDialog onClose={unselectItem} />}
        </span>

        <ThemeSwitcher />
      </BarItemGroup>
    </header>
  );
}
