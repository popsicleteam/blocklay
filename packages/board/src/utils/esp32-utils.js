import { createLogger } from '@blocklay/logger';

import { BoardUtils } from './board-utils.js';

const logger = createLogger('Esp32Utils');

export class Esp32Utils extends BoardUtils {
  #features;

  get features() {
    return this.#features;
  }

  async readFeatures() {
    let command = '';
    command += `f='{'\n`;
    command += `try:\n`;
    command += ` import bluetooth\n`;
    command += ` f+='"ble":true'\n`;
    command += `except:\n`;
    command += ` pass\n`;
    command += `f+='}'\n`;
    command += `print(f)\n`;
    command += `del f\n`;

    try {
      const out = await this.runCommand(command);
      console.log(out);
      const features = JSON.parse(out);
      this.#features = {
        ...super.features,
        ...features,
      };
    } catch (e) {
      logger.error('Failed to list files from board:', e);
    }
  }
}
