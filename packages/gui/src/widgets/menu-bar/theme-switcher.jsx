import { useCallback } from 'preact/hooks';

import { useTheme } from '@blocklay/utils';
import { bg, button } from '../../theme/theme';

import { SystemIcon, LightIcon, DarkIcon } from './theme-icons';

const ThemeButton = ({ icon, checked, onClick }) => (
  <label
    class={button({
      size: 'md',
      shape: 'icon',
      grain: 'ghost',
      class: [
        'p-1 rounded-full',
        'data-checked:bg-white data-checked:border data-checked:border-gray-200',
        'dark:data-checked:bg-gray-800 dark:data-checked:border-gray-700',
      ],
    })}
    data-checked={checked ? true : undefined}
    onClick={onClick}
  >
    {icon}
  </label>
);

export function ThemeSwitcher() {
  const theme = useTheme();

  return (
    <div
      class={bg({
        grain: 'sink',
        class: [
          'p-0.5',
          'inline-grid gap-0.5 grid-flow-col',
          // 'not-hover:*:not-data-checked:hidden',
          'rounded-full',
        ],
      })}
    >
      <ThemeButton
        icon={<SystemIcon />}
        checked={theme.value !== 'dark' && theme.value !== 'light'}
        onClick={useCallback(() => (theme.value = 'system'), [])}
      />
      <ThemeButton
        icon={<LightIcon />}
        checked={theme.value === 'light'}
        onClick={useCallback(() => (theme.value = 'light'), [])}
      />
      <ThemeButton
        icon={<DarkIcon />}
        checked={theme.value === 'dark'}
        onClick={useCallback(() => (theme.value = 'dark'), [])}
      />
    </div>
  );
}
