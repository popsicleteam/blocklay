import { createLogger } from '@blocklay/logger';

const logger = createLogger('Serial');

export class Serial extends EventTarget {
  #port;
  #reader;
  #encoder = new TextEncoder();

  constructor(port) {
    super();
    this.#port = port;
  }

  #emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  get port() {
    return this.#port;
  }

  get info() {
    return this.#port.getInfo();
  }

  get connected() {
    return this.#port.connected;
  }

  set signals(options) {
    this.#port.setSignals(options);
  }

  async open(options) {
    await this.#port.open(options);

    const disconnectPort = (e) => {
      this.#port.removeEventListener('disconnect', disconnectPort);
      this.#emit('disconnect', e);
    };
    this.#port.addEventListener('disconnect', disconnectPort);

    this.#emit('connect');

    // 开始从串口读取数据
    this.startReadLoop();
  }

  async close() {
    await this.#reader?.cancel();
    await this.#port.close();
    this.#emit('disconnect');
  }

  async startReadLoop() {
    try {
      this.#reader = this.#reader ?? this.#port.readable.getReader();
      const { value, done } = await this.#reader.read();
      if (value) this.#emit('data', value);
      if (!done) return this.startReadLoop();
      await this.#reader.releaseLock();
    } catch (e) {
      this.#emit('error', e);
    }
  }

  async write(data) {
    const encodedData = typeof data === 'string' ? this.#encoder.encode(data) : data;
    try {
      const writer = this.#port.writable.getWriter();
      await writer.write(encodedData);
      await writer.releaseLock();
    } catch (e) {
      this.#emit('error', e);
      logger.error('Write failed:', e);
    }
  }
}
