import { cn } from 'tailwind-variants';

import { Button } from './button';

const CaretDownIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M18 9c.852 0 1.297 .986 .783 1.623l-.076 .084l-6 6a1 1 0 0 1 -1.32 .083l-.094 -.083l-6 -6l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057v-.118l.005 -.058l.009 -.06l.01 -.052l.032 -.108l.027 -.067l.07 -.132l.065 -.09l.073 -.081l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01l.057 -.004l12.059 -.002z" />
  </svg>
);

export const DropdownButton = ({
  class: className,
  children,
  compact,
  menu,
  visibleMenu,
  onMenu,
  onClick,
  onPointerDown,
  onMenuPointerDown,
  ...props
}) => {
  return (
    <span class={cn('inline-flex items-center', className)}>
      <Button
        class={compact && 'rounded-r-none border-r-0 active:translate-x-[0.5%]'}
        onClick={onClick}
        onPointerDown={onPointerDown}
        {...props}
      >
        {children}
        {!compact && (
          <>
            <span class="size-3.5 ml-1.5">
              <CaretDownIcon />
            </span>
            {visibleMenu && menu}
          </>
        )}
      </Button>

      {compact && (
        <Button
          icon
          class="w-5 p-0.5 rounded-l-none active:translate-x-[-0.5%]"
          onClick={onMenu}
          onPointerDown={onMenuPointerDown}
          {...props}
        >
          <CaretDownIcon />

          {visibleMenu && menu}
        </Button>
      )}
    </span>
  );
};
