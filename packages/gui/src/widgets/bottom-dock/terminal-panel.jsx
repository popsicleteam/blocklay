import { useRef, useCallback } from 'preact/hooks';
import { useSignal, useComputed } from '@preact/signals';

import { HotKeys } from '../../lib/hotkeys';
import { Tabs, TabItem } from '../tabs/tabs';
import { Terminal } from '../terminal/terminal';

export function TerminalPanel() {
  const termRef = useRef(null);

  const termSize = useSignal('');

  const tabLabel = useComputed(() => [termSize.value].join(' - '));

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
