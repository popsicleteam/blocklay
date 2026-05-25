import { HotKeys, useHotKeysEffect } from '../../lib/hotkeys';
import { Dialog } from '../dialog/dialog';

export function AboutDialog({ onClose }) {
  useHotKeysEffect(HotKeys.Escape, 'aboutDialog', () => {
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
