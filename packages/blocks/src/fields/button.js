// 灵感来自：https://ant-design.antgroup.com/components/button-cn
import Two from 'two.js';
import { Style } from '../lib/style';
import { Interactive } from '../lib/interactive';

const DefaultStyle = {
  width: 80,
  height: 32,
  radius: 4,
  fillColor: '#7c3aed',
  strokeColor: '#ffffff',
  strokeWidth: 0,
  text: '',
  textColor: '#ffffff',
  fontSize: 12,
  fontFamily: 'Inter, system-ui, sans-serif',
  fontWeight: 400,
  hover: {
    fillColor: '#3b82f6',
    strokeColor: '#ffffff',
  },
  active: {
    fillColor: '#5b21b6',
    strokeColor: '#ffffff',
    textColor: '#e2e8f0',
  },
  glowColor: '#7c3aed',
  glowMaxExtra: 8,
  glowStepExpand: 1,
  glowStartOpacity: 0.4,
  glowFadeStep: 0.02,
};

export class Button extends Two.Group {
  #style;
  #domElement;
  #interactive;
  #rect;
  #text;
  #glowShape;
  #glowAnimationId;

  constructor(domElement, x, y, config = {}) {
    super();
    this.#domElement = domElement;

    // 创建样式管理器
    this.#style = new Style();

    // 添加自定义样式（光晕参数）
    this.#style.addStyle('glowColor');
    this.#style.addStyle('glowMaxExtra');
    this.#style.addStyle('glowStepExpand');
    this.#style.addStyle('glowStartOpacity');
    this.#style.addStyle('glowFadeStep');

    // 应用用户配置（直接赋值）
    Object.assign(this.#style, DefaultStyle, config);

    this.position.set(x, y);
    this.#createGraphics();
    this.#setupInteractive();

    this.#interactive?.on('pointerenter', this.#updateAppearance);
    this.#interactive?.on('pointermove', this.#updateAppearance);
    this.#interactive?.on('pointerdown', this.#updateAppearance);
    this.#interactive?.on('pointerup', this.#updateAppearance);
    this.#interactive?.on('pointerleave', this.#updateAppearance);

    // 先注册事件监听
    this.#style.on('update', this.#onStyleUpdate);
  }

  #createGraphics() {
    // 使用当前样式中的值创建图形
    const w = this.style.width;
    const h = this.style.height;
    const r = this.style.radius;
    this.#rect = new Two.RoundedRectangle(0, 0, w, h, r);
    this.#rect.fill = this.style.fillColor;
    this.#rect.stroke = this.style.strokeColor;
    this.#rect.linewidth = this.style.strokeWidth;
    if (this.#rect.linewidth <= 0) this.#rect.noStroke();

    this.#text = new Two.Text(this.style.text, 0, 0);
    this.#text.fill = this.style.textColor;
    this.#text.size = this.style.fontSize;
    this.#text.family = this.style.fontFamily;
    this.#text.weight = this.style.fontWeight;

    // 光晕形状
    this.#glowShape = new Two.RoundedRectangle(0, 0, w + 2, h + 2, r + 1);
    this.#glowShape.opacity = 0;
    this.#glowShape.fill = this.style.glowColor;
    this.#glowShape.noStroke();

    this.add(this.#glowShape, this.#rect, this.#text);
  }

  // ========== 内部方法 ==========

  #onStyleUpdate = ({ name, newValue }) => {
    switch (name) {
      case 'width':
        this.#rect.width = newValue;
        this.#updateSize();
        break;
      case 'height':
        this.#rect.height = newValue;
        this.#updateSize();
        break;
      case 'radius':
        this.#rect.radius = newValue;
        this.#updateSize();
        break;
      case 'fillColor':
        if (!this.#interactive?.isHovered && !this.#interactive?.isPressed) {
          this.#rect.fill = newValue;
        }
        break;
      case 'strokeColor':
        if (!this.#interactive?.isHovered && !this.#interactive?.isPressed) {
          this.#rect.stroke = newValue;
        }
        break;
      case 'strokeWidth':
        this.#rect.linewidth = newValue;
        this.#updateAppearance();
        break;
      case 'text':
        this.#text.value = newValue;
        break;
      case 'textColor':
        if (!this.#interactive?.isHovered && !this.#interactive?.isPressed) {
          this.#text.fill = newValue;
        }
        break;
      case 'fontSize':
        this.#text.size = newValue;
        break;
      case 'fontFamily':
        this.#text.family = newValue;
        break;
      case 'fontWeight':
        this.#text.weight = newValue;
        break;
      case 'glowColor':
        this.#glowShape.fill = newValue;
        break;
      case 'hover.fillColor':
      case 'hover.strokeColor':
      case 'active.fillColor':
      case 'active.strokeColor':
      case 'active.textColor':
        this.#updateAppearance();
        break;
      // 光晕动画参数无需立即更新
      default:
        break;
    }
  };

  #updateSize() {
    const max = Math.min(this.style.width / 2, this.style.height / 2);
    if (this.#rect.radius > max) {
      this.#rect.radius = max;
    }
    this.#updateGlowBaseSize();
  }

