import { useCallback } from 'preact/hooks';
import { Text } from 'preact-i18n';

import { USBBoard, BLEBoard } from '@blocklay/board';
import { createLogger } from '@blocklay/logger';

import { useBoard } from '../../lib/board';
import { HotKeys } from '../../lib/hotkeys';
import { Menu, MenuItem, MenuLine } from '../menu/menu';
import { UsbIcon, BleIcon, FlagIcon, StopIcon, ResetIcon, DisconnectIcon } from '../menu-bar/menu-icons';

const logger = createLogger('BoardMenu');

export function BoardMenu({ onlyConnect, onCloseMenu }) {
  const { board, repl } = useBoard();

  // 缓存设备的所有发回数据
  const cacheData = useCallback(({ detail: data }) => {
    const cache = new Uint8Array(repl.value.length + data.length);
    cache.set(repl.value);
    cache.set(data, repl.value.length);
    repl.value = cache;
  }, []);

  const disconnected = useCallback(({ detail: e }) => {
    board.value.removeEventListener('data', cacheData);
    board.value.removeEventListener('disconnect', disconnected);
    if (e) {
      logger.error('Unexpected Disconnected Board');
      // [TODO] 连接意外断开的提示
    } else {
      logger.warn('Disconnected Board');
    }
    setTimeout(() => (board.value = null));
  }, []);

  const connectUSBBoard = useCallback(async () => {
    onCloseMenu();

    const newBoard = new USBBoard();
    try {
      const port = await newBoard.requestPort();
      await newBoard.open(port);
      board.value = newBoard;
      board.value.addEventListener('data', cacheData);
      board.value.addEventListener('disconnect', disconnected);
      logger.info('Connected Board via USB', port);
    } catch (e) {
      if (e.name === 'NetworkError') {
        logger.warn(e.message);
        // [TODO] 连接设备忙的提示
        return;
      }
      if (e.name === 'NotFoundError') {
        logger.warn(e.message);
      } else {
        logger.error(e);
      }
    }
  }, []);

  const connectBLEBoard = useCallback(async () => {
    onCloseMenu();

    const newBoard = new BLEBoard();
    try {
      const port = await newBoard.requestPort();
      await newBoard.open(port);
      board.value = newBoard;
      board.value.addEventListener('data', cacheData);
      board.value.addEventListener('disconnect', disconnected);
      logger.info('Connected Board via BLE', port);
    } catch (e) {
      console.log(e);
      if (e.name === 'NetworkError') {
        logger.warn(e.message);
        // [TODO] 连接设备忙的提示
        return;
      }
      if (e.name === 'NotFoundError') {
        logger.warn(e.message);
      } else {
        logger.error(e);
      }
    }
  }, []);

  const resetBoard = useCallback(async () => {
    onCloseMenu();
    await board.value?.reset();
    logger.info('Reset Board');
  }, []);

  const disconnectBoard = useCallback(async () => {
    onCloseMenu();
    if (!board.value) return;
    await board.value.close();
  }, [onCloseMenu]);

  return (
    <Menu
      compact
      withIcon
      placement="bottom-right"
    >
      {!board.value && (
        <>
          <MenuItem
            icon={<BleIcon />}
            onClick={connectBLEBoard}
          >
            <Text id="menu.board.connectBLE">Connect via BLE</Text>
          </MenuItem>

          <MenuItem
            icon={<UsbIcon />}
            onClick={connectUSBBoard}
          >
            <Text id="menu.board.connectUSB">Connect via USB</Text>
          </MenuItem>
        </>
      )}

      {!onlyConnect && (
        <>
          <MenuLine />

          <MenuItem
            disabled={!board.value}
            icon={<FlagIcon />}
            kbd={HotKeys.Run}
          >
            <Text id="menu.board.run">Run</Text>
          </MenuItem>

          <MenuItem
            disabled={!board.value}
            icon={<StopIcon />}
            kbd={HotKeys.Stop}
          >
            <Text id="menu.board.stop">Stop</Text>
          </MenuItem>

          <MenuLine />

          <MenuItem
            disabled={!board.value}
            icon={<ResetIcon />}
            onClick={resetBoard}
          >
            <Text id="menu.board.reset">Reset</Text>
          </MenuItem>

          <MenuLine />

          <MenuItem disabled={!board.value}>
            <Text id="menu.board.firmware">Update Firmware on Board...</Text>
          </MenuItem>

          {board.value && (
            <>
              <MenuLine />

              <MenuItem
                icon={<DisconnectIcon />}
                onClick={disconnectBoard}
              >
                <Text id="menu.board.disconnect">Disconnect</Text>
              </MenuItem>
            </>
          )}
        </>
      )}
    </Menu>
  );
}
