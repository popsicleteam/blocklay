import { useEffect, useRef } from 'preact/hooks';

import { start } from '@blocklay/blocks';
import { bg } from '../../theme';

export function BlocksEditor() {
  const blocksRef = useRef(null);

  useEffect(() => {
    if (blocksRef.current) start(blocksRef.current);
  }, []);

  return (
    <div
      class={bg({
        grain: 'grid',
        class: 'z-0 grow',
      })}
      ref={blocksRef}
    ></div>
  );
}
