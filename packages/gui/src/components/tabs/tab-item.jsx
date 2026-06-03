import { useCallback, useEffect, useRef } from 'preact/hooks';

import { surface, button } from '../../theme/theme';
import { CloseIcon } from '../../components/input/input-icons';

export const TabItem = ({ children, selected, dot, onClick, onClose }) => {
  const itemRef = useRef(null);

  useEffect(() => {
    if (!selected) return;
    itemRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [selected]);

  return (
    <li
      ref={itemRef}
      class={surface({
        border: 'r',
        class: [
          'px-6 flex items-center group border-b',
          '[&:first-child:nth-last-child(2)]:border-b-0',
          '[&:first-child:nth-last-child(2)]:bg-white dark:[&:first-child:nth-last-child(2)]:bg-gray-800',
          'aria-selected:border-b-0 aria-selected:bg-white dark:aria-selected:bg-gray-800',
          'cursor-pointer',
        ],
      })}
      aria-selected={selected}
      onClick={onClick}
    >
      {dot && <div class="absolute left-2 size-1.5 rounded-full bg-blue-500 dark:bg-blue-400"></div>}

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
};
