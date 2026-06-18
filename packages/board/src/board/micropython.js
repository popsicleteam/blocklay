/* inspired by https://github.com/arduino/micropython.js/blob/main/micropython.js */
import { sleep } from '../utils/sleep';
import { fixLineBreak } from '../utils/fix-line-break';
import { extract, extractBytes } from '../utils/extract';

const CTRL_A = '\x01'; // raw repl
const CTRL_B = '\x02'; // exit raw repl
const CTRL_C = '\x03'; // ctrl-c
const CTRL_D = '\x04'; // reset (ctrl-d)
const CTRL_E = '\x05'; // paste mode (ctrl-e)
const CTRL_F = '\x06'; // safe boot (ctrl-f)

export class MicroPythonBoard {
  #encoder = new TextEncoder();
  #decoder = new TextDecoder();
  #serial;
  #rejectRun;
  #timeout;
  #timer;

  get serial() {
    return this.#serial;
  }

  set serial(serial) {
    this.#serial = serial;
  }

  get port() {
    return this.#serial?.port;
  }

  get portInfo() {
    return this.#serial?.info;
  }

  get connected() {
    return this.#serial?.connected;
  }

  set timeout(value) {
    this.#timeout = value;
  }

  encodeText(text) {
    return this.#encoder.encode(text);
  }

  decodeText(buffer, stream = false) {
    return this.#decoder.decode(buffer, { stream });
  }

  async requestPort() {}

  async getPort(filter) {}

  async open(port) {}

  close() {}

  write(...args) {
    return this.#serial?.write(...args);
  }

  addEventListener(...args) {
    return this.#serial?.addEventListener(...args);
  }

  removeEventListener(...args) {
    return this.#serial?.removeEventListener(...args);
  }

  readUntil(ending, dataConsumer) {
    return new Promise((resolve, reject) => {
      let buff = '';
      const fn = ({ detail: data }) => {
        if (data) {
          buff += this.decodeText(data, true);
          dataConsumer?.(data);
        }
        if (buff.indexOf(ending) !== -1) {
          clearTimeout(this.#timer);
          this.removeEventListener('data', fn);
          resolve(buff);
        }
      };

      if (this.#timeout) {
        this.#timer = setTimeout(() => {
          this.removeEventListener('data', fn);
          if (this.connected) {
            reject(new Error('Timeout waiting for response'));
          }
        }, this.#timeout);
      }

      this.addEventListener('data', fn);
    });
  }

  async writeAndReadUntil(cmd, expect, dataConsumer) {
    const chunkSize = 128;
    for (let i = 0; i < cmd.length; i += chunkSize) {
      const data = cmd.slice(i, i + chunkSize);
      await this.write(data);
    }
    let out;
    if (expect) {
      out = await this.readUntil(expect, dataConsumer);
    }
    await sleep(10);
    return out;
  }

  async getPrompt() {
    await sleep(150);
    await this.stop();
    await sleep(150);
    const out = await this.writeAndReadUntil(`\r${CTRL_C}${CTRL_B}`, '\r\n>>>');
    return out;
  }

  async enterRawRepl() {
    const out = await this.writeAndReadUntil(CTRL_A, `raw REPL; CTRL-B to exit`);
    return out;
  }

  async exitRawRepl() {
    const out = await this.writeAndReadUntil(CTRL_B, '\r\n>>>');
    return out;
  }

  async execRaw(cmd, dataConsumer) {
    await this.writeAndReadUntil(cmd);
    const out = await this.writeAndReadUntil(CTRL_D, `${CTRL_D}>`, dataConsumer);
    return out;
  }

  async run(code, dataConsumer) {
    return new Promise(async (resolve, reject) => {
      if (this.#rejectRun) {
        this.#rejectRun(new Error('re-run'));
        this.#rejectRun = null;
      }
      this.#rejectRun = reject;
      try {
        await this.enterRawRepl();
        const out = await this.execRaw(code || '#', dataConsumer);
        await this.exitRawRepl();
        return resolve(out);
      } catch (e) {
        reject(e);
        this.#rejectRun = null;
      }
    });
  }

  async eval(code) {
    await this.write(code);
  }

  async stop() {
    if (this.#rejectRun) {
      this.#rejectRun(new Error('pre stop'));
      this.#rejectRun = null;
    }
    // Dismiss any data with ctrl-C
    await this.write(CTRL_C);
  }

  async reset() {
    if (this.#rejectRun) {
      this.#rejectRun(new Error('pre reset'));
      this.#rejectRun = null;
    }
    // Dismiss any data with ctrl-C
    await this.write(CTRL_C);
    // Soft reboot
    await this.write(CTRL_D);
  }

  async exists(filePath = '') {
    let command = '';
    command += `try:\n`;
    command += ` f = open("${filePath}", "r")\n`;
    command += ` print(1)\n`;
    command += `except OSError:\n`;
    command += ` print(0)\n`;
    command += `del f\n`;
    await this.enterRawRepl();
    let out = await this.execRaw(command);
    await this.exitRawRepl();
    const exists = out[2] == '1';
    return exists;
  }

