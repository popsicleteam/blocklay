import { cn } from 'tailwind-variants';

import { ToolTip } from '../../widgets/tool-tip/tool-tip';

export const ProgressBar = ({ class: className, barTip, progressTip, value }) => (
  <div class={cn('flex flex-stretch w-full bg-gray-200/40 dark:bg-gray-700/40 rounded-full overflow-clip', className)}>
    <div
      class="h-full rounded-full bg-blue-500 dark:bg-blue-400 transition-[width] duration-300 ease-out"
      style={{ width: `${value}%` }}
    >
      {progressTip && <ToolTip placement="top-left">{progressTip}</ToolTip>}
    </div>

    <div class="flex-1 bg-transparent!">{barTip && <ToolTip placement="top-right">{barTip}</ToolTip>}</div>
  </div>
);
