import { extract } from '../lib/extract';

import { Esp32Utils } from './esp32-utils';
import { Rp2Utils } from './rp2-utils';

const getBoardInfo = async (board) => {
  if (board) {
    let command = '';
    command += `import os,machine,binascii\n`;
    command += `print('{"id":"%s","freq":%s,"sysname":"%s","nodename":"%s","release":"%s","version":"%s","machine":"%s"}' % (\n`;
    command += `(binascii.hexlify(machine.unique_id(),':').decode(),machine.freq())+tuple(os.uname())\n`;
    command += `))\n`;
    await board.stop();
    await board.enterRawRepl();
    let out = await board.execRaw(command);
    await board.exitRawRepl();
    out = extract(out);
    const info = JSON.parse(out);
    return info;
  }
};

export const getBoardUtils = async (board) => {
  const info = await getBoardInfo(board);
  if (!info) return null;

  if (info.sysname === 'esp32') {
    return new Esp32Utils(board, info);
  }
  if (info.sysname === 'rp2') {
    return new Rp2Utils(board, info);
  }

  return null;
};
