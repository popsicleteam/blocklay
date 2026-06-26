import { createLogger } from '@blocklay/logger';

import { extract } from '../utils/extract';

import { PortUtils } from '../board/port-utils';
import { Esp32Utils } from '../ports/esp32-utils';
import { Rp2Utils } from '../ports/rp2-utils';

const logger = createLogger('BoardUtils');

class InvalidBoardError extends Error {
  name = 'InvalidBoardError';
}

const getBoardInfo = async (board) => {
  let command = '';
  command += `import os\n`;
  command += `i=os.uname()\n`;
  command += `print('{"sysname":"%s","machine":"%s"}'%(i.sysname,i.machine))\n`;
  command += `del i\n`;
  await board.stop();
  await board.enterRawRepl();
  let out = await board.execRaw(command);
  await board.exitRawRepl();
  out = extract(out);
  try {
    const info = JSON.parse(out);
    return info;
  } catch (e) {
    logger.error('Failed to read board info:', e);
  }
};

export const getBoardUtils = async (board) => {
  if (!board) return;

  let info;
  try {
    board.timeout = 3000;
    info = await getBoardInfo(board);
  } catch (e) {
    throw new InvalidBoardError(e.message);
  } finally {
    board.timeout = false;
  }
  if (!info) return;

  if (info.sysname === 'esp32') {
    return new Esp32Utils(board, info);
  }

  if (info.sysname === 'rp2') {
    return new Rp2Utils(board, info);
  }

  return new PortUtils(board, info);
};
