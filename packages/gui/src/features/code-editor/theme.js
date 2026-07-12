import { EditorView } from '@codemirror/view';
import { Compartment } from '@codemirror/state';

export { lightTheme } from './theme-light';
export { darkTheme } from './theme-dark';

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
  },
  '.cm-cursor, .cm-dropCursor': {
    borderLeftWidth: '2px',
  },
  '.cm-scroller': {
    overscrollBehavior: 'none',
  },
  '.cm-gutters': {
    border: 'none',
  },
  '.cm-gutterElement': {
    padding: '0 0.5rem',
    overflow: 'hidden',
  },
  '.cm-foldGutter .cm-gutterElement div': {
    visibility: 'hidden',
  },
  '.cm-foldGutter:hover .cm-gutterElement div': {
    visibility: 'visible',
  },
  '.cm-activeLineGutter.cm-gutterElement div': {
    visibility: 'visible',
  },
  '.cm-lineNumbers': {
    minWidth: '4rem',
  },
  '.cm-foldPlaceholder': {
    border: 'none',
  },
  '.cm-tooltip': {
    borderRadius: '6px',
    overflow: 'clip',
  },
  '.cm-tooltip-autocomplete  > ul > li': {
    lineHeight: '1.5 !important',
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
