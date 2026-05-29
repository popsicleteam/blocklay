import { FileExplorer } from '../file-explorer/file-explorer';

export function FileExplorerPanel() {
  return (
    <div class="flex-1 relative">
      <div class="absolute w-full h-full overflow-auto">
        <FileExplorer />
      </div>
    </div>
  );
}
