import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';

import { useDocks } from '../../hooks/docks';

import { surface } from '../../theme/theme';

import { DataGraphPanel } from './data-graph-panel';
import { TerminalPanel } from './terminal-panel';

export const defaultHeight = 200;

export function BottomDock() {
  const { bottomDock } = useDocks();

  const dockHeight = useSignal(parseInt(localStorage[`ui:${bottomDock.value}Height`] ?? defaultHeight));

  const resizeDock = useCallback((e) => {
    e.preventDefault();

    const startY = e.clientY;
    const startHeight = dockHeight.value;
    const maxHeight = Math.floor(window.innerHeight * 0.7);
    const minHeight = 80;

    const resizePreview = (e) => {
      let height = startHeight - (e.clientY - startY);
      height = Math.min(Math.max(height, minHeight), maxHeight);
      if (isNaN(height)) height = parseInt(localStorage[`ui:${bottomDock.value}Height`] ?? defaultHeight);
      dockHeight.value = height;
    };

    document.addEventListener('pointermove', resizePreview);
    document.addEventListener('pointerup', () => {
      localStorage[`ui:${bottomDock.value}Height`] = dockHeight.value;
      localStorage['ui:bottomDockHeight'] = dockHeight.value;
      document.removeEventListener('pointermove', resizePreview);
    });
  }, []);

  useSignalEffect(() => {
    dockHeight.value = parseInt(localStorage[`ui:${bottomDock.value}Height`] ?? defaultHeight);
  });

  return (
    <div
      class={surface({
        border: 't',
        class: 'z-10 flex',
      })}
      style={{ height: `${dockHeight.value}px` }}
    >
      {bottomDock.value === 'dataGraph' && <DataGraphPanel />}

      {bottomDock.value === 'terminal' && <TerminalPanel />}

      <div
        class="absolute top-0 h-1 w-full z-30 cursor-row-resize"
        onPointerDown={resizeDock}
      ></div>
    </div>
  );
}
