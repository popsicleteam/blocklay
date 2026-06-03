import { createLogger } from '@blocklay/logger';

import { extract } from '../lib/extract';

import { Esp32Utils } from './esp32-utils';
import { Rp2Utils } from './rp2-utils';

const logger = createLogger('BoardUtils');

const getBoardInfo = async (board) => {
  if (board) {
    let command = '';
    command += `import sys,os,machine,binascii\n`;
    command += `try:\n`;
    command += ` import network\n`;
    command += ` w=network.WLAN()\n`;
    command += ` w.active(True)\n`;
    command += ` m='"'+binascii.hexlify(w.config("mac"),":").decode()+'"'\n`;
    command += `except:\n`;
    command += ` m="false"\n`;
    command += `s=os.statvfs("/")\n`;
    command += `print('{"platform":"%s","freq":%s,"mac":%s,"memory":{"total":%s,"free":%s},"sysname":"%s","nodename":"%s","release":"%s","version":"%s","machine":"%s"}'%(`;
    command += `(sys.platform,machine.freq(),m,s[0]*s[2],s[0]*s[3])+tuple(os.uname())`;
    command += `))\n`;
    command += `del m\n`;
    command += `del s\n`;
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
      return null;
    }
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
