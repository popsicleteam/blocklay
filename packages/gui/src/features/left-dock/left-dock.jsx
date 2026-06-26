import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';

import { useDocks } from '../../hooks/docks';
import { surface } from '../../theme/theme';

import { defaultWidth as defaultRightDockWidth } from '../right-dock/right-dock';

import { ToolBoxPanel } from './tool-box-panel';
import { ExtensionsPanel } from './extensions-panel';
import { AgentPanel } from './agent-panel';

export const defaultWidth = 300;

export function LeftDock() {
  const { leftDock, rightDock } = useDocks();

  const dockWidth = useSignal(parseInt(localStorage[`ui:${leftDock.value}Width`] ?? defaultWidth));

  const resizeDock = useCallback((e) => {
    e.preventDefault();

    const startX = e.clientX;
    const startWidth = dockWidth.value;
    const rightDockWidth = rightDock.value
      ? parseInt(localStorage[`ui:${rightDock.value}Width`] ?? defaultRightDockWidth)
      : 0;
    const maxWidth = window.innerWidth - rightDockWidth - 200;
    const minWidth = 260;

    const startResize = (e) => {
      let width = startWidth + (e.clientX - startX);
      width = Math.min(Math.max(width, minWidth), maxWidth);
      if (isNaN(width)) width = parseInt(localStorage[`ui:${leftDock.value}Width`] ?? defaultWidth);
      dockWidth.value = width;
    };

    const endResize = () => {
      document.removeEventListener('pointermove', startResize);
      document.removeEventListener('pointerup', endResize);
      if (!leftDock.value) return;
      localStorage[`ui:${leftDock.value}Width`] = dockWidth.value;
    };

    document.addEventListener('pointermove', startResize);
    document.addEventListener('pointerup', endResize);
  }, []);

  useSignalEffect(() => {
    dockWidth.value = parseInt(localStorage[`ui:${leftDock.value}Width`] ?? defaultWidth);
  });

  return (
    <div
      class={surface({
        border: 'r',
        class: 'z-10 flex',
      })}
      style={{ width: `${dockWidth.value}px` }}
    >
      {leftDock.value === 'toolbox' && <ToolBoxPanel />}

      {leftDock.value === 'extensions' && <ExtensionsPanel />}

      {leftDock.value === 'agent' && <AgentPanel />}

      <div
        class="absolute right-0 w-1 h-full z-30 cursor-col-resize"
        onPointerDown={resizeDock}
      ></div>
    </div>
  );
}
