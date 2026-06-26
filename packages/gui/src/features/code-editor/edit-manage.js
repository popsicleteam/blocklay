import { EditorView } from '@codemirror/view';
import { Compartment } from '@codemirror/state';
import { json } from '@codemirror/lang-json';
import { python } from '@codemirror/lang-python';

const languageJSON = json();

const languagePython = python();

export const historyCompartment = new Compartment();

export const languageCompartment = new Compartment();

// 获取程序语言
export const codeLanguage = (name) =>
  !name ? [] : name.endsWith('.json') ? languageJSON : name.endsWith('.py') ? languagePython : [];

// CodeMirror 内容改变事件监听
let timer; // 防抖
export const changeListener = (callback) =>
  EditorView.updateListener.of((update) => {
    if (!update.docChanged) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(update.state.doc.toString());
    }, 100);
  });
