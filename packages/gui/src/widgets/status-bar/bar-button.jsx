import { button } from '../../theme/button';

export const BarButton = ({ children, actived, checked, onClick, onPointerDown }) => (
  <span
    class={button({
      size: 'sm',
      shape: 'icon',
      grain: 'ghost',
      class: [
        'data-actived:bg-gray-200 dark:data-actived:bg-gray-700',
        'data-checked:text-blue-500 dark:data-checked:text-blue-400',
      ],
    })}
    data-actived={actived ? true : undefined}
    data-checked={checked ? true : undefined}
    onClick={onClick}
    onPointerDown={onPointerDown}
  >
    {children}
  </span>
);
