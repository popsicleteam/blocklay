import { Logger } from './logger';

export const createLogger = (target, minLevel = 'info') => new Logger(target, minLevel);
