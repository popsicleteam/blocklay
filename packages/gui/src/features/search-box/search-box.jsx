import { useImperativeHandle } from 'preact/hooks';
import { useText, Text } from 'preact-i18n';

import { surface } from '../../theme/theme';

import { Input, CloseIcon } from '../../components/input/input';
import { Button as BaseButton } from '../../components/button/button';

import { ReplaceIcon, PrevIcon, NextIcon } from './search-icons';

const Button = ({ children, ...rest }) => (
  <BaseButton
    small
    icon
    ghost
    class="size-5 p-0.5"
    {...rest}
  >
    {children}
  </BaseButton>
);

const Vr = () => <span class="w-1 h-5 mr-1 border-r border-gray-200 dark:border-gray-700"></span>;

export function SearchBox({ searchRef, onChange, onClose }) {
  const { placeholder } = useText({
    placeholder: <Text id="placeholders.search">Search...</Text>,
  });

  useImperativeHandle(searchRef, () => ({}));

  return (
    <header
      class={surface({
        class: 'w-full h-11 z-30 px-2 flex justify-between items-center bg-white dark:bg-gray-800',
      })}
    >
      <div class="flex-1 flex items-center gap-1 mr-14">
        <Input
          firstFocus
          class="flex-1"
          placeholder={placeholder}
          onEscape={onClose}
        />

        <Button>
          <ReplaceIcon />
        </Button>

        <Vr />

        <Button>
          <PrevIcon />
        </Button>

        <Button>
          <NextIcon />
        </Button>
      </div>

      <Button onClick={onClose}>
        <CloseIcon />
      </Button>
    </header>
  );
}
