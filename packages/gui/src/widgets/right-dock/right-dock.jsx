import { useDocks } from '../../lib/docks';

import { PropertySheet } from './property-sheet';
import { FileExplorer } from './file-explorer';

export function RightDock() {
  const { rightDock } = useDocks();

  return (
    <>
      {rightDock.value === 'propertySheet' && <PropertySheet />}
      {rightDock.value === 'fileExplorer' && <FileExplorer />}
    </>
  );
}