  #updateGlowBaseSize() {
    const baseW = this.style.width + 2;
    const baseH = this.style.height + 2;
    const baseR = this.style.radius + 1;
    if (!this.#glowAnimationId) {
      this.#glowShape.width = baseW;
      this.#glowShape.height = baseH;
      this.#glowShape.radius = baseR;
    }
  }

  #setupInteractive() {
    this.#interactive = new Interactive(this);
    const eventTypes = [
      'click',
      'pointerenter',
      'pointermove',
      'pointerdown',
      'pointerup',
      'pointerleave',
      'pointercancel',
    ];
    for (const type of eventTypes) {
      this.#interactive.on(type, (detail) => {
        this.trigger(type, detail);
      });
    }
    this.#interactive.on('click', this.#showGlow);
    this.#interactive.on('pointerenter', () => {
      this.#domElement.style.cursor = 'pointer';
    });
    this.#interactive.on('pointerleave', () => {
      this.#domElement.style.cursor = 'default';
    });
  }

  #showGlow = () => {
    if (this.#glowAnimationId) {
      cancelAnimationFrame(this.#glowAnimationId);
      this.#glowAnimationId = null;
    }

    const baseW = this.style.width + 2;
    const baseH = this.style.height + 2;
    const baseR = this.style.radius + 1;
    this.#glowShape.width = baseW;
    this.#glowShape.height = baseH;
    this.#glowShape.radius = baseR;
    this.#glowShape.fill = this.style.glowColor;
    this.#glowShape.opacity = this.style.glowStartOpacity;

    const baseWidth = this.style.width;
    const baseHeight = this.style.height;
    const baseRadius = this.style.radius;
    const glowMaxExtra = this.style.glowMaxExtra;
    const glowStepExpand = this.style.glowStepExpand;
    const glowFadeStep = this.style.glowFadeStep;

    let currentExtra = 2;
    let currentOpacity = this.style.glowStartOpacity;

    const animate = () => {
      if (currentExtra < glowMaxExtra) {
        currentExtra += glowStepExpand;
        if (currentExtra > glowMaxExtra) currentExtra = glowMaxExtra;
        const newWidth = baseWidth + currentExtra;
        const newHeight = baseHeight + currentExtra;
        const newRadius = baseRadius + currentExtra / 2;
        this.#glowShape.width = newWidth;
        this.#glowShape.height = newHeight;
        this.#glowShape.radius = newRadius;
        this.#glowAnimationId = requestAnimationFrame(animate);
      } else {
        currentOpacity -= glowFadeStep;
        if (currentOpacity > 0) {
          this.#glowShape.opacity = currentOpacity;
          this.#glowAnimationId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(this.#glowAnimationId);
          this.#glowAnimationId = null;
          this.#glowShape.opacity = 0;
        }
      }
    };

    this.#glowAnimationId = requestAnimationFrame(animate);
  };

  #updateAppearance = () => {
    if (!this.#rect) return;
    const isPressed = this.#interactive?.pressed ?? false;
    const isHovered = this.#interactive?.hovered ?? false;

    if (isPressed) {
      this.#rect.fill = this.style.active.fillColor;
      this.#rect.stroke = this.style.active.strokeColor;
      this.#text.fill = this.style.active.textColor;
    } else if (isHovered) {
      this.#rect.fill = this.style.hover.fillColor;
      this.#rect.stroke = this.style.hover.strokeColor;
      this.#text.fill = this.style.textColor;
    } else {
      this.#rect.fill = this.style.fillColor;
      this.#rect.stroke = this.style.strokeColor;
      this.#text.fill = this.style.textColor;
    }
    this.#rect.linewidth = this.style.strokeWidth;
    if (this.#rect.linewidth <= 0) this.#rect.noStroke();
    this.#text.size = this.style.fontSize;
    this.#text.family = this.style.fontFamily;
    this.#text.weight = this.style.fontWeight;
  };

  get style() {
    return this.#style;
  }

  get domElement() {
    return this.#domElement;
  }

  contains(worldX, worldY) {
    return this.#rect?.contains(worldX, worldY) ?? false;
  }

  dispose() {
    this.#rect?.remove().dispose();
    this.#text?.remove().dispose();
    this.#glowShape?.remove().dispose();
    this.#interactive?.dispose();
    this.#style.dispose();

    if (this.#glowAnimationId) cancelAnimationFrame(this.#glowAnimationId);

    this.#interactive = null;
    this.#style = null;
    this.#rect = null;
    this.#text = null;
    this.#glowShape = null;
    this.#glowAnimationId = null;
  }
}
