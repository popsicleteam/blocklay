import { useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';
import { cn } from 'tailwind-variants';

import { surface } from '../../theme/surface';
import { Portal } from '../portal/portal';

export function ToolTip({ children, target, placement }) {
  const visible = useSignal(false);

  useEffect(() => {
    const targetNode = target ?? this.__P;
    if (!targetNode) return;

    const showTip = () => (visible.value = true);
    const hideTip = () => (visible.value = false);

    targetNode.addEventListener('pointerenter', showTip);
    targetNode.addEventListener('pointerleave', hideTip);
    window.addEventListener('pointerleave', hideTip);

    return () => {
      targetNode.removeEventListener('pointerenter', showTip);
      targetNode.removeEventListener('pointerleave', hideTip);
      window.removeEventListener('pointerleave', hideTip);
    };
  }, []);

  return (
    visible.value && (
      <Portal
        target={target}
        placement={placement}
      >
        <div
          class={surface({
            border: 'xy',
            shadow: 'xs',
            class: cn(
              'px-2 py-1 text-xs text-nowrap',
              'rounded-md overflow-hidden inline-flex flex-col',
              '[--pattern-fg:var(--color-gray-200)]/40',
              'dark:[--pattern-fg:var(--color-gray-700)]/40',
            ),
          })}
        >
          {children}
        </div>
      </Portal>
    )
  );
}
