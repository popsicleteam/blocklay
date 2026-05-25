import { useDocks } from '../../lib/docks';
import { StatusProvider } from '../../lib/status';
import { BoardProvider } from '../../lib/board';
import { LeftDock } from '../left-dock/left-dock';
import { RightDock } from '../right-dock/right-dock';
import { BottomDock } from '../bottom-dock/bottom-dock';
import { BlocksEditor } from '../blocks-editor/blocks-editor';
import { CodeEditor } from '../code-editor/code-editor';

export function Workspace() {
  const { leftDock, rightDock, bottomDock } = useDocks();

  return (
    <StatusProvider>
      <BoardProvider>
        <div class="flex-1 flex">
          {leftDock.value && <LeftDock />}

          <div class="flex-1 flex flex-col">
            <BlocksEditor hidden />

            <CodeEditor />

            {bottomDock.value && <BottomDock />}
          </div>

          {rightDock.value && <RightDock />}
        </div>
      </BoardProvider>
    </StatusProvider>
  );
}
