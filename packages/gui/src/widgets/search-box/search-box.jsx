import { surface, button } from '../../theme/theme';
import { CloseIcon } from '../input/input-icons';

export function SearchBox({ onChange, onClose }) {
  return (
    <header
      class={surface({
        border: 'b',
        class: ['w-full h-11 z-30', 'flex justify-between items-center', 'bg-white dark:bg-gray-800'],
      })}
    >
      <div></div>

      <span
        class={button({
          size: 'sm',
          shape: 'icon',
          grain: 'ghost',
          class: 'mr-2',
        })}
        onClick={onClose}
      >
        <CloseIcon />
      </span>
    </header>
  );
}
