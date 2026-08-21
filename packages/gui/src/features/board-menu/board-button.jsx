import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useBoard } from '@blocklay/board';

import { DropdownButton } from '../../components/button/dropdown-button';

import { BoardMenu } from './board-menu';
import { ConnectIcon, LoadingIcon, FlagSolidIcon } from './board-icons';

export function BoardButton({ selectedMenu, onPointerDown, onActiveMenu, onCloseMenu }) {
  const onlyConnect = useSignal(false);

  const syncing = useSignal(false);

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
      primary={!board.value && !syncing.value}
      success={board.value && !syncing.value}
      accent={syncing.value}
      menu={
        <BoardMenu
          onlyConnect={onlyConnect.value}
          onCloseMenu={onCloseMenu}
          onSync={useCallback((sync) => (syncing.value = sync), [])}
        />
      }
      visibleMenu={selectedMenu}
      onMenu={activeFullMenu}
      onClick={doActions}
      onPointerDown={onPointerDown}
      onMenuPointerDown={onPointerDown}
    >
      <span class="w-4 mr-1">
        {syncing.value ? <LoadingIcon /> : board.value ? <FlagSolidIcon /> : <ConnectIcon />}
      </span>

      {syncing.value ? (
        <Text id="board.syncing">Syncing...</Text>
      ) : board.value ? (
        <Text id="menu.board.run">Run</Text>
      ) : (
        <Text id="menu.board.connect">Connect</Text>
      )}
    </DropdownButton>
  );
}
