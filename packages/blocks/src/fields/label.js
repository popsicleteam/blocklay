import Two from 'two.js';
import { Style } from '../lib/style';

export class Label extends Two.Group {
  #style;
  #rect;
  #text;
  #tempText;
  #content = '';

  constructor(x, y, config = {}) {
    super();

    // 初始化 Style 实例
    this.#style = new Style();

    // 覆盖传入的配置
    Object.assign(this.#style, config);

    this.position.set(x, y);
    this.#createTempText();
    this.#createGraphics();

    // 监听样式更新
    this.#style.on('update', (e) => {
      this.#onStyleUpdate(e.name, e.newValue);
    });
  }

  #onStyleUpdate(name) {
    if (name === 'width' || name === 'height' || name === 'radius' || name === 'padding') {
      this.#updateGraphicsGeometry();
    }
    if (name === 'fillColor' && this.#rect) this.#rect.fill = this.#style.fillColor;
    if (name === 'strokeColor' && this.#rect) this.#rect.stroke = this.#style.strokeColor;
    if (name === 'strokeWidth' && this.#rect) this.#rect.linewidth = this.#style.strokeWidth;
    if (name === 'textColor' || name === 'placeholderColor') this.#updateDisplayText();
    if (name === 'fontSize' || name === 'fontFamily' || name === 'fontWeight') {
      this.#updateTempTextStyle();
      this.#updateDisplayText();
      if (this.#text) {
        this.#text.size = this.#style.fontSize;
        this.#text.family = this.#style.fontFamily;
        this.#text.weight = this.#style.fontWeight;
      }
    }
    if (name === 'textAlign') {
      if (this.#text) {
        this.#text.alignment = this.#style.textAlign;
        this.#text.position.x = this.#getTextAnchorX();
      }
      this.#updateDisplayText();
    }
  }

  #updateGraphicsGeometry() {
    if (!this.#rect) return;
    const r = this.#getValidRadius();
    this.#rect.width = this.#style.width;
    this.#rect.height = this.#style.height;
    this.#rect.radius = r;
    this.#text.position.x = this.#getTextAnchorX();
  }

  #getValidRadius() {
    return Math.min(this.#style.radius, this.#style.width / 2, this.#style.height / 2);
  }

  #getTextAnchorX() {
    const { width, padding, textAlign } = this.#style;
    switch (textAlign) {
      case 'left':
        return -width / 2 + padding;
      case 'center':
        return 0;
      case 'right':
        return width / 2 - padding;
      default:
        return -width / 2 + padding;
    }
  }

  #getMaxTextWidth() {
    return this.#style.width - this.#style.padding * 2;
  }

  #createTempText() {
    this.#tempText = new Two.Text('');
    this.#updateTempTextStyle();
  }

  #updateTempTextStyle() {
    if (!this.#tempText) return;
    this.#tempText.family = this.#style.fontFamily;
    this.#tempText.size = this.#style.fontSize;
    this.#tempText.weight = this.#style.fontWeight;
  }

  #measureTextWidth(text) {
    if (!this.#tempText) return 0;
    this.#tempText.value = text;
    const metrics = Two.Text.Measure(this.#tempText);
    return metrics.width;
  }

  #truncateText(fullText) {
    if (fullText === '') return fullText;
    const maxWidth = this.#getMaxTextWidth();
    let width = this.#measureTextWidth(fullText);
    if (width <= maxWidth) return fullText;

    let left = 0,
      right = fullText.length;
    let best = 0;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const testText = fullText.substring(0, mid) + '...';
      const testWidth = this.#measureTextWidth(testText);
      if (testWidth <= maxWidth) {
        best = mid;
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return fullText.substring(0, best) + '...';
  }

  #updateDisplayText() {
    if (!this.#text) return;
    let displayText = this.#content;
    displayText = this.#truncateText(displayText);
    this.#text.value = displayText;
    this.#text.fill = this.#style.textColor;
    this.#text.family = this.#style.fontFamily;
    this.#text.size = this.#style.fontSize;
    this.#text.weight = this.#style.fontWeight;
    this.#text.alignment = this.#style.textAlign;
    this.#text.position.x = this.#getTextAnchorX();
  }

  #createGraphics() {
    this.#rect?.remove().dispose();
    this.#text?.remove().dispose();

    const r = this.#getValidRadius();
    this.#rect = new Two.RoundedRectangle(0, 0, this.#style.width, this.#style.height, r);
    this.#rect.fill = this.#style.fillColor;
    this.#rect.stroke = this.#style.strokeColor;
    this.#rect.linewidth = this.#style.strokeWidth;

    this.#text = new Two.Text('', this.#getTextAnchorX(), 0);
    this.#text.fill = this.#style.textColor;
    this.#text.size = this.#style.fontSize;
    this.#text.family = this.#style.fontFamily;
    this.#text.weight = this.#style.fontWeight;
    this.#text.baseline = 'middle';
    this.#text.alignment = this.#style.textAlign;
    this.#text.visible = true;

    this.add(this.#rect, this.#text);
    this.#updateDisplayText();
  }

  get style() {
    return this.#style;
  }

  // 公共内容访问器
  get content() {
    return this.#content;
  }
  set content(value) {
    this.#content = value;
    this.#updateDisplayText();
  }

  dispose() {
    this.#rect?.remove().dispose();
    this.#text?.remove().dispose();
    this.#tempText?.remove().dispose();
    this.#style.dispose();

    this.#style = null;
    this.#rect = null;
    this.#text = null;
    this.#tempText = null;
    this.#content = null;
  }
}
