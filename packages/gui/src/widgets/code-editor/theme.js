import { EditorView } from '@codemirror/view';
import { Compartment } from '@codemirror/state';

export { lightTheme } from './light-theme';
export { darkTheme } from './dark-theme';

// 主题切换
export const themeCompartment = new Compartment();

const baseTheme = EditorView.theme({
  '&': {
    height: '100%',
  },
  '&.has-selection .cm-activeLine': {
    backgroundColor: 'transparent',
  },
  '&.has-selection .cm-activeLineGutter': {
    backgroundColor: 'transparent',
  },
  '.cm-content': {
    padding: '0',
    lineHeight: '1.75',
  },
  '.cm-scroller': {
    overscrollBehavior: 'none',
  },
  '.cm-gutters': {
    border: 'none',
    background: 'none',
  },
  '.cm-gutterElement': {
    padding: '0 0.5rem',
    lineHeight: '1.75',
  },
  '.cm-lineNumbers': {
    minWidth: '4rem',
  },
});

// 监听选区变化，根据选区是否为空来添加/移除 has-selection 类
const selectionClassExtension = EditorView.updateListener.of((update) => {
  if (update.selectionSet) {
    const hasNonEmptySelection = update.state.selection.ranges.some((range) => !range.empty);
    const editorRoot = update.view.dom;
    if (hasNonEmptySelection) {
      editorRoot.classList.add('has-selection');
    } else {
      editorRoot.classList.remove('has-selection');
    }
  }
});

export const staticTheme = [baseTheme, selectionClassExtension];
