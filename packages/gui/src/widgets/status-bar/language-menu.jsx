import { useCallback } from 'preact/hooks';

import { useLocale } from '@blocklay/i18n';

import { Menu, MenuItem } from '../menu';

export function LanguageMenu() {
  const { language, languages } = useLocale();

  return (
    <Menu
      compact
      checkable
    >
      {Object.entries(languages).map(([code, name]) => (
        <MenuItem
          key={code}
          checked={language.value === code}
          onClick={useCallback(() => (language.value = code), [])}
        >
          {name}
        </MenuItem>
      ))}
    </Menu>
  );
}
