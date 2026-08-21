import { useRef, useCallback } from 'preact/hooks';
import { useSignal, useComputed } from '@preact/signals';
import { Text } from 'preact-i18n';

import { useBoard } from '@blocklay/board';

import { HotKeys } from '../../hooks/hotkeys';
import { Tabs, TabItem } from '../../components/tabs/tabs';

import { Terminal } from '../terminal/terminal';

const TerminalIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M5 7l5 5l-5 5" />
    <path d="M13 17l6 0" />
  </svg>
);

export function TerminalPanel() {
  const { utils: boardUtils } = useBoard();

  const termRef = useRef(null);

  const termSize = useSignal('');

  const tabLabel = useComputed(() =>
    [boardUtils.value?.info.machine.split('with')[0].trim(), termSize.value].filter(Boolean).join(' - '),
  );

  const changeSize = useCallback((size) => (termSize.value = `${size.cols}×${size.rows}`), []);

  return (
    <div class="flex-1 flex flex-col">
      <Tabs>
        <TabItem
          onClick={useCallback(() => termRef.current.focus(), [])}
          onClose={useCallback(() => HotKeys.BottomDock.trigger(), [])}
        >
          <span class="size-4 mr-1">
            <TerminalIcon />
          </span>
          {boardUtils.value ? tabLabel : <Text id="board.waitforConnect">Waiting for board connection...</Text>}
        </TabItem>
      </Tabs>

      <Terminal
        terminalRef={termRef}
        onChangeSize={changeSize}
      />
    </div>
  );
}
