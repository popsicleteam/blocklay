import { cn } from 'tailwind-variants';

import { LoadingIcon, FileTypeIcon } from './file-icons';

export const FileItem = ({ children, disabled, selected, busy, icon, file, indexed, onClick }) => (
  <li
    class={cn('px-2 group flex items-stretch gap-0.5 aria-selected:bg-gray-200 dark:aria-selected:bg-gray-700', {
      'opacity-70': disabled, // 不属于项目的文件颜色暗淡
    })}
    aria-selected={selected}
    aria-busy={busy}
    onClick={onClick}
  >
    {indexed &&
      [...Array(indexed.length + 1).keys()].map((i) => (
        <div
          class="w-2 mr-2 shrink-0 block border-r border-gray-300 dark:border-gray-600"
          key={i}
        ></div>
      ))}

    <div class="flex-1 flex items-center gap-0.5">
      {icon && <div class="size-4 block">{icon}</div>}
      {file && (
        <>
          <div class="size-4 block group-aria-busy:hidden">
            <FileTypeIcon file={file} />
          </div>
          <div class="size-4 hidden group-aria-busy:block">
            <LoadingIcon />
          </div>
        </>
      )}
      <div class="p-0.5 block text-nowrap">{file ? file.name : children}</div>
    </div>
  </li>
);
