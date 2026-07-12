import { EditorView } from '@codemirror/view';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { tags } from '@lezer/highlight';

// ----- UI 颜色 (来自 Zed One Light) -----
const background = 'var(--color-white)';
const foreground = '#242529'; // editor.foreground
const currentLine = '#ebebec8f'; // editor.active_line.background (#ebebecbf)
const selection = '#5c78e24d'; // players[0].selection (半透明)
const cursor = '#5c78e2'; // players[0].cursor
const gutterBackground = 'var(--color-white)';
const gutterForeground = '#b4b4bb'; // editor.line_number
const activeLineGutterForeground = '#44454b'; // editor.active_line_number
const tooltipBackground = 'var(--color-gray-100)';
const tooltipBorder = 'var(--color-gray-200)';
const buttonBackground = 'var(--color-gray-200)';

// ----- 语法颜色 (来自 Zed One Light syntax) -----
const syntax = {
  attribute: '#5c78e2',
  boolean: '#ad6e25',
  comment: '#a2a3a7',
  commentDoc: '#7c7e86',
  constant: '#c18401',
  constructor: '#5c78e2',
  embedded: '#242529',
  emphasis: '#5c78e2',
  emphasisStrong: '#ad6e25',
  enum: '#3882b7',
  function: '#5b79e3',
  hint: '#7274a7',
  keyword: '#a449ab',
  label: '#5c78e2',
  linkText: '#5b79e3',
  linkUri: '#3882b7',
  namespace: '#242529',
  number: '#ad6e25',
  operator: '#3882b7',
  predictive: '#9b9ec6',
  preproc: '#a449ab',
  primary: '#242529',
  property: '#d3604f',
  punctuation: '#242529',
  punctuationBracket: '#4d4f52',
  punctuationDelimiter: '#4d4f52',
  punctuationListMarker: '#d3604f',
  punctuationMarkup: '#d3604f',
  punctuationSpecial: '#b92b46',
  selector: '#669f59',
  selectorPseudo: '#5c78e2',
  string: '#649f57',
  stringEscape: '#7c7e86',
  stringRegex: '#ad6e26',
  stringSpecial: '#ad6e26',
  stringSpecialSymbol: '#ad6e26',
  tag: '#5c78e2',
  textLiteral: '#649f57',
  title: '#d3604f',
  type: '#3882b7',
  variable: '#242529',
  variableSpecial: '#ad6e25',
  variant: '#5b79e3',
  diffPlus: '#50a14f',
  diffMinus: '#e45649',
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
      borderLeftWidth: '2px',
    },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
      {
        backgroundColor: selection,
      },
    '.cm-panels': {
      backgroundColor: background,
      color: syntax.primary,
    },
    '.cm-panels.cm-panels-top': {
      borderBottom: `1px solid ${tooltipBorder}`,
    },
    '.cm-panels.cm-panels-bottom': {
      borderTop: `1px solid ${tooltipBorder}`,
    },
    '.cm-searchMatch': {
      backgroundColor: '#5c79e266',
    },
    '.cm-searchMatch.cm-searchMatch-selected': {
      backgroundColor: '#d0a92366',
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
      border: 'none',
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
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
      borderRadius: '6px',
      overflow: 'clip',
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
        lineHeight: '1.5 !important',
      },
      '& > ul > li[aria-selected]': {
        backgroundColor: selection,
        color: syntax.primary,
      },
    },
  },
  { dark: false },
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

export const lightTheme = [theme, highlighting];
