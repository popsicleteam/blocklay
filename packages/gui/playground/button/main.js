import Two from 'two.js';
import { Grid } from '../grid';
import { Button } from '../../src/widgets/button';

let two, grid, button;

const getEl = (id) => document.getElementById(id);

function init() {
  const container = getEl('two-container');
  const width = window.innerWidth;
  const height = window.innerHeight;

  two = new Two({ type: Two.Types.canvas, width, height, autostart: true });
  container.appendChild(two.renderer.domElement);

  grid = new Grid(two, 50);
  two.add(grid);

  button = new Button(two.renderer.domElement, width / 2, height / 2, {
    fillColor: getEl('fillColorPicker').value,
    strokeColor: getEl('strokeColorPicker').value,
    strokeWidth: parseFloat(getEl('strokeWidthSlider').value),
    text: getEl('buttonTextInput').value || 'Button',
    textColor: getEl('textColorPicker').value,
    fontSize: parseInt(getEl('fontSizeSlider').value, 10),
    fontFamily: getEl('fontFamilySelect').value,
    fontWeight: getEl('fontWeightSelect').value,
    width: parseInt(getEl('widthSlider').value, 10),
    height: parseInt(getEl('heightSlider').value, 10),
    radius: parseInt(getEl('radiusSlider').value, 10),
    hover: {
      fillColor: getEl('hoverFillColorPicker').value,
      strokeColor: getEl('hoverStrokeColorPicker').value,
    },
    active: {
      fillColor: getEl('pressedFillColorPicker').value,
      strokeColor: getEl('pressedStrokeColorPicker').value,
      textColor: getEl('pressedTextColorPicker').value,
    },
    glowColor: getEl('glowColorPicker').value,
    glowMaxExtra: parseFloat(getEl('glowMaxExtra').value),
    glowStepExpand: parseFloat(getEl('glowStepExpand').value),
    glowStartOpacity: parseFloat(getEl('glowStartOpacity').value),
    glowFadeStep: parseFloat(getEl('glowFadeStep').value),
  });
  two.add(button);

  // 外部监听事件
  button.on('click', (detail) => console.log('[外部监听] 按钮被单击', detail));
  button.on('pointerdown', (detail) => console.log('[外部监听] 按钮按下', detail));
  button.on('pointerup', (detail) => console.log('[外部监听] 按钮抬起', detail));

  window.addEventListener('resize', () => {
    two.width = window.innerWidth;
    two.height = window.innerHeight;
    two.renderer.setSize(window.innerWidth, window.innerHeight);
    grid.resize(window.innerWidth, window.innerHeight);
    button.position.set(window.innerWidth / 2, window.innerHeight / 2);
  });
}

function initPanelToggle() {
  const panel = getEl('controlPanel');
  const header = panel?.querySelector('.panel-header');
  header?.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('collapsed');
  });
}

function bindControls() {
  const applyUIConfig = () => {
    if (!button) return;

    // 基础样式
    button.style.fillColor = getEl('fillColorPicker').value;
    button.style.strokeColor = getEl('strokeColorPicker').value;
    button.style.strokeWidth = parseFloat(getEl('strokeWidthSlider').value);
    button.style.text = getEl('buttonTextInput').value || 'Button';
    button.style.textColor = getEl('textColorPicker').value;
    button.style.fontSize = parseInt(getEl('fontSizeSlider').value, 10);
    button.style.fontFamily = getEl('fontFamilySelect').value;
    button.style.fontWeight = getEl('fontWeightSelect').value;
    button.style.width = parseInt(getEl('widthSlider').value, 10);
    button.style.height = parseInt(getEl('heightSlider').value, 10);
    button.style.radius = parseInt(getEl('radiusSlider').value, 10);

    // 交互样式（嵌套对象）
    button.style.hover.fillColor = getEl('hoverFillColorPicker').value;
    button.style.hover.strokeColor = getEl('hoverStrokeColorPicker').value;
    button.style.active.fillColor = getEl('pressedFillColorPicker').value;
    button.style.active.strokeColor = getEl('pressedStrokeColorPicker').value;
    button.style.active.textColor = getEl('pressedTextColorPicker').value;
    button.style.glowColor = getEl('glowColorPicker').value;
    button.style.glowMaxExtra = parseFloat(getEl('glowMaxExtra').value);
    button.style.glowStepExpand = parseFloat(getEl('glowStepExpand').value);
    button.style.glowStartOpacity = parseFloat(getEl('glowStartOpacity').value);
    button.style.glowFadeStep = parseFloat(getEl('glowFadeStep').value);
  };

  const inputs = [
    'fillColorPicker',
    'strokeColorPicker',
    'strokeWidthSlider',
    'buttonTextInput',
    'textColorPicker',
    'fontSizeSlider',
    'fontFamilySelect',
    'fontWeightSelect',
    'widthSlider',
    'heightSlider',
    'radiusSlider',
    'hoverFillColorPicker',
    'hoverStrokeColorPicker',
    'pressedFillColorPicker',
    'pressedStrokeColorPicker',
    'pressedTextColorPicker',
    'glowColorPicker',
    'glowMaxExtra',
    'glowStepExpand',
    'glowStartOpacity',
    'glowFadeStep',
  ];
  inputs.forEach((id) => getEl(id)?.addEventListener('input', applyUIConfig));
  applyUIConfig();
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  initPanelToggle();
  bindControls();
});
