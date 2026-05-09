import { useDocks } from '../../lib/docks';

import { PropertySheet } from './property-sheet';
import { FileExplorer } from './file-explorer';

export const defaultRightDockWidth = 340;

export function RightDock() {
  const { rightDock } = useDocks();

  return (
    <>
      {rightDock.value === 'property-sheet' && <PropertySheet />}
      {rightDock.value === 'file-explorer' && <FileExplorer />}
    </>
  );
}
