import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';

// ----- UI 颜色 (来自 Zed One Dark) -----
const background = '#1e2939'; // editor.background
const foreground = '#acb2be'; // editor.foreground
const currentLine = '#2f343e8f'; // editor.active_line.background (#2f343ebf)
const selection = '#74ade84d'; // players[0].selection (半透明)
const cursor = '#74ade8'; // players[0].cursor
const gutterBackground = '#1e2939'; // editor.gutter.background
const gutterForeground = '#4e5a5f'; // editor.line_number
const activeLineGutterForeground = '#d0d4da'; // editor.active_line_number
const tooltipBackground = 'var(--color-gray-900)';
const tooltipBorder = 'var(--color-gray-700)';
const buttonBackground = 'var(--color-gray-700)';

// ----- 语法颜色 (来自 Zed One Dark syntax) -----
const syntax = {
  attribute: '#74ade8',
  boolean: '#bf956a',
  comment: '#5d636f',
  commentDoc: '#878e98',
  constant: '#dfc184',
  constructor: '#73ade9',
  embedded: '#dce0e5',
  emphasis: '#74ade8',
  emphasisStrong: '#bf956a',
  enum: '#6eb4bf',
  function: '#73ade9',
  hint: '#788ca6',
  keyword: '#b477cf',
  label: '#74ade8',
  linkText: '#73ade9',
  linkUri: '#6eb4bf',
  namespace: '#dce0e5',
  number: '#bf956a',
  operator: '#6eb4bf',
  predictive: '#5a6a87',
  preproc: '#b477cf',
  primary: '#acb2be',
  property: '#d07277',
  punctuation: '#acb2be',
  punctuationBracket: '#b2b9c6',
  punctuationDelimiter: '#b2b9c6',
  punctuationListMarker: '#d07277',
  punctuationMarkup: '#d07277',
  punctuationSpecial: '#b1574b',
  selector: '#dfc184',
  selectorPseudo: '#74ade8',
  string: '#a1c181',
  stringEscape: '#878e98',
  stringRegex: '#bf956a',
  stringSpecial: '#bf956a',
  stringSpecialSymbol: '#bf956a',
  tag: '#74ade8',
  textLiteral: '#a1c181',
  title: '#d07277',
  type: '#6eb4bf',
  variable: '#acb2be',
  variableSpecial: '#bf956a',
  variant: '#73ade9',
  diffPlus: '#98c379',
  diffMinus: '#e06c75',
};

const theme = EditorView.theme(
  {
    '&': {
      color: foreground,
      backgroundColor: background,
    },
    '.cm-content': {
      caretColor: cursor,
    },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: cursor,
    },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
      {
        backgroundColor: selection,
      },
    '.cm-panels': {
      backgroundColor: background,
      color: foreground,
    },
    '.cm-panels.cm-panels-top': {
      borderBottom: `2px solid ${tooltipBorder}`,
    },
    '.cm-panels.cm-panels-bottom': {
      borderTop: `2px solid ${tooltipBorder}`,
    },
    '.cm-searchMatch': {
      backgroundColor: '#74ade866',
    },
    '.cm-searchMatch.cm-searchMatch-selected': {
      backgroundColor: '#e8af7466',
    },
    '.cm-activeLine': {
      backgroundColor: currentLine,
    },
    '.cm-selectionMatch': {
      backgroundColor: `color-mix(in srgb, ${selection} 60%, transparent)`,
    },
    '&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket': {
      backgroundColor: `color-mix(in srgb, ${selection} 60%, transparent)`,
    },
    '.cm-gutters': {
      backgroundColor: gutterBackground,
      color: gutterForeground,
    },
    '.cm-activeLineGutter': {
      backgroundColor: currentLine,
      color: activeLineGutterForeground,
    },
    '.cm-foldPlaceholder': {
      backgroundColor: 'transparent',
      color: syntax.comment,
    },
    '.cm-foldGutter .cm-gutterElement:hover div': {
      backgroundColor: buttonBackground,
    },
    '.cm-foldGutter:hover .cm-gutterElement div': {
      color: activeLineGutterForeground,
    },
    '.cm-tooltip': {
      border: `1px solid ${tooltipBorder}`,
      backgroundColor: tooltipBackground,
      boxShadow: '0 2px 5px rgba(255,255,255,0.05)',
    },
    '.cm-tooltip .cm-tooltip-arrow:before': {
      borderTopColor: 'transparent',
      borderBottomColor: 'transparent',
    },
    '.cm-tooltip .cm-tooltip-arrow:after': {
      borderTopColor: tooltipBackground,
      borderBottomColor: tooltipBackground,
    },
    '.cm-tooltip-autocomplete': {
      '& > ul > li': {
        color: foreground,
      },
      '& > ul > li[aria-selected]': {
        backgroundColor: selection,
        color: foreground,
      },
    },
  },
  { dark: true },
);

const highlighting = syntaxHighlighting(
  HighlightStyle.define([
    { tag: tags.keyword, color: syntax.keyword },
    { tag: [tags.name, tags.deleted, tags.character, tags.propertyName, tags.macroName], color: syntax.property },
    { tag: [tags.function(tags.variableName), tags.labelName], color: syntax.function },
    { tag: [tags.color, tags.constant(tags.name), tags.standard(tags.name)], color: syntax.constant },
    { tag: [tags.definition(tags.name), tags.separator], color: syntax.primary },
    {
      tag: [
        tags.typeName,
        tags.className,
        tags.number,
        tags.changed,
        tags.annotation,
        tags.modifier,
        tags.self,
        tags.namespace,
      ],
      color: syntax.type,
    },
    {
      tag: [
        tags.operator,
        tags.operatorKeyword,
        tags.url,
        tags.escape,
        tags.regexp,
        tags.link,
        tags.special(tags.string),
      ],
      color: syntax.operator,
    },
    { tag: [tags.meta, tags.comment], color: syntax.comment },
    { tag: tags.strong, fontWeight: 'bold' },
    { tag: tags.emphasis, fontStyle: 'italic' },
    { tag: tags.strikethrough, textDecoration: 'line-through' },
    { tag: tags.link, color: syntax.linkUri, textDecoration: 'underline' },
    { tag: tags.heading, fontWeight: 'bold', color: syntax.title },
    { tag: [tags.atom, tags.bool, tags.special(tags.variableName)], color: syntax.boolean },
    { tag: [tags.processingInstruction, tags.string, tags.inserted], color: syntax.string },
    { tag: tags.invalid, color: '#ffffff' },
  ]),
);

export const darkTheme = [theme, highlighting];
