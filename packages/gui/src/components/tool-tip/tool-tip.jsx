import { useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { surface } from '../../theme/theme';

import { Portal } from '../portal/portal';
import { Kbd } from '../kbd/kbd';

export function ToolTip({ children, target, placement, kbd, delay }) {
  const visible = useSignal(false);

  useEffect(() => {
    const targetNode = target ?? this.__P;
    if (!targetNode) return;

    let timer;
    const showTip = () => {
      timer = setTimeout(() => (visible.value = true), delay ?? 500);
    };
    const hideTip = () => {
      clearTimeout(timer);
      visible.value = false;
    };

    targetNode.addEventListener('pointerenter', showTip);
    targetNode.addEventListener('pointerleave', hideTip);
    window.addEventListener('pointerleave', hideTip);

    return () => {
      targetNode.removeEventListener('pointerenter', showTip);
      targetNode.removeEventListener('pointerleave', hideTip);
      window.removeEventListener('pointerleave', hideTip);
      clearTimeout(timer);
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
            class: [
              'px-2 py-1 text-xs text-nowrap',
              'rounded-md overflow-hidden inline-flex flex-col',
              '[--pattern-fg:var(--color-gray-200)]/40',
              'dark:[--pattern-fg:var(--color-gray-700)]/40',
            ],
          })}
        >
          {kbd ? (
            <span class="inline-flex items-center gap-5">
              {children}
              <Kbd keys={kbd} />
            </span>
          ) : (
            children
          )}
        </div>
      </Portal>
    )
  );
}
