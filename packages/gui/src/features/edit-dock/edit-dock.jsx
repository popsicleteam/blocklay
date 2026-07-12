import { useStorage } from '@blocklay/storage';

import { BlocksEditor } from '../blocks-editor/blocks-editor';
import { CodeEditor } from '../code-editor/code-editor';

export function EditDock() {
  const { info } = useStorage();
  return (
    <>
      {/* <BlocksEditor hidden={!!info.value} />
      <CodeEditor hidden={!info.value} />*/}
      <CodeEditor />
    </>
  );
}
