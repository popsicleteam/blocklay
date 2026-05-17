import { useCallback } from 'preact/hooks';
import { useSignal, useComputed } from '@preact/signals';

import { Terminal } from '../terminal/terminal';

import { Tabs, TabItem } from '../tabs/tabs';

export function TerminalPanel() {
  const termSize = useSignal('');

  const tabLabel = useComputed(() => [termSize.value].join(' - '));

  const changeSize = useCallback((size) => (termSize.value = `${size.cols}×${size.rows}`), []);

  return (
    <div class="flex-1 flex flex-col">
      <Tabs>
        <TabItem>{tabLabel}</TabItem>
      </Tabs>

      <Terminal onChangeSize={changeSize} />
    </div>
  );
}
