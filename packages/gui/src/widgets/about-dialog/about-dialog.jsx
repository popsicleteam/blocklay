import { HotKeys, useHotKeys } from '../kbd/kbd';
import { Dialog } from '../dialog/dialog';

export function AboutDialog({ onClose }) {
  useHotKeys(HotKeys.Escape, () => {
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
