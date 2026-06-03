import { surface } from '../../theme/theme';
import { Button } from '../../components/button/button';
import { CloseIcon } from '../../components/input/input-icons';

export function SearchBox({ onChange, onClose }) {
  return (
    <header
      class={surface({
        border: 'b',
        class: 'w-full h-11 z-30 flex justify-between items-center bg-white dark:bg-gray-800',
      })}
    >
      <div></div>

      <Button
        small
        icon
        ghost
        class="mr-2"
        onClick={onClose}
      >
        <CloseIcon />
      </Button>
    </header>
  );
}
