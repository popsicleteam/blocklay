import { EditorState } from '@codemirror/state';
import * as view from '@codemirror/view';
import * as commands from '@codemirror/commands';
import * as search from '@codemirror/search';
import * as language from '@codemirror/language';
import * as autocomplete from '@codemirror/autocomplete';

const openIcon = `<path d="M6 9l6 6l6 -6" />`;
const closedIcon = `<path d="M9 6l6 6l-6 6" />`;

export const baseConfig = [
  EditorState.allowMultipleSelections.of(true),
  view.lineNumbers(),
  view.highlightActiveLineGutter(),
  view.highlightSpecialChars(),
  view.drawSelection(),
  view.dropCursor(),
  view.rectangularSelection(),
  view.crosshairCursor(),
  view.highlightActiveLine(),
  search.highlightSelectionMatches(),
  language.foldGutter({
    markerDOM: createFoldButton,
  }),
  language.indentOnInput(),
  language.bracketMatching(),
  autocomplete.closeBrackets(),
  autocomplete.autocompletion(),
  view.keymap.of([
    ...autocomplete.closeBracketsKeymap,
    ...commands.defaultKeymap,
    ...search.searchKeymap,
    ...commands.historyKeymap,
    ...language.foldKeymap,
    ...autocomplete.completionKeymap,
    // ...lint.lintKeymap,
  ]),
];

// 创建折叠按钮
function createFoldButton(open) {
  const icon = document.createElement('div');
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${open ? openIcon : closedIcon}</svg>`;
  icon.classList.add('size-6');
  icon.classList.add('p-1');
  icon.classList.add('rounded-sm');
  icon.classList.add('cursor-pointer');
  icon.classList.add('aria-checked:text-blue-500!');
  icon.classList.add('aria-checked:dark:aria-checked:text-blue-400!');
  icon.classList.add('aria-checked:visible!');
  icon.setAttribute('aria-checked', !open);

  const button = document.createElement('button');
  button.classList.add('h-full');
  button.classList.add('flex');
  button.classList.add('items-center');
  button.appendChild(icon);
  return button;
}
