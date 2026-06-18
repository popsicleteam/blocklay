import { useHotKeysEffect } from '../../hooks/hotkeys';
import { Button } from '../../components/button/button';

export const BarButton = ({ children, selected, checked, kbd, onKbd, onPointerDown }) => {
  useHotKeysEffect(kbd, () => {
    onKbd();
    return false;
  });

  return (
    <Button
      small
      icon
      ghost
      class={[
        'aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700',
        'aria-checked:text-blue-500 dark:aria-checked:text-blue-400',
      ]}
      aria-checked={checked}
      aria-selected={selected}
      onPointerDown={onPointerDown}
      onClick={onKbd}
    >
      {children}
    </Button>
  );
};
