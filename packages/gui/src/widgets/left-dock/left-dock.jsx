import { useDocks } from '../../lib/docks';

import { ToolBox } from './tool-box';
import { Extensions } from './extensions';
import { Agent } from './agent';

export function LeftDock() {
  const { leftDock } = useDocks();

  return (
    <>
      {leftDock.value === 'toolbox' && <ToolBox />}
      {leftDock.value === 'extensions' && <Extensions />}
      {leftDock.value === 'agent' && <Agent />}
    </>
  );
}
