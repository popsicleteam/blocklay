import { useFile } from '../../hooks/file';
import { BlocksEditor } from '../blocks-editor/blocks-editor';
import { CodeEditor } from '../code-editor/code-editor';

export function EditDock() {
  const { info } = useFile();
  return (
    <>
      {/* <BlocksEditor hidden={!!info.value} />
      <CodeEditor hidden={!info.value} />*/}
      <CodeEditor />
    </>
  );
}
