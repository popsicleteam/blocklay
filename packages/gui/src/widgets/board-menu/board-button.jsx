import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useBoard } from '../../lib/board';
import { DropdownButton } from '../../components/button/dropdown-button';

import { BoardMenu } from './board-menu';
import { ConnectIcon, FlagSolidIcon } from './board-icons';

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
    <DropdownButton
      compact
      primary={!board.value}
      success={board.value}
      menu={
        <BoardMenu
          onlyConnect={onlyConnect.value}
          onCloseMenu={onCloseMenu}
        />
      }
      visibleMenu={selectedMenu}
      onMenu={activeFullMenu}
      onClick={doActions}
    >
      <span class="w-4 mr-1">{board.value ? <FlagSolidIcon /> : <ConnectIcon />}</span>

      {board.value ? <Text id="menu.board.run">Run</Text> : <Text id="menu.board.connect">Connect</Text>}
    </DropdownButton>
  );
}
