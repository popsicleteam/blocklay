import { BLE } from './ble';

const SERVICE_UUID = 'f0b4a3c2-1d2e-3f4a-5b6c-7d8e9f0a1b2c';
const TX_CHAR_UUID = 'f0b4a3c2-1d2e-3f4a-5b6c-7d8e9f0a1b2d';
const RX_CHAR_UUID = 'f0b4a3c2-1d2e-3f4a-5b6c-7d8e9f0a1b2e';

export class BLESerial extends BLE {
  static SERVICE_UUID = SERVICE_UUID;

  get port() {
    return this.server;
  }

  async open() {
    await super.open();
    await this.startNotifications(SERVICE_UUID, RX_CHAR_UUID);
  }

  async write(data) {
    await super.write(SERVICE_UUID, TX_CHAR_UUID, data);
  }
}
