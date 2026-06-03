const DB_NAME = 'SimpleLogDB';
const STORE_NAME = 'logs';
const DB_VERSION = 1;
const LEVELS = ['debug', 'log', 'info', 'warn', 'error'];

const isLevelGE = (level, minLevel) => LEVELS.indexOf(level) >= LEVELS.indexOf(minLevel);

export class Logger {
  static dbConnection = null;

  #target;
  #minLevel;

  constructor(target, minLevel = 'log') {
    if (typeof target !== 'string' || target.trim() === '') {
      throw new Error('target must be a non-empty string');
    }
    if (!LEVELS.includes(minLevel)) {
      throw new Error('minLevel must be one of: debug, log, info, warn, error');
    }
    this.#target = target;
    this.#minLevel = minLevel;
  }

  #consoleLog(level, messages) {
    const method = console[level !== 'debug' ? level : 'log'] ?? console.log;
    const prefix = level === 'log' ? `${this.#target}:` : `[${level.toUpperCase()}] ${this.#target}:`;
    method(prefix, ...messages);
  }

  async #openDB() {
    if (Logger.dbConnection) return Logger.dbConnection;

    Logger.dbConnection = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onerror = () => {
        Logger.dbConnection = null;
        reject(request.error);
      };
      request.onsuccess = () => resolve(request.result);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
          store.createIndex('by_target', 'target');
          store.createIndex('by_time', 'time');
        }
      };
    });
    return Logger.dbConnection;
  }

  async #storeLog(level, messageStr) {
    try {
      const db = await this.#openDB();
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      await new Promise((resolve, reject) => {
        const req = store.add({
          target: this.#target,
          level,
          message: messageStr,
          time: new Date().toISOString(),
        });
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.error('[IndexedDB] Failed to write log:', err);
    }
  }

  async log(first, ...rest) {
    let level, messages;
    if (LEVELS.includes(first)) {
      level = first;
      messages = rest;
    } else {
      level = 'log';
      messages = [first, ...rest];
    }
    if (messages.length === 0) return;

    this.#consoleLog(level, messages);

    if (!isLevelGE(level, this.#minLevel)) return;

    const messageStr = messages
      .map((m) => {
        if (m === null) return 'null';
        if (m === undefined) return 'undefined';
        if (typeof m === 'object') {
          try {
            return JSON.stringify(m);
          } catch {
            return String(m);
          }
        }
        return String(m);
      })
      .join(' ');

    await this.#storeLog(level, messageStr);
  }

  debug(...args) {
    return this.log('debug', ...args);
  }
  info(...args) {
    return this.log('info', ...args);
  }
  warn(...args) {
    return this.log('warn', ...args);
  }
  error(...args) {
    return this.log('error', ...args);
  }

  async export(minLevel) {
    const db = await this.#openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const index = tx.objectStore(STORE_NAME).index('by_target');
    const range = IDBKeyRange.only(this.#target);
    const logs = [];

    return new Promise((resolve, reject) => {
      const cursorReq = index.openCursor(range);
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          const { id, ...log } = cursor.value;
          if (!minLevel || isLevelGE(log.level, minLevel)) logs.push(log);
          cursor.continue();
        } else {
          logs.sort((a, b) => new Date(a.time) - new Date(b.time));
          resolve(logs);
        }
      };
      cursorReq.onerror = () => reject(cursorReq.error);
      tx.onerror = () => reject(tx.error);
    });
  }

  async clear() {
    const db = await this.#openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const index = tx.objectStore(STORE_NAME).index('by_target');
    const range = IDBKeyRange.only(this.#target);

    return new Promise((resolve, reject) => {
      const cursorReq = index.openCursor(range);
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (cursor) {
          cursor.delete();
          cursor.continue();
        } else {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        }
      };
      cursorReq.onerror = () => reject(cursorReq.error);
    });
  }
}
