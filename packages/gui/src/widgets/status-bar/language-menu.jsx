import { useCallback, useEffect } from 'preact/hooks';

import { useLocale } from '@blocklay/i18n';

import { Menu, MenuItem } from '../menu';

export function LanguageMenu({ onChange }) {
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
          onClick={
            language.value !== code &&
            useCallback(() => {
              const oldValue = language.value;
              language.value = code;
              onChange?.(code, oldValue);
            }, [onChange])
          }
        >
          {name}
        </MenuItem>
      ))}
    </Menu>
  );
}
