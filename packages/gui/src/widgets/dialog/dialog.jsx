import { Text } from 'preact-i18n';

import { surface, button } from '../../theme/theme';
import { Portal } from '../portal/portal';

export function Dialog({ children, footer, onClose, onFinish, onSubmit }) {
  return (
    <Portal
      modal
      placement="center"
    >
      <div
        class={surface({
          border: 'xy',
          shadow: 'lg',
          class: ['min-w-90 min-h-60 px-4 py-3', 'rounded-lg overflow-hidden flex flex-col'],
        })}
      >
        <div class="flex-1">{children}</div>

        <footer
          class={surface({
            border: 't',
            class: 'flex justify-end gap-2 items-center pt-3',
          })}
        >
          {footer ? (
            footer
          ) : (
            <>
              {onSubmit || onFinish ? (
                onClose !== false && (
                  <span
                    class={button()}
                    onClick={onClose}
                  >
                    <Text id="dialog.button.cancel">Cancel</Text>
                  </span>
                )
              ) : (
                <span
                  class={button()}
                  onClick={onClose}
                >
                  <Text id="dialog.button.close">Close</Text>
                </span>
              )}

              {onSubmit && (
                <span
                  class={button({
                    grain: 'primary',
                  })}
                  onClick={onSubmit}
                >
                  <Text id="dialog.button.save">Save</Text>
                </span>
              )}

              {onFinish && (
                <span
                  class={button({
                    grain: 'primary',
                  })}
                  onClick={onFinish}
                >
                  <Text id="dialog.button.ok">OK</Text>
                </span>
              )}
            </>
          )}
        </footer>
      </div>
    </Portal>
  );
}
