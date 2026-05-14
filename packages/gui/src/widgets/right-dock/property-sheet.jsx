import { useCallback } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { surface } from '../../theme';
import { defaultLeftDockWidth } from '../left-dock';

import { defaultRightDockWidth, minRightDockWidth } from './index';

export function PropertySheet() {
  const dockWidth = useSignal(parseInt(localStorage['ui:propertySheetWidth'] ?? defaultRightDockWidth));

  const handleResize = useCallback((e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = dockWidth.value;
    const leftDockWidth = parseInt(localStorage['ui:leftDockWidth'] ?? defaultLeftDockWidth);
    const maxWidth = window.innerWidth - leftDockWidth - 200;
    const resizePreview = (e) => {
      let width = startWidth - (e.clientX - startX);
      if (width > maxWidth) width = maxWidth;
      if (width < minRightDockWidth) width = minRightDockWidth;
      if (isNaN(width)) width = parseInt(localStorage['ui:propertySheetWidth'] ?? defaultRightDockWidth);
      dockWidth.value = width;
    };
    document.addEventListener('pointermove', resizePreview);
    document.addEventListener('pointerup', () => {
      localStorage['ui:propertySheetWidth'] = dockWidth.value;
      localStorage['ui:rightDockWidth'] = dockWidth.value;
      document.removeEventListener('pointermove', resizePreview);
    });
  }, []);

  return (
    <div
      class={surface({
        grain: 'lines315',
        class: 'z-10 flex',
      })}
      style={{ width: `${dockWidth.value}px` }}
    >
      <div
        class="w-1 h-full border-l border-gray-200 dark:border-gray-700 cursor-col-resize"
        onPointerDown={handleResize}
      ></div>

      <div class="grow"></div>
    </div>
  );
}
