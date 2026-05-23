import { HotKeys, useHotKeysEffect } from '../kbd/kbd';
import { Dialog } from '../dialog/dialog';

export function AboutDialog({ onClose }) {
  useHotKeysEffect(HotKeys.Escape, () => {
    onClose?.();
    return false;
  });

  return (
    <Dialog
      onClose={false}
      onFinish={onClose}
    >
      aaaaa
    </Dialog>
  );
}
