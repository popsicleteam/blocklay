import { HotKeys, useHotKeysEffect } from '../../lib/hotkeys';
import { Dialog } from '../dialog/dialog';

export function AboutDialog({ onClose }) {
  useHotKeysEffect(
    HotKeys.Escape,
    'aboutDialog',
    () => {
      onClose?.();
      return false;
    },
    true,
  );

  return (
    <Dialog
      onClose={false}
      onFinish={onClose}
    >
      <div class="w-full text-3xl font-extrabold text-center">Blocklay</div>
    </Dialog>
  );
}
