import { useDocks } from '../../lib/docks';
import { StatusProvider } from '../../lib/status';
import { BoardProvider } from '../../lib/board';
import { LeftDock } from '../left-dock/left-dock';
import { RightDock } from '../right-dock/right-dock';
import { BottomDock } from '../bottom-dock/bottom-dock';
import { BlocksEditor } from '../blocks-editor/blocks-editor';

export function Workspace() {
  const { leftDock, rightDock, bottomDock } = useDocks();

  return (
    <StatusProvider>
      <BoardProvider>
        <div class="flex flex-1">
          {leftDock.value && <LeftDock />}

          <div class="flex flex-col flex-1">
            <BlocksEditor />

            {bottomDock.value && <BottomDock />}
          </div>

          {rightDock.value && <RightDock />}
        </div>
      </BoardProvider>
    </StatusProvider>
  );
}
