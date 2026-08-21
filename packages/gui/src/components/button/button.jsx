import { cn } from 'tailwind-variants';

import { button } from '../../theme/theme';

export const Button = ({
  class: className,
  children,
  small,
  big,
  icon,
  rounded,
  primary,
  accent,
  success,
  warning,
  ghost,
  disabled,
  ...props
}) => {
  return (
    <span
      class={button({
        size: small ? 'sm' : big ? 'lg' : undefined,
        shape: icon ? 'icon' : rounded ? 'rounded' : undefined,
        grain: primary
          ? 'primary'
          : success
            ? 'success'
            : accent
              ? 'accent'
              : warning
                ? 'warning'
                : ghost
                  ? 'ghost'
                  : undefined,
        class: cn(
          {
            'rounded-full': icon && rounded,
            'opacity-50 pointer-events-none': disabled,
          },
          className,
        ),
      })}
      {...props}
    >
      {children}
    </span>
  );
};
