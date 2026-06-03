import { useCallback } from 'preact/hooks';

import { useLocale } from '@blocklay/i18n';

import { Menu, MenuItem } from '../../components/menu/menu';

export function LanguageMenu({ onClose }) {
  const { language, languages } = useLocale();

  return (
    <Menu
      compact
      checkable
      placement="top-left"
      onClose={onClose}
    >
      {Object.entries(languages).map(([code, name]) => (
        <MenuItem
          key={code}
          checked={language.value === code}
          onClick={language.value !== code && useCallback(() => (language.value = code), [])}
        >
          {name}
        </MenuItem>
      ))}
    </Menu>
  );
}
