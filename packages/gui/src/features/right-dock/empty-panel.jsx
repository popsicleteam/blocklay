import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useDocks } from '../../hooks/docks';
import { HotKeys } from '../../hooks/hotkeys';

import { Kbd } from '../../components/kbd/kbd';
import { Button as BaseButton } from '../../components/button/button';

import { BoardMenu } from '../board-menu/board-menu';
import { ConnectIcon } from '../board-menu/board-icons';
import { OpenIcon } from '../file-menu/file-icons';

const Button = ({ children, icon, onClick }) => (
  <BaseButton
    ghost
    small
    class="px-4 flex items-center"
    onClick={onClick}
  >
    {icon && <span class="w-4 mr-1">{icon}</span>}

    {children}
  </BaseButton>
);

export function EmptyPanel() {
  const { rightDock } = useDocks();

  const selectedMenu = useSignal(false);

  const unselectMenu = useCallback(() => (selectedMenu.value = false), []);

  useSignalEffect(() => {
    if (selectedMenu.value) {
      window.addEventListener('pointerdown', unselectMenu);
    } else {
      window.removeEventListener('pointerdown', unselectMenu);
    }
  });

  return (
    <div class="flex-1 flex items-center justify-center px-2">
      <div class="flex flex-col flex-stretch text-center gap-3">
        <div class="max-w-45 mb-6 text-xs text-gray-400 dark:text-gray-500">
          <Text
            id="panel.empty.label"
            fields={{ panel: <Text id={`tips.${rightDock.value}`} /> }}
          >
            Open a project or connect a board to get started
          </Text>
        </div>

        <Button
          icon={<OpenIcon />}
          onClick={useCallback(() => HotKeys.Open.trigger(), [])}
        >
          <span class="mr-3">
            <Text id="panel.empty.open">Open Project</Text>
          </span>

          <Kbd keys={HotKeys.Open} />
        </Button>

        <div class="flex items-center">
          <div class="flex-1 h-px border-b border-gray-200 dark:border-gray-700"></div>
          <div class="mx-3 text-xs text-gray-400 dark:text-gray-500">
            <Text id="panel.empty.or">or</Text>
          </div>
          <div class="flex-1 h-px border-b border-gray-200 dark:border-gray-700"></div>
        </div>

        <Button
          icon={<ConnectIcon />}
          onClick={useCallback(() => (selectedMenu.value = true), [])}
        >
          <Text id="panel.empty.connect">Connect Board</Text>

          {selectedMenu.value && (
            <BoardMenu
              onlyConnect
              placement="bottom"
              onCloseMenu={useCallback(() => (selectedMenu.value = false), [])}
            />
          )}
        </Button>
      </div>
    </div>
  );
}