  async listdir(folderPath = '') {
    let command = '';
    command += `import os\n`;
    command += `try:\n`;
    command += ` print(os.listdir("${folderPath}"))\n`;
    command += `except OSError:\n`;
    command += ` print([])\n`;
    await this.enterRawRepl();
    let out = await this.execRaw(command);
    await this.exitRawRepl();
    out = extract(out);
    // Convert text output to js array
    out = out.replace(/'/g, '"');
    const files = JSON.parse(out);
    return files;
  }

  async ilistdir(folderPath = '') {
    let command = '';
    command += `import os\n`;
    command += `try:\n`;
    command += ` l=[]\n`;
    command += ` f=None\n`;
    command += ` for f in os.ilistdir("${folderPath}"):\n`;
    command += `  l.append(list(f))\n`;
    command += ` print(l)\n`;
    command += `except OSError:\n`;
    command += ` print([])\n`;
    command += `del l\n`;
    command += `if f:del f\n`;
    await this.enterRawRepl();
    let out = await this.execRaw(command);
    await this.exitRawRepl();
    out = extract(out);
    // Convert text output to js array
    out = out.replace(/'/g, '"');
    out = out.split('OK');
    let files = JSON.parse(out);
    return files;
  }

  async catBinary(filePath) {
    if (filePath) {
      const chunkSize = 256;
      let command = '';
      command += `with open('${filePath}','rb') as f:\n`;
      command += ` while 1:\n`;
      command += `  b=f.read(${chunkSize})\n`;
      command += `  if not b:break\n`;
      command += `  print(",".join(str(e) for e in b),end=',')\n`;
      command += `del f\n`;
      command += `del b\n`;
      await this.enterRawRepl();
      let out = await this.execRaw(command);
      await this.exitRawRepl();
      out = extractBytes(out, 2, 4);
      return out;
    }
    throw new Error(`Path to file was not specified`);
  }

  async cat(filePath) {
    if (filePath) {
      const chunkSize = 256;
      let command = '';
      command += `with open('${filePath}','r') as f:\n`;
      command += ` while 1:\n`;
      command += `  b=f.read(${chunkSize})\n`;
      command += `  if not b:break\n`;
      command += `  print(b,end='')\n`;
      command += `del f\n`;
      command += `del b\n`;
      await this.enterRawRepl();
      let out = await this.execRaw(command);
      await this.exitRawRepl();
      out = extract(out);
      return fixLineBreak(out);
    }
    throw new Error(`Path to file was not specified`);
  }

  async hash(filePath) {
    if (filePath) {
      const chunkSize = 256;
      let command = '';
      command += `import os\n`;
      command += `import hashlib\n`;
      command += `import binascii\n`;
      command += `hash=hashlib.sha256()\n`;
      command += `with open('${filePath}', 'rb') as f:\n`;
      command += ` while 1:\n`;
      command += `  b=f.read(${chunkSize})\n`;
      command += `  if not b:break\n`;
      command += `  hash.update(b)\n`;
      command += `print(binascii.hexlify(hash.digest()).decode(),end='')\n`;
      command += `del hash\n`;
      command += `del f\n`;
      command += `del b\n`;
      await this.enterRawRepl();
      let out = await this.execRaw(command);
      await this.exitRawRepl();
      out = extract(out);
      return fixLineBreak(out);
    }
    throw new Error(`Path to file was not specified`);
  }

  async save(fileContent, dest, dataConsumer) {
    if (dest) {
      let contentUint8;
      if (typeof fileContent === 'string') {
        contentUint8 = this.encodeText(fixLineBreak(fileContent));
      } else if (fileContent instanceof ArrayBuffer) {
        contentUint8 = new Uint8Array(fileContent);
      } else if (fileContent instanceof Uint8Array) {
        contentUint8 = fileContent;
      } else {
        throw new Error(`${fileContent} must string, Uint8Array or ArrayBuffer`);
      }

      let out = '';
      out += await this.enterRawRepl();
      out += await this.execRaw(`f=open('${dest}','wb')\nw=f.write`);

      const chunkSize = 48;
      for (let i = 0; i < contentUint8.length; i += chunkSize) {
        const slice = Uint8Array.from(contentBuffer.subarray(i, i + chunkSize));
        out += await this.execRaw(`w(bytes([${slice}]))`);
        dataConsumer?.(parseInt((i / contentUint8.length) * 100) + '%');
      }

      out += await this.execRaw(`f.close()\ndel f\ndel w\n`);
      out += await this.exitRawRepl();
      dataConsumer?.('100%');
      return out;
    }
    throw new Error(`Must specify destination paths`);
  }

  async mkdir(filePath) {
    if (filePath) {
      await this.enterRawRepl();
      const out = await this.execRaw(`import os\nos.mkdir('${filePath}')`);
      await this.exitRawRepl();
      return out;
    }
    throw new Error(`Path to folder was not specified`);
  }

  async rmdir(filePath) {
    if (filePath) {
      let command = `import os\n`;
      command += `try:\n`;
      command += `  os.rmdir("${filePath}")\n`;
      command += `except OSError:\n`;
      command += `  print(0)\n`;
      await this.enterRawRepl();
      const out = await this.execRaw(command);
      await this.exitRawRepl();
      return out;
    }
    throw new Error(`Path to folder was not specified`);
  }

  async remove(filePath) {
    if (filePath) {
      let command = `import os\n`;
      command += `try:\n`;
      command += `  os.remove("${filePath}")\n`;
      command += `except OSError:\n`;
      command += `  print(0)\n`;
      await this.enterRawRepl();
      const out = await this.execRaw(command);
      this.exitRawRepl();
      return out;
    }
    throw new Error(`Path to file was not specified`);
  }

  async rename(oldFilePath, newFilePath) {
    if (oldFilePath && newFilePath) {
      await this.enterRawRepl();
      const out = await this.execRaw(`import os\nos.rename('${oldFilePath}', '${newFilePath}')`);
      this.exitRawRepl();
      return out;
    }
    throw new Error(`Path to file was not specified`);
  }
}
