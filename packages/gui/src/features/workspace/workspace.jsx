import { useDocks } from '../../hooks/docks';

import { LeftDock } from '../left-dock/left-dock';
import { RightDock } from '../right-dock/right-dock';
import { BottomDock } from '../bottom-dock/bottom-dock';
import { EditDock } from '../edit-dock/edit-dock';

export function Workspace() {
  const { leftDock, rightDock, bottomDock } = useDocks();

  return (
    <div class="flex-1 flex">
      {leftDock.value && <LeftDock />}

      <div class="flex-1 flex flex-col">
        <EditDock />

        {bottomDock.value && <BottomDock />}
      </div>

      {rightDock.value && <RightDock />}
    </div>
  );
}
