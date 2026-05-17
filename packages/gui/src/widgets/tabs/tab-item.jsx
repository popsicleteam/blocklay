import { surface, button } from '../../theme/theme';
import { CloseIcon } from '../input/input-icons';

export const TabItem = ({ children, onClose }) => (
  <li
    class={surface({
      border: 'r',
      class: 'px-6 flex items-center group bg-white dark:bg-gray-800',
    })}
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
      >
        <CloseIcon />
      </span>
    )}
  </li>
);
