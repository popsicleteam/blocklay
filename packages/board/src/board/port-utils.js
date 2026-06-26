import { createLogger } from '@blocklay/logger';

import { extract } from '../utils/extract';

const logger = createLogger('PortUtils');

export class PortUtils {
  #board;
  #info;

  constructor(board, info) {
    this.#board = board;
    this.#info = info;
  }

  get board() {
    return this.#board;
  }

  get info() {
    return this.#info;
  }

  get features() {
    return {
      wifi: this.#info.mac,
    };
  }

  // 需要被覆盖
  readFeatures() {
    return Promise.resolve();
  }

  async execRepl(command) {
    await this.#board.stop();
    await this.#board.enterRawRepl();
    let out = await this.#board.execRaw(command);
    await this.#board.exitRawRepl();
    out = extract(out);
    return out;
  }

  async readMemory() {
    let command = '';
    command += `import os\n`;
    command += `try:\n`;
    command += ` s=os.statvfs("/")\n`;
    command += `except:\n`;
    command += ` s=[0]*4\n`;
    command += `print('{"total":%s,"free":%s}'%(s[0]*s[2],s[0]*s[3]))\n`;
    command += `del s\n`;

    try {
      const out = await this.execRepl(command);
      const json = JSON.parse(out);
      this.#info.memory = json;
    } catch (e) {
      logger.error('Failed to read memory of board:', e);
    }
  }

  async readBoardInfo() {
    let command = '';
    command += `import sys,os,machine\n`;
    command += `try:\n`;
    command += ` import network,binascii\n`;
    command += ` w=network.WLAN()\n`;
    command += ` w.active(True)\n`;
    command += ` m='"'+binascii.hexlify(w.config("mac"),":").decode()+'"'\n`;
    command += `except:\n`;
    command += ` m="false"\n`;
    command += `try:\n`;
    command += ` s=os.statvfs("/")\n`;
    command += `except:\n`;
    command += ` s=[0]*4\n`;
    command += `i='"release":"%s","version":"%s"'%os.uname()[2:-1]\n`;
    command += `i+=',"platform":"%s","freq":%s,"mac":%s'%(sys.platform,machine.freq(),m)\n`;
    command += `i+=',"memory":{"total":%s,"free":%s}'%(s[0]*s[2],s[0]*s[3])\n`;
    command += `print('{'+i+'}')\n`;
    command += `del m\n`;
    command += `del s\n`;
    command += `del i\n`;

    try {
      const out = await this.execRepl(command);
      const json = JSON.parse(out);
      this.#info = {
        ...this.#info,
        ...json,
      };
    } catch (e) {
      logger.error('Failed to read board info:', e);
    }
  }

  async getMetadata() {
    // https://docs.micropython.org/en/latest/reference/packages.html#writing-publishing-packages
    try {
      const out = await this.getFile('/project.json');
      const json = JSON.parse(out);
      // [[key, value], ...] => {key: value, ...}
      json.urls = json.urls ? Object.fromEntries(json.urls) : {};
      json.deps = json.deps ? Object.fromEntries(json.deps) : {};
      return json;
    } catch (e) {
      logger.error('Failed to get metadata from board:', e);
    }
  }

  async getFolder(path = '/') {
    let command = '';
    command += `import os\n`;
    command += `f=""\n`;
    command += `d=os.listdir("${path}")\n`;
    command += `for n in d:\n`;
    command += ` p='${path.replace(/\/$/, '')}/'+n\n`;
    command += ` f+='{"name":"'+n+'","path":"'+p+'"'\n`;
    command += ` s=os.stat(p)\n`;
    command += ` if s[0]&0x4000!=0:\n`;
    command += `  f+=',"dir":1'\n`;
    command += ` f+='},'\n`;
    command += `print('['+f.rstrip(",")+']')\n`;
    command += `del f\n`;
    command += `del d\n`;
    command += `del p\n`;

    try {
      const out = await this.execRepl(command);
      const json = JSON.parse(out);
      return json;
    } catch (e) {
      logger.error('Failed to list files from board:', e);
      return [];
    }
  }

  getFile(path) {
    return this.#board.cat(path);
  }
}
