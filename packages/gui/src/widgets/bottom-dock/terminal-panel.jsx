import { useRef, useCallback } from 'preact/hooks';
import { useSignal, useComputed } from '@preact/signals';

import { useBoard } from '../../lib/board';
import { HotKeys } from '../../lib/hotkeys';
import { Tabs, TabItem } from '../tabs/tabs';
import { Terminal } from '../terminal/terminal';

export function TerminalPanel() {
  const { utils } = useBoard();

  const termRef = useRef(null);

  const termSize = useSignal('');

  const tabLabel = useComputed(() => [utils.value?.info.machine, termSize.value].filter(Boolean).join(' - '));

  const changeSize = useCallback((size) => (termSize.value = `${size.cols}×${size.rows}`), []);

  return (
    <div class="flex-1 flex flex-col">
      <Tabs>
        <TabItem
          onClick={useCallback(() => termRef.current.focus(), [])}
          onClose={useCallback(() => HotKeys.BottomDock.trigger(), [])}
        >
          {tabLabel}
        </TabItem>
      </Tabs>

      <Terminal
        terminalRef={termRef}
        onChangeSize={changeSize}
      />
    </div>
  );
}
