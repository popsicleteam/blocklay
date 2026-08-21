import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useStatus } from '../../hooks/status';
import { surface } from '../../theme/theme';
import { HotKeys, useHotKeysEffect } from '../../hooks/hotkeys';

import { Button } from '../../components/button/button';
import { ToolTip } from '../../components/tool-tip/tool-tip';

import { LogoIcon, AboutDialog } from '../about-dialog/about-dialog';
import { FileMenu } from '../file-menu/file-menu';
import { ShareMenu } from '../share-menu/share-menu';
import { ThemeSwitcher } from '../theme-switcher/theme-switcher';
import { BoardButton } from '../board-menu/board-button';

import { MenuLabel } from './menu-label';
import { NameInput } from './name-input';
import { UndoIcon, RedoIcon, ShareIcon } from './menu-icons';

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
        <Button
          icon
          ghost
          class="p-0"
          onClick={useCallback(() => toggleSelected('about'), [])}
        >
          <LogoIcon />

          {isSelected('about') && <AboutDialog onClose={unselectItem} />}
        </Button>

        <Vr />

        <MenuLabel
          text={<Text id="menu.file.title">File</Text>}
          selected={isSelected('file')}
          onPointerDown={stopSelected}
          onPointerEnter={useCallback(() => hoverSelected('file'), [])}
          onClick={useCallback(() => toggleSelected('file'), [])}
        >
          {isSelected('file') && <FileMenu onCloseMenu={unselectItem} />}
        </MenuLabel>

        <NameInput />

        <Button
          icon
          ghost
          disabled
          class="p-1"
          onClick={useCallback(() => toggleSelected('edit'), [])}
        >
          <UndoIcon />

          <ToolTip placement="bottom-left">
            <Text id="menu.bar.undo">Undo</Text>
          </ToolTip>
        </Button>

        <Button
          icon
          ghost
          disabled
          class="p-1"
          onClick={useCallback(() => toggleSelected('edit'), [])}
        >
          <RedoIcon />

          <ToolTip placement="bottom-left">
            <Text id="menu.bar.redo">Redo</Text>
          </ToolTip>
        </Button>

        <Vr />
      </BarItemGroup>

      <BarItemGroup>
        <BoardButton
          selectedMenu={isSelected('board')}
          onActiveMenu={useCallback(() => toggleSelected('board'), [])}
          onPointerDown={stopSelected}
          onCloseMenu={unselectItem}
        />

        <Vr />

        <Button
          ghost
          class="px-2 aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700"
          aria-selected={isSelected('share')}
          onPointerDown={stopSelected}
          onClick={useCallback(() => toggleSelected('share'), [])}
        >
          <span class="w-4 mr-1">
            <ShareIcon />
          </span>

          <Text id="menu.share.title">Share</Text>

          {isSelected('share') && <ShareMenu />}
        </Button>

        <ThemeSwitcher />
      </BarItemGroup>
    </header>
  );
}
