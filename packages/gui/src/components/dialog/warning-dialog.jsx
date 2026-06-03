import { Dialog } from './dialog';

export const WarningDialog = ({ message, onClose }) => (
  <Dialog onClose={onClose}>
    <div class="w-full text-3xl font-extrabold text-center">{message}</div>
  </Dialog>
);
