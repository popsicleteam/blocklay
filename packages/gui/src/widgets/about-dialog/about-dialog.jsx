import { Dialog } from '../../components/dialog/dialog';

export function AboutDialog({ onClose }) {
  return (
    <Dialog onFinish={onClose}>
      <div class="w-full text-3xl font-extrabold text-center">Blocklay</div>
    </Dialog>
  );
}
