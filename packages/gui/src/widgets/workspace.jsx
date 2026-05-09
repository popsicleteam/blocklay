import { useDocks } from '../lib/docks';

import { LeftDock } from './left-dock';
import { RightDock } from './right-dock';
import { BottomDock } from './bottom-dock';
import { BlocksEditor } from './blocks-editor/';

export function Workspace() {
  const { leftDock, rightDock, bottomDock } = useDocks();

  return (
    <div class="flex grow">
      {leftDock.value && <LeftDock />}

      <div class="flex flex-col grow">
        <div class="flex grow">
          <BlocksEditor />

          {rightDock.value && <RightDock />}
        </div>

        {bottomDock.value && <BottomDock />}
      </div>
    </div>
  );
}
