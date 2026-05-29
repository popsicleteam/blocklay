import { button } from '../../theme/button';
import { useHotKeysEffect } from '../../lib/hotkeys';

export const BarButton = ({ children, selected, checked, kbd, onKbd, onPointerDown }) => {
  useHotKeysEffect(kbd, () => {
    onKbd();
    return false;
  });

  return (
    <span
      class={button({
        size: 'sm',
        shape: 'icon',
        grain: 'ghost',
        class: [
          'aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700',
          'aria-checked:text-blue-500 dark:aria-checked:text-blue-400',
        ],
      })}
      aria-checked={checked}
      aria-selected={selected}
      onPointerDown={onPointerDown}
      onClick={onKbd}
    >
      {children}
    </span>
  );
};
