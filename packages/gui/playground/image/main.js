import Two from 'two.js';
import { Grid } from '../grid';
import { Image } from '../../src/widgets/display/image';

let two, grid, imageSprite;

const getEl = (id) => document.getElementById(id);

function init() {
  const container = getEl('two-container');
  const width = window.innerWidth;
  const height = window.innerHeight;

  two = new Two({ type: Two.Types.canvas, width, height, autostart: true });
  container.appendChild(two.renderer.domElement);

  grid = new Grid(two, 50);
  two.add(grid);

  imageSprite = new Image(two.renderer.domElement, width / 2, height / 2, {
    src: null,
    columns: 2,
    rows: 2,
    frameRate: 2,
    setupInteractive: false,
  });
  two.add(imageSprite);

  // 监听点击事件（控制台输出）
  imageSprite.on('click', (detail) => {
    console.log('[Image] 图像被点击', detail);
  });

  // 监听鼠标进入/离开
  imageSprite.on('pointerenter', () => console.log('[Image] 鼠标进入'));
  imageSprite.on('pointerleave', () => console.log('[Image] 鼠标离开'));

  window.addEventListener('resize', () => {
    two.width = window.innerWidth;
    two.height = window.innerHeight;
    two.renderer.setSize(window.innerWidth, window.innerHeight);
    grid.resize(window.innerWidth, window.innerHeight);
    imageSprite.position.set(window.innerWidth / 2, window.innerHeight / 2);
  });
}

function bindControls() {
  if (!imageSprite) return;

  const srcInput = getEl('imageSrcInput');
  const colsInput = getEl('columnsSlider');
  const rowsInput = getEl('rowsSlider');
  const fpsInput = getEl('frameRateSlider');
  const playBtn = getEl('playSpriteBtn');
  const pauseBtn = getEl('pauseSpriteBtn');
  const stopBtn = getEl('stopSpriteBtn');
  const frameInput = getEl('currentFrameInput');
  const sizeDisplay = getEl('imageSizeDisplay');

  const update = () => {
    if (!imageSprite) return;

    // 更新当前帧索引
    const currentIdx = imageSprite.index ?? 0;
    if (frameInput && document.activeElement !== frameInput) {
      frameInput.value = currentIdx;
    }

    // 更新单帧尺寸显示
    if (sizeDisplay) {
      const w = imageSprite.width;
      const h = imageSprite.height;
      sizeDisplay.value = w > 0 && h > 0 ? `${w} x ${h}` : '加载中...';
    }
    requestAnimationFrame(update);
  };
  requestAnimationFrame(update);

  const applyUIConfig = () => {
    if (!imageSprite) return;
    imageSprite.columns = parseInt(colsInput.value, 10);
    imageSprite.rows = parseInt(rowsInput.value, 10);
    imageSprite.frameRate = parseFloat(fpsInput.value);
    const newSrc = srcInput.value.trim();
    if (newSrc !== imageSprite.src) imageSprite.src = newSrc || null;
  };

  colsInput.addEventListener('input', applyUIConfig);
  rowsInput.addEventListener('input', applyUIConfig);
  fpsInput.addEventListener('input', applyUIConfig);
  srcInput.addEventListener('change', applyUIConfig);

  playBtn.addEventListener('click', () => imageSprite?.play());
  pauseBtn.addEventListener('click', () => imageSprite?.pause());
  stopBtn.addEventListener('click', () => imageSprite?.stop());

  applyUIConfig();
}

function initPanelToggle() {
  const panel = getEl('controlPanel');
  const header = panel?.querySelector('.panel-header');
  header.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  init();
  initPanelToggle();
  bindControls();
});
