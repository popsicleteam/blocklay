import { Dialog } from '../../components/dialog/dialog';

export const LogoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M18 4a3 3 0 0 1 2 5.235v8.765a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8.764a3 3 0 0 1 1.824 -5.231h12.176v-.005" />
    <path d="M10 8v6a2 2 0 1 0 4 0v-1a2 2 0 1 0 -4 0v1" />
    <path d="M16 16l.01 0" />
  </svg>
);

export function AboutDialog({ onClose }) {
  return (
    <Dialog onFinish={onClose}>
      <div class="w-full flex items-center justify-center">
        <span class="size-11">
          <LogoIcon />
        </span>
        <span class="ml-1 text-3xl font-logo font-bold">blocklay</span>
      </div>
    </Dialog>
  );
}
