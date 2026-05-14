import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { surface } from '../../theme';
import { defaultRightDockWidth } from '../right-dock';

import { defaultLeftDockWidth, minLeftDockWidth } from './index';

export function Extensions() {
  const dockWidth = useSignal(parseInt(localStorage['ui:extensionsWidth'] ?? defaultLeftDockWidth));

  const handleResize = useCallback((e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = dockWidth.value;
    const rightDockWidth = parseInt(localStorage['ui:rightDockWidth'] ?? defaultRightDockWidth);
    const maxWidth = window.innerWidth - rightDockWidth - 200;
    const resizePreview = (e) => {
      let width = startWidth + (e.clientX - startX);
      if (width > maxWidth) width = maxWidth;
      if (width < minLeftDockWidth) width = minLeftDockWidth;
      if (isNaN(width)) width = parseInt(localStorage['ui:extensionsWidth'] ?? defaultLeftDockWidth);
      dockWidth.value = width;
    };
    document.addEventListener('pointermove', resizePreview);
    document.addEventListener('pointerup', () => {
      localStorage['ui:extensionsWidth'] = dockWidth.value;
      localStorage['ui:leftDockWidth'] = dockWidth.value;
      document.removeEventListener('pointermove', resizePreview);
    });
  }, []);

  return (
    <div
      class={surface({
        class: 'z-10 flex',
      })}
      style={{ width: `${dockWidth.value}px` }}
    >
      <div class="grow"></div>

      <div
        class="w-0.75 h-full border-r border-gray-200 dark:border-gray-700 cursor-col-resize"
        onPointerDown={handleResize}
      ></div>
    </div>
  );
}
