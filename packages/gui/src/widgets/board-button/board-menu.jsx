import { useCallback } from 'preact/hooks';
import { batch } from '@preact/signals';
import { Text } from 'preact-i18n';

import { USBBoard, BLEBoard, getBoardUtils } from '@blocklay/board';
import { createLogger } from '@blocklay/logger';

import { useBoard } from '../../lib/board';
import { HotKeys, useHotKeysEffect } from '../../lib/hotkeys';
import { Menu, MenuItem, MenuLine } from '../../components/menu/menu';

import { UsbIcon, BleIcon, FlagIcon, StopIcon, ResetIcon, DisconnectIcon } from './board-icons';

const logger = createLogger('BoardMenu');

export function BoardMenu({ placement, onlyConnect, onCloseMenu }) {
  const { board, repl, utils: boardUtils } = useBoard();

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

  const connectBoard = useCallback(async (newBoard, type) => {
    try {
      const port = await newBoard.requestPort();
      await newBoard.open(port);

      const newUtils = await getBoardUtils(newBoard);

      newBoard.addEventListener('data', cacheData);
      newBoard.addEventListener('disconnect', disconnected);

      batch(() => {
        board.value = newBoard;
        boardUtils.value = newUtils;
      });
      logger.info(`Connected Board via ${type}:`, newUtils?.info);
    } catch (e) {
      if (e.name === 'NetworkError') {
        logger.warn('Serial Port Busy:', e.message);
        // [TODO] 连接设备忙的提示
        return;
      }
      if (e.name === 'NotFoundError') {
        logger.warn('Not Found:', e.message);
      } else {
        logger.error(e);
      }
    }
  }, []);

  const connectUSBBoard = useCallback(() => {
    onCloseMenu();
    const newBoard = new USBBoard();
    connectBoard(newBoard, 'USB');
  }, []);

  const connectBLEBoard = useCallback(() => {
    onCloseMenu();
    const newBoard = new BLEBoard();
    connectBoard(newBoard, 'BLE');
  }, []);

  const resetBoard = useCallback(() => {
    onCloseMenu();
    board.value?.reset();
    logger.info('Reset Board');
  }, []);

  const disconnectBoard = useCallback(() => {
    onCloseMenu();
    board.value?.close();
  }, [onCloseMenu]);

  useHotKeysEffect(HotKeys.Run, () => {
    onCloseMenu();
    if (!board.value) return;
    logger.info('Run Program on Board');
  });

  useHotKeysEffect(HotKeys.Stop, () => {
    onCloseMenu();
    if (!board.value) return;
    board.value?.stop();
    logger.info('Stop Program on Board');
  });

  return (
    <Menu
      compact
      withIcon
      placement={placement ?? 'bottom-right'}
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
            onClick={useCallback(() => HotKeys.Run.trigger())}
          >
            <Text id="menu.board.run">Run</Text>
          </MenuItem>

          <MenuItem
            disabled={!board.value}
            icon={<StopIcon />}
            kbd={HotKeys.Stop}
            onClick={useCallback(() => HotKeys.Stop.trigger())}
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
