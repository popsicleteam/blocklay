import { useRef, useCallback, useEffect } from 'preact/hooks';
import { useSignal } from '@preact/signals';

import { bg } from '../../theme/theme';

import { Button } from '../button/button';

export const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>
);

export function Input({
  class: className,
  value: initialValue = '',
  type,
  disabled,
  placeholder,
  icon,
  firstFocus,
  onBlur,
  onFocus,
  onChange,
  onInput,
  onEscape,
}) {
  const inputRef = useRef(null);

  const focused = useSignal(firstFocus ?? false);

  const forceFocus = useSignal(false);

  const buffer = useSignal(initialValue);

  const blur = useCallback(
    (e) => {
      if (forceFocus.value) return;
      focused.value = false;
      buffer.value = e.target.value;
      onChange?.(new CustomEvent('change', { detail: { value: buffer.value } }));
      onBlur?.(e);
    },
    [onBlur],
  );

  const focus = useCallback(
    (e) => {
      focused.value = true;
      onFocus?.(e);
    },
    [onFocus],
  );

  const forceFocusEnable = useCallback(() => (forceFocus.value = true), []);

  const forceFocusDisable = useCallback(() => (forceFocus.value = false), []);

  const update = useCallback((e) => {
    if (e.code === 'Escape') {
      inputRef.current?.blur();
      onEscape?.(e);
      return;
    }

    if (e.code === 'Enter') {
      onChange?.(new CustomEvent('change', { detail: { value: buffer.value } }));
      return;
    }

    if (e.type === 'input' && buffer.value !== e.target.value) {
      buffer.value = e.target.value;
      onInput?.(e);
    }
  }, []);

  const clear = useCallback(() => {
    buffer.value = '';
    inputRef.current?.focus();
    onChange?.(new CustomEvent('change', { detail: { value: buffer.value } }));
  }, []);

  useEffect(() => {
    if (firstFocus) {
      inputRef.current?.focus();
    }
  }, []);

  return (
    <span
      class={bg({
        class: [
          'group',
          'h-7 px-1 inline-flex items-center flex-nowrap rounded-sm',
          'border border-gray-300 dark:border-gray-600',
          'aria-selected:outline outline-violet-600 dark:outline-violet-500',
          disabled ? 'opacity-50 pointer-events-none' : '',
          className,
        ],
      })}
      aria-selected={focused.value}
    >
      {icon && (
        <spcn
          class="size-4"
          onPointerEnter={forceFocusEnable}
          onPointerLeave={forceFocusDisable}
          onClick={useCallback(() => inputRef.current?.focus(), [])}
        >
          icon
        </spcn>
      )}

      <input
        ref={inputRef}
        class="w-0 px-1 flex-1 outline-0 text-ellipsis placeholder-gray-300 dark:placeholder-gray-600"
        type={type}
        disabled={disabled}
        placeholder={placeholder}
        value={buffer.value}
        onBlur={blur}
        onFocus={focus}
        onKeyUp={update}
        onInput={update}
        onKeyPress={update}
      />

      <Button
        ghost
        small
        rounded
        icon
        class="size-4 p-0.5 text-violet-600 dark:text-violet-500 hidden group-aria-selected:inline-block hover:inline-block"
        onPointerEnter={forceFocusEnable}
        onPointerLeave={forceFocusDisable}
        onClick={clear}
      >
        <CloseIcon />
      </Button>
    </span>
  );
}
