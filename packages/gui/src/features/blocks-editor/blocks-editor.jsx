import { useEffect, useRef } from 'preact/hooks';

import { start } from '@blocklay/blocks';

import { bg } from '../../theme/bg';

export function BlocksEditor({ hidden }) {
  const blocksRef = useRef(null);

  useEffect(() => {
    if (blocksRef.current) start(blocksRef.current);
  }, []);

  return (
    <div
      class={bg({
        grain: 'grid',
        class: 'z-0 flex-1 flex flex-col aria-hidden:hidden',
      })}
      aria-hidden={hidden}
      ref={blocksRef}
    ></div>
  );
}
