import { extract } from '../lib/extract';

export class BoardUtils {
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

  async runCommand(command) {
    await this.#board.enterRawRepl();
    let out = await this.#board.execRaw(command);
    await this.#board.exitRawRepl();
    out = extract(out);
    return out;
  }

  async getFiles(path = '/') {
    let command = '';
    command += `import os\n`;
    command += `f=""\n`;
    command += `d=os.listdir("${path}")\n`;
    command += `for n in d:\n`;
    command += ` p='${path.replace(/\/$/, '')}/'+n\n`;
    command += ` f+='{"name":"'+n+'","path":"'+p+'",'\n`;
    command += ` s=os.stat(p)\n`;
    command += ` if s[0]&0x4000!=0:\n`;
    command += `  f+='"dir":1'\n`;
    command += ` else:\n`;
    command += `  f+=f'"size":{s[6]}'\n`;
    command += ` f+='},'\n`;
    command += `print('['+f.rstrip(",")+']')\n`;
    command += `del f\n`;
    command += `del d\n`;

    try {
      const out = await this.runCommand(command);
      const json = JSON.parse(out);
      return json;
    } catch (e) {
      return [];
    }
  }

  readFile(path) {
    return this.#board.cat(path);
  }
}
