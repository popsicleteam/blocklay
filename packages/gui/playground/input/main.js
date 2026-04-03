import Two from 'two.js';
import { Grid } from '../grid';
import { Input } from '../../src/widgets/data-entry/input';

let two, grid, input;

const getEl = (id) => document.getElementById(id);

function init() {
  const container = getEl('two-container');
  const width = window.innerWidth;
  const height = window.innerHeight;

  two = new Two({ type: Two.Types.canvas, width, height, autostart: true });
  container.appendChild(two.renderer.domElement);

  grid = new Grid(two, 50);
  two.add(grid);

  input = new Input(two.renderer.domElement, window.innerWidth / 2, window.innerHeight / 2, {
    fillColor: getEl('inputFillColor').value,
    strokeColor: getEl('inputStrokeColor').value,
    strokeWidth: parseFloat(getEl('inputStrokeWidth').value),
    textColor: getEl('inputTextColor').value,
    fontSize: parseInt(getEl('inputFontSize').value, 10),
    fontFamily: getEl('inputFontFamily').value,
    textAlign: getEl('textAlign').value,
    width: parseInt(getEl('inputWidth').value, 10),
    height: parseInt(getEl('inputHeight').value, 10),
    radius: parseInt(getEl('inputRadius').value, 10),
    padding: parseInt(getEl('padding').value, 10),
    placeholder: getEl('inputPlaceholder').value,
    placeholderColor: getEl('inputPlaceholderColor').value,
    focusGlowColor: getEl('inputFocusGlowColor').value,
    autoSelectAll: getEl('autoSelectAll').checked,
    glowExtraSize: parseInt(getEl('glowExtraSize').value, 10),
  });
  two.add(input);

  // 外部事件监听
  input.on('focus', (e) => console.log('[外部事件] 输入框聚焦', e));
  input.on('blur', (e) => console.log('[外部事件] 输入框失焦', e));
  input.on('input', (e) => console.log(`[外部事件] 输入内容变化: "${e.value}", 是否输入法: ${e.isComposing}`));
  input.on('change', (e) => console.log('[外部事件] 内容已提交', e.value));
  input.on('enter', (e) => console.log('[外部事件] 按下回车键', e.value));
  input.on('escape', (e) => console.log('[外部事件] 按下 ESC 键', e.value));

  window.addEventListener('resize', () => {
    two.width = window.innerWidth;
    two.height = window.innerHeight;
    two.renderer.setSize(window.innerWidth, window.innerHeight);
    grid.resize(window.innerWidth, window.innerHeight);
    input.position.set(window.innerWidth / 2, window.innerHeight / 2);
  });
}

function initPanelToggle() {
  const panel = getEl('controlPanel');
  const header = panel?.querySelector('.panel-header');
  header.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
  });
}

function bindControls() {
  const applyUIConfig = () => {
    if (!input) return;
    // 基础样式
    input.style.fillColor = getEl('inputFillColor').value;
    input.style.strokeColor = getEl('inputStrokeColor').value;
    input.style.strokeWidth = parseFloat(getEl('inputStrokeWidth').value);
    input.style.textColor = getEl('inputTextColor').value;
    input.style.fontSize = parseInt(getEl('inputFontSize').value, 10);
    input.style.fontFamily = getEl('inputFontFamily').value;
    input.style.textAlign = getEl('textAlign').value;
    input.style.width = parseInt(getEl('inputWidth').value, 10);
    input.style.height = parseInt(getEl('inputHeight').value, 10);
    input.style.radius = parseInt(getEl('inputRadius').value, 10);
    input.style.padding = parseInt(getEl('padding').value, 10);
    input.style.placeholder = getEl('inputPlaceholder').value;
    input.style.placeholderColor = getEl('inputPlaceholderColor').value;
    input.style.focusGlowColor = getEl('inputFocusGlowColor').value;
    input.style.autoSelectAll = getEl('autoSelectAll').checked;
    input.style.glowExtraSize = parseInt(getEl('glowExtraSize').value, 10);
  };

  const inputs = [
    'inputFillColor',
    'inputStrokeColor',
    'inputStrokeWidth',
    'inputTextColor',
    'inputFontSize',
    'inputFontFamily',
    'textAlign',
    'inputWidth',
    'inputHeight',
    'inputRadius',
    'padding',
    'inputPlaceholder',
    'inputPlaceholderColor',
    'inputFocusGlowColor',
    'autoSelectAll',
    'glowExtraSize',
  ];
  inputs.forEach((id) => getEl(id)?.addEventListener('input', applyUIConfig));
  applyUIConfig();
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  initPanelToggle();
  bindControls();
});
