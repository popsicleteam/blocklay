import { BLE } from './ble';

const SERVICE_UUID = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const TX_CHAR_UUID = '6e400002-b5a3-f393-e0a9-e50e24dcca9e';
const RX_CHAR_UUID = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';

export class BLESerial extends BLE {
  static SERVICE_UUID = SERVICE_UUID;
  static TX_CHAR_UUID = TX_CHAR_UUID;
  static RX_CHAR_UUID = RX_CHAR_UUID;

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
