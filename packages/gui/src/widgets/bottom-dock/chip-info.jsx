import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { surface } from '../../theme';

import { defaultBottomDockHeight } from './index';

const minHeight = 100;

export function ChipInfo() {
  const dockHeight = useSignal(parseInt(localStorage['ui:chipInfoHeight'] ?? defaultBottomDockHeight));

  const handleResize = useCallback((e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startHeight = dockHeight.value;
    const maxHeight = Math.floor(window.innerHeight * 0.7);
    const resizePreview = (e) => {
      let height = startHeight - (e.clientY - startY);
      if (height > maxHeight) height = maxHeight;
      if (height < minHeight) height = minHeight;
      if (isNaN(height)) height = parseInt(localStorage['ui:chipInfoHeight'] ?? defaultBottomDockHeight);
      dockHeight.value = height;
    };
    document.addEventListener('pointermove', resizePreview);
    document.addEventListener('pointerup', () => {
      localStorage['ui:chipInfoHeight'] = dockHeight.value;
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
