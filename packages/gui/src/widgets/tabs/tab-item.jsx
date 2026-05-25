import { useCallback } from 'preact/hooks';

import { surface, button } from '../../theme/theme';
import { CloseIcon } from '../input/input-icons';

export const TabItem = ({ children, actived, onClick, onClose }) => (
  <li
    class={surface({
      border: 'r',
      class: [
        'px-6 flex items-center group border-b',
        '[&:first-child:nth-last-child(2)]:border-b-0',
        '[&:first-child:nth-last-child(2)]:bg-white dark:[&:first-child:nth-last-child(2)]:bg-gray-800',
        'aria-actived:border-b-0 aria-actived:bg-white dark:aria-actived:bg-gray-800',
        'cursor-pointer',
      ],
    })}
    aria-actived={actived}
    onClick={onClick}
  >
    {children}

    {onClose && (
      <span
        class={button({
          size: 'sm',
          shape: 'icon',
          grain: 'ghost',
          class: ['absolute right-1 size-4.5 p-0.5', 'not-group-hover:hidden'],
        })}
        onClick={useCallback(
          (e) => {
            e.stopPropagation();
            onClose();
          },
          [onClose],
        )}
      >
        <CloseIcon />
      </span>
    )}
  </li>
);
