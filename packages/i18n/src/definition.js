import { readdirSync, readFileSync } from 'node:fs';
import { resolve, extname, basename } from 'node:path';

const languages = {};

const messages = {};

const root = resolve(__dirname, '../messages');

const files = readdirSync(root).sort();

for (const file of files) {
  if (extname(file) !== '.toml') continue;
  const language = basename(file, '.toml');
  const content = readFileSync(resolve(root, file), 'utf8');
  const data = Bun.TOML.parse(content);
  languages[language] = data.language;
  messages[language] = data;
}

export const createDefinition = () => ({ languages, messages });
