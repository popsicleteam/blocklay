import * as view from '@codemirror/view';
import * as state from '@codemirror/state';
import * as commands from '@codemirror/commands';
import * as search from '@codemirror/search';
import * as language from '@codemirror/language';
import * as autocomplete from '@codemirror/autocomplete';

export const baseConfig = [
  state.EditorState.allowMultipleSelections.of(true),
  view.lineNumbers(),
  view.highlightActiveLineGutter(),
  view.highlightSpecialChars(),
  view.drawSelection(),
  view.dropCursor(),
  view.rectangularSelection(),
  view.crosshairCursor(),
  view.highlightActiveLine(),
  commands.history(),
  search.highlightSelectionMatches(),
  language.foldGutter(),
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
