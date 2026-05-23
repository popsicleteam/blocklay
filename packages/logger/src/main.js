import { Logger } from './logger.js';

export const createLogger = (target, minLevel = 'info') => new Logger(target, minLevel);
