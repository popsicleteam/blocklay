import { useCallback } from 'preact/hooks';
import { useText, Text } from 'preact-i18n';

import { useStorage } from '@blocklay/storage';

import { Input } from '../../components/input/input';

export function NameInput() {
  const { metadata } = useStorage();

  const { nameInput } = useText({
    nameInput: <Text id="menu.bar.nameInput">Enter project name</Text>,
  });

  return (
    <Input
      class="w-48 mr-2"
      type="text"
      disabled={!metadata.value}
      placeholder={nameInput}
      value={metadata.value?.description}
      onChange={useCallback(
        (e) => metadata.value && (metadata.value = { ...metadata.value, description: e.detail.value }),
      )}
    />
  );
}
