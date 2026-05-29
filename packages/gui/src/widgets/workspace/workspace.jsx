import { useDocks } from '../../lib/docks';
import { StatusProvider } from '../../lib/status';
import { BoardProvider } from '../../lib/board';
import { FileProvider } from '../../lib/file';
import { LeftDock } from '../left-dock/left-dock';
import { RightDock } from '../right-dock/right-dock';
import { BottomDock } from '../bottom-dock/bottom-dock';

import { EditorDock } from './editor-dock';

export function Workspace() {
  const { leftDock, rightDock, bottomDock } = useDocks();

  return (
    <StatusProvider>
      <BoardProvider>
        <FileProvider>
          <div class="flex-1 flex">
            {leftDock.value && <LeftDock />}

            <div class="flex-1 flex flex-col">
              <EditorDock />

              {bottomDock.value && <BottomDock />}
            </div>

            {rightDock.value && <RightDock />}
          </div>
        </FileProvider>
      </BoardProvider>
    </StatusProvider>
  );
}
