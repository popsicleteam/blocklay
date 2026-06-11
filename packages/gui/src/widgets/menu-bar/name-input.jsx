import { useText, Text } from 'preact-i18n';

import { Input } from '../../components/input/input';

export function NameInput() {
  const { nameInput } = useText({
    nameInput: <Text id="menubar.nameInput">Enter project name</Text>,
  });

  return (
    <Input
      class="w-40 mr-2"
      type="text"
      placeholder={nameInput}
    />
  );
}
