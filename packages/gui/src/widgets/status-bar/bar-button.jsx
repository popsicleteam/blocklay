import { button } from '../../theme/button';

export const BarButton = ({ children, actived, checked, onClick, onPointerDown }) => (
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
    aria-selected={actived}
    aria-checked={checked}
    onClick={onClick}
    onPointerDown={onPointerDown}
  >
    {children}
  </span>
);
