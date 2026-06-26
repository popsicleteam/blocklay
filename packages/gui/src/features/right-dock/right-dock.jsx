import { useCallback } from 'preact/hooks';
import { useSignal, useSignalEffect } from '@preact/signals';

import { useDocks } from '../../hooks/docks';
import { useBoard } from '../../hooks/board';

import { surface } from '../../theme/theme';

import { defaultWidth as defaultLeftDockWidth } from '../left-dock/left-dock';

import { PropertySheetPanel } from './property-sheet-panel';
import { FileExplorerPanel } from './file-explorer-panel';
import { BoardInfoPanel } from './board-info-panel';
import { EmptyPanel } from './empty-panel';

export const defaultWidth = 340;

export function RightDock() {
  const { leftDock, rightDock } = useDocks();

  const { board } = useBoard();

  const dockWidth = useSignal(parseInt(localStorage[`ui:${rightDock.value}Width`] ?? defaultWidth));

  const resizeDock = useCallback((e) => {
    e.preventDefault();

    const startX = e.clientX;
    const startWidth = dockWidth.value;
    const leftDockWidth = leftDock.value
      ? parseInt(localStorage[`ui:${leftDock.value}Width`] ?? defaultLeftDockWidth)
      : 0;
    const maxWidth = window.innerWidth - leftDockWidth - 200;
    const minWidth = 50;

    const startResize = (e) => {
      let width = startWidth - (e.clientX - startX);
      width = Math.min(Math.max(width, minWidth), maxWidth);
      if (isNaN(width)) width = parseInt(localStorage[`ui:${rightDock.value}Width`] ?? defaultWidth);
      dockWidth.value = width;
    };

    const endResize = () => {
      document.removeEventListener('pointermove', startResize);
      document.removeEventListener('pointerup', endResize);
      if (!rightDock.value) return;
      localStorage[`ui:${rightDock.value}Width`] = dockWidth.value;
    };

    document.addEventListener('pointermove', startResize);
    document.addEventListener('pointerup', endResize);
  }, []);

  useSignalEffect(() => {
    dockWidth.value = parseInt(localStorage[`ui:${rightDock.value}Width`] ?? defaultWidth);
  });

  return (
    <div
      class={surface({
        border: 'l',
        class: 'z-10 flex',
      })}
      style={{ width: `${dockWidth.value}px` }}
    >
      {board.value ? (
        <>
          {rightDock.value === 'propertySheet' && <PropertySheetPanel />}

          {rightDock.value === 'fileExplorer' && <FileExplorerPanel />}

          {rightDock.value === 'boardInfo' && <BoardInfoPanel />}
        </>
      ) : (
        <EmptyPanel />
      )}

      <div
        class="absolute left-0 w-1 h-full z-30 cursor-col-resize"
        onPointerDown={resizeDock}
      ></div>
    </div>
  );
}
