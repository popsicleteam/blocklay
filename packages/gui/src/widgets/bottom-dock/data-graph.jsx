import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { surface } from '../../theme';

import { defaultBottomDockHeight, minBottomDockHeight } from './index';

export function DataGraph() {
  const dockHeight = useSignal(parseInt(localStorage['ui:dataGraphHeight'] ?? defaultBottomDockHeight));

  const handleResize = useCallback((e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = dockHeight.value;
    const maxHeight = Math.floor(window.innerHeight * 0.7);
    const resizePreview = (e) => {
      let height = startHeight - (e.clientY - startY);
      if (height > maxHeight) height = maxHeight;
      if (height < minBottomDockHeight) height = minBottomDockHeight;
      if (isNaN(height)) height = parseInt(localStorage['ui:dataGraphHeight'] ?? defaultBottomDockHeight);
      dockHeight.value = height;
    };
    document.addEventListener('pointermove', resizePreview);
    document.addEventListener('pointerup', () => {
      localStorage['ui:dataGraphHeight'] = dockHeight.value;
      localStorage['ui:bottomDockHeight'] = dockHeight.value;
      document.removeEventListener('pointermove', resizePreview);
    });
  }, []);

  return (
    <div
      class={surface({
        class: 'z-10 flex flex-col',
      })}
      style={{ height: `${dockHeight.value}px` }}
    >
      <div
        class="h-1 w-full border-t border-gray-200 dark:border-gray-700 cursor-row-resize"
        onPointerDown={handleResize}
      ></div>

      <div class="grow"></div>
    </div>
  );
}
