import { useDocks } from '../../lib/docks';

import { Terminal } from './terminal';
import { ChipInfo } from './chip-info';

export function BottomDock() {
  const { bottomDock } = useDocks();

  return (
    <>
      {bottomDock.value === 'terminal' && <Terminal />}
      {bottomDock.value === 'chipinfo' && <ChipInfo />}
    </>
  );
}
