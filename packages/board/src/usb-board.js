import { sleep } from './lib/sleep.js';
import { Serial } from './lib/serial.js';
import { MicroPythonBoard } from './lib/micropython.js';

export class USBBoard extends MicroPythonBoard {
  requestPort(filters = []) {
    return navigator.serial.requestPort({ filters });
  }

  async open(port, options = {}) {
    if (!port) {
      throw new Error(`No device specified`);
    }
    if (this.serial?.connected) {
      await this.serial.close();
    }

    this.serial = new Serial(port);
    await this.serial.open({
      baudRate: 115200,
      ...options,
    });
  }

  close() {
    if (this.serial?.connected) {
      return this.serial.close();
    }
  }

  async writeAndReadUntil(cmd, expect, dataConsumer) {
    const chunkSize = 256;
    for (let i = 0; i < cmd.length; i += chunkSize) {
      const data = cmd.slice(i, i + chunkSize);
      await this.serial.write(data);
    }
    let out;
    if (expect) {
      out = await this.readUntil(expect, dataConsumer);
    }
    await sleep(10);
    return out;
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

      const chunkSize = 60;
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
}
