import { useDocks } from '../../lib/docks';

import { DataGraph } from './data-graph';
import { Terminal } from './terminal';

export function BottomDock() {
  const { bottomDock } = useDocks();

  return (
    <>
      {bottomDock.value === 'dataGraph' && <DataGraph />}
      {bottomDock.value === 'terminal' && <Terminal />}
    </>
  );
}
