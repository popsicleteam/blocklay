import Two from 'two.js';
import { Grid } from '../grid';
import { Label } from '../../src/widgets/label';

let two, grid, label;

const getEl = (id) => document.getElementById(id);

function init() {
  const container = getEl('two-container');
  const width = window.innerWidth;
  const height = window.innerHeight;

  two = new Two({ type: Two.Types.canvas, width, height, autostart: true });
  container.appendChild(two.renderer.domElement);

  grid = new Grid(two, 50);
  two.add(grid);

  const isBg = getEl('displayBackground').checked;

  label = new Label(window.innerWidth / 2, window.innerHeight / 2, {
    fillColor: isBg ? undefined : getEl('fillColor').value,
    strokeColor: isBg ? undefined : getEl('strokeColor').value,
    strokeWidth: isBg ? undefined : parseFloat(getEl('strokeWidth').value),
    textColor: getEl('textColor').value,
    fontSize: parseInt(getEl('fontSize').value, 10),
    fontFamily: getEl('fontFamily').value,
    textAlign: getEl('textAlign').value,
    width: parseInt(getEl('width').value, 10),
    height: parseInt(getEl('height').value, 10),
    radius: isBg ? 0 : parseInt(getEl('radius').value, 10),
    padding: parseInt(getEl('padding').value, 10),
  });
  label.content = getEl('content').value;
  two.add(label);

  window.addEventListener('resize', () => {
    two.width = window.innerWidth;
    two.height = window.innerHeight;
    two.renderer.setSize(window.innerWidth, window.innerHeight);
    grid.resize(window.innerWidth, window.innerHeight);
    label.position.set(window.innerWidth / 2, window.innerHeight / 2);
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
    if (!label) return;
    label.content = getEl('content').value;
    // 基础样式
    if (getEl('displayBackground').checked) {
      label.style.fillColor = getEl('fillColor').value;
      label.style.strokeColor = getEl('strokeColor').value;
      label.style.strokeWidth = parseFloat(getEl('strokeWidth').value);
      label.style.radius = parseInt(getEl('radius').value, 10);
    } else {
      label.style.fillColor = undefined;
      label.style.strokeColor = undefined;
      label.style.strokeWidth = undefined;
      label.style.radius = undefined;
    }
    label.style.textColor = getEl('textColor').value;
    label.style.fontSize = parseInt(getEl('fontSize').value, 10);
    label.style.fontFamily = getEl('fontFamily').value;
    label.style.textAlign = getEl('textAlign').value;
    label.style.width = parseInt(getEl('width').value, 10);
    label.style.height = parseInt(getEl('height').value, 10);
    label.style.padding = parseInt(getEl('padding').value, 10);
  };

  const inputs = [
    'content',
    'displayBackground',
    'fillColor',
    'strokeColor',
    'strokeWidth',
    'textColor',
    'fontSize',
    'fontFamily',
    'textAlign',
    'width',
    'height',
    'radius',
    'padding',
  ];
  inputs.forEach((id) => getEl(id)?.addEventListener('input', applyUIConfig));
  applyUIConfig();
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  initPanelToggle();
  bindControls();
});
