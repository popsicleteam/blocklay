export class BLE extends EventTarget {
  #server;
  #device;
  #encoder = new TextEncoder();

  constructor(server) {
    super();
    this.#server = server;
    this.#device = server.device;
  }

  #emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  get server() {
    return this.#server;
  }

  get info() {
    return {
      id: this.#device.id,
      name: this.#device.name,
    };
  }

  get connected() {
    return this.#server.connected;
  }

  async open() {
    await this.#server.connect();

    const disconnectedServer = (e) => {
      this.#device.removeEventListener('gattserverdisconnected', disconnectedServer);
      this.#emit('disconnect', e);
    };
    this.#device.addEventListener('gattserverdisconnected', disconnectedServer);

    this.#emit('connect');
  }

  close() {
    this.#server.disconnect();
  }

  async startNotifications(serviceId, characteristicId) {
    try {
      const service = await this.#server.getPrimaryService(serviceId);
      const characteristic = await service.getCharacteristic(characteristicId);
      await characteristic.stopNotifications();
      const valueChanged = (e) => {
        const dataView = e.target.value;
        const buffer = new Uint8Array(dataView.buffer);
        this.#emit('data', buffer);
      };
      const removeListener = () => {
        characteristic.removeEventListener('characteristicvaluechanged', valueChanged);
        this.#device.removeEventListener('gattserverdisconnected', removeListener);
      };
      characteristic.addEventListener('characteristicvaluechanged', valueChanged);
      this.#device.addEventListener('gattserverdisconnected', removeListener);
      await characteristic.startNotifications();
    } catch (e) {
      this.#emit('error', e);
    }
  }

  async read(serviceId, characteristicId, optStartNotifications = false) {
    try {
      const service = await this.#server.getPrimaryService(serviceId);
      const characteristic = await service.getCharacteristic(characteristicId);
      if (optStartNotifications) this.startNotifications(serviceId, characteristicId);
      const dataView = await characteristic.readValue();
      const message = new Uint8Array(dataView.buffer);
      return message;
    } catch (e) {
      this.#emit('error', e);
    }
  }

  async write(serviceId, characteristicId, data, withResponse = null) {
    const encodedData = typeof data === 'string' ? this.#encoder.encode(data) : data;
    try {
      const service = await this.#server.getPrimaryService(serviceId);
      const characteristic = await service.getCharacteristic(characteristicId);
      if (withResponse && characteristic.writeValueWithResponse) {
        await characteristic.writeValueWithResponse(encodedData);
      }
      if (withResponse === false && characteristic.writeValueWithoutResponse) {
        await characteristic.writeValueWithoutResponse(encodedData);
      }
      await characteristic.writeValue(encodedData);
    } catch (e) {
      this.#emit('error', e);
    }
  }
}
