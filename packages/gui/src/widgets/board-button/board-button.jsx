import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useBoard } from '../../lib/board';
import { button } from '../../theme/button';

import { BoardMenu } from './board-menu';
import { CaretDownIcon, ConnectIcon, FlagSolidIcon } from './board-icons';

export function BoardButton({ selectedMenu, onActiveMenu, onCloseMenu }) {
  const onlyConnect = useSignal(false);

  const { board } = useBoard();

  const doActions = useCallback(() => {
    if (!board.value) {
      onlyConnect.value = true;
      onActiveMenu();
      return;
    }
  }, [onActiveMenu]);

  const activeFullMenu = useCallback(() => {
    onlyConnect.value = false;
    onActiveMenu();
  }, [onActiveMenu]);

  return (
    <span class="inline-flex items-center">
      <span
        disabled
        class={button({
          grain: 'success',
          class: 'rounded-r-none border-r-0',
        })}
        onClick={doActions}
      >
        <span class="w-4 mr-1">{board.value ? <FlagSolidIcon /> : <ConnectIcon />}</span>

        {board.value ? <Text id="menu.board.run">Run</Text> : <Text id="menu.board.connect">Connect</Text>}
      </span>

      <span
        class={button({
          shape: 'icon',
          grain: 'success',
          class: 'w-5 p-0.5 rounded-l-none',
        })}
        onClick={activeFullMenu}
      >
        <CaretDownIcon />

        {selectedMenu && (
          <BoardMenu
            onlyConnect={onlyConnect.value}
            onCloseMenu={onCloseMenu}
          />
        )}
      </span>
    </span>
  );
}
