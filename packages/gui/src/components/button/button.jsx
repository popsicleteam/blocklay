import { cn } from 'tailwind-variants';

import { button } from '../../theme/button';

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
        class: cn({ 'rounded-full': icon && rounded }, className),
      })}
      {...props}
    >
      {children}
    </span>
  );
};
