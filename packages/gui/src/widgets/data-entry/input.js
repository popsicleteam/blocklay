// 灵感来自：https://ant.design/components/input-cn
import Two from 'two.js';
import { Style } from '../../lib/style';
import { Interactive } from '../../lib/interactive';

export class Input extends Two.Group {
  #style;
  #domElement;
  #interactive;
  #rect;
  #text;
  #tempText;
  #focusGlow;
  #inputElement;
  #content = '';
  #isFocused = false;
  #isComposing = false;

  constructor(domElement, x, y, config = {}) {
    super();
    this.#domElement = domElement;

    // 初始化 Style 实例
    this.#style = new Style();

    this.#style.addStyle('placeholder');
    this.#style.addStyle('placeholderColor');
    this.#style.addStyle('focusGlowColor');
    this.#style.addStyle('glowExtraSize');
    this.#style.addStyle('autoSelectAll');

    // 覆盖传入的配置
    Object.assign(this.#style, config);

    this.position.set(x, y);
    this.#createTempText();
    this.#createGraphics();
    this.#setupInteractive();

    // 监听样式更新
    this.#style.on('update', (e) => {
      this.#onStyleUpdate(e.name, e.newValue);
    });
    // 监听位置更新
    this.position.on('change', () => {
      if (this.#isFocused && this.#inputElement) {
        this.#updateInputPosition();
      }
    });
  }

  #onStyleUpdate(name) {
    if (name === 'width' || name === 'height' || name === 'radius' || name === 'padding' || name === 'glowExtraSize') {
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
    if (name === 'focusGlowColor' && this.#focusGlow) this.#focusGlow.fill = this.#style.focusGlowColor;
    if (name === 'glowExtraSize') this.#updateGlowSize();

    if (this.#isFocused && this.#inputElement) {
      this.#inputElement.style.color = this.#style.textColor;
      this.#inputElement.style.fontFamily = this.#style.fontFamily;
      this.#inputElement.style.fontSize = this.#style.fontSize + 'px';
      this.#inputElement.style.fontWeight = this.#style.fontWeight;
      this.#inputElement.style.textAlign = this.#style.textAlign;
      this.#inputElement.placeholder = this.#style.placeholder;
      this.#updateInputPosition();
    }
    if (!this.#isFocused) this.#updateDisplayText();
  }

  #updateGraphicsGeometry() {
    if (!this.#rect) return;
    const r = this.#getValidRadius();
    this.#rect.width = this.#style.width;
    this.#rect.height = this.#style.height;
    this.#rect.radius = r;
    this.#text.position.x = this.#getTextAnchorX();
    this.#updateGlowSize();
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
    if (!this.#isFocused) {
      let displayText = this.#content;
      if (displayText === '' && this.#style.placeholder) {
        displayText = this.#style.placeholder;
      }
      if (displayText !== '' && displayText !== this.#style.placeholder) {
        displayText = this.#truncateText(displayText);
      } else if (displayText === this.#style.placeholder) {
        displayText = this.#truncateText(displayText);
      }
      this.#text.value = displayText;
      const isPlaceholder = this.#content === '' && this.#style.placeholder !== '';
      this.#text.fill = isPlaceholder ? this.#style.placeholderColor : this.#style.textColor;
      this.#text.family = this.#style.fontFamily;
      this.#text.size = this.#style.fontSize;
      this.#text.weight = this.#style.fontWeight;
      this.#text.alignment = this.#style.textAlign;
      this.#text.position.x = this.#getTextAnchorX();
    }
  }

  #updateGlowSize() {
    if (!this.#focusGlow) return;
    const r = this.#getValidRadius();
    const extra = this.#style.glowExtraSize;
    this.#focusGlow.width = this.#style.width + extra * 2;
    this.#focusGlow.height = this.#style.height + extra * 2;
    this.#focusGlow.radius = r + extra;
  }

  #createGraphics() {
    this.#rect?.remove().dispose();
    this.#text?.remove().dispose();
    this.#focusGlow?.remove().dispose();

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

    this.#focusGlow = new Two.RoundedRectangle(
      0,
      0,
      this.#style.width + this.#style.glowExtraSize * 2,
      this.#style.height + this.#style.glowExtraSize * 2,
      r + this.#style.glowExtraSize,
    );
    this.#focusGlow.fill = this.#style.focusGlowColor;
    this.#focusGlow.opacity = 0;
    this.#focusGlow.noStroke();

    this.add(this.#focusGlow, this.#rect, this.#text);
    this.#updateDisplayText();
  }

  #setupInteractive() {
    this.#interactive = new Interactive(this);
    this.#interactive.on('pointerenter', () => {
      this.#domElement.style.cursor = 'text';
    });
    this.#interactive.on('pointerleave', () => {
      this.#domElement.style.cursor = 'default';
    });
  }

  #createNativeInput() {
    const input = document.createElement('input');
    input.type = 'text';
    input.style.position = 'fixed';
    input.style.background = 'transparent';
    input.style.border = 'none';
    input.style.outline = 'none';
    input.style.margin = '0';
    input.style.padding = '0';
    input.style.borderRadius = '0';
    input.style.boxSizing = 'border-box';
    input.style.pointerEvents = 'auto';
    input.style.zIndex = '10000';
    input.style.color = this.#style.textColor;
    input.style.fontFamily = this.#style.fontFamily;
    input.style.fontSize = this.#style.fontSize + 'px';
    input.style.fontWeight = this.#style.fontWeight;
    input.style.letterSpacing = 'normal';
    input.style.whiteSpace = 'nowrap';
    input.style.overflow = 'auto';
    input.style.textOverflow = 'clip';
    input.style.textAlign = this.#style.textAlign;
    input.style.cursor = 'text';
    input.value = this.#content;
    input.placeholder = this.#style.placeholder;
    return input;
  }

  #updateInputPosition() {
    if (!this.#inputElement) return;
    const rect = this.#domElement.getBoundingClientRect();
    const { width, height, padding, textAlign } = this.#style;
    const centerX = this.position.x;
    const centerY = this.position.y;

    const contentWidth = width - padding * 2;
    let leftWorld;
    switch (textAlign) {
      case 'left':
        leftWorld = centerX - width / 2 + padding;
        break;
      case 'center':
        leftWorld = centerX - contentWidth / 2;
        break;
      case 'right':
        leftWorld = centerX + width / 2 - padding - contentWidth;
        break;
      default:
        leftWorld = centerX - width / 2 + padding;
    }
    const topWorld = centerY - height / 2;

    const scaleX = rect.width / this.#domElement.clientWidth;
    const scaleY = rect.height / this.#domElement.clientHeight;
    const screenX = rect.left + leftWorld * scaleX;
    const screenY = rect.top + topWorld * scaleY;
    const widthPx = contentWidth * scaleX;
    const heightPx = height * scaleY;

    this.#inputElement.style.left = screenX + 'px';
    this.#inputElement.style.top = screenY + 'px';
    this.#inputElement.style.width = widthPx + 'px';
    this.#inputElement.style.height = heightPx + 'px';
  }

  #attachInputEvents() {
    if (!this.#inputElement) return;

    this.#inputElement.addEventListener('compositionstart', () => {
      this.#isComposing = true;
    });
    this.#inputElement.addEventListener('compositionend', () => {
      this.#isComposing = false;
      const event = new Event('input', { bubbles: true });
      this.#inputElement.dispatchEvent(event);
    });

    this.#inputElement.addEventListener('input', (e) => {
      this.#content = e.target.value;
      this.trigger('input', {
        value: this.#content,
        originalEvent: e,
        isComposing: this.#isComposing || e.isComposing,
        target: this,
      });
    });

    this.#inputElement.addEventListener('keydown', (e) => {
      if (this.#isComposing) return;
      if (e.key === 'Enter') {
        this.trigger('enter', {
          originalEvent: e,
          value: this.#content,
          target: this,
        });
      } else if (e.key === 'Escape') {
        this.trigger('escape', {
          originalEvent: e,
          value: this.#content,
          target: this,
        });
      }
    });

    this.#inputElement.addEventListener('blur', (e) => {
      if (this.#isFocused) {
        this.trigger('change', { value: this.#content, originalEvent: e, target: this });
        this.#isFocused = false;
        this.#focusGlow.opacity = 0;
        if (this.#inputElement) {
          this.#inputElement.remove();
          this.#inputElement = null;
        }
        this.#text.visible = true;
        this.#updateDisplayText();
        this.trigger('blur', { value: this.#content, originalEvent: e, target: this });
      }
    });
  }

  get style() {
    return this.#style;
  }
  // 提供给 Interactive 使用的属性
  get domElement() {
    return this.#domElement;
  }

  // 公共内容访问器
  get content() {
    return this.#content;
  }
  set content(value) {
    this.#content = value;
    if (!this.#isFocused) {
      this.#updateDisplayText();
    } else if (this.#inputElement) {
      this.#inputElement.value = value;
    }
  }

  // 命中测试
  contains(worldX, worldY) {
    return this.#rect?.contains(worldX, worldY) ?? false;
  }

  // 焦点管理（供 Interactive 调用）
  focus() {
    if (this.#isFocused) return;
    this.#isFocused = true;
    this.#focusGlow.opacity = 0.45;
    this.#text.visible = false;
    this.#inputElement = this.#createNativeInput();
    document.body.appendChild(this.#inputElement);
    this.#updateInputPosition();
    this.#attachInputEvents();
    this.#inputElement.focus();
    if (this.#style.autoSelectAll) {
      this.#inputElement.select();
    } else {
      this.#inputElement.setSelectionRange(this.#content.length, this.#content.length);
    }
    this.trigger('focus', { value: this.#content, target: this });
  }

  blur() {
    if (this.#inputElement) {
      this.#inputElement.blur();
    } else if (this.#isFocused) {
      this.#isFocused = false;
      this.#focusGlow.opacity = 0;
      this.#text.visible = true;
      this.#updateDisplayText();
      this.trigger('blur', { value: this.#content, target: this });
    }
  }

  dispose() {
    this.#rect?.remove().dispose();
    this.#text?.remove().dispose();
    this.#tempText?.remove().dispose();
    this.#focusGlow?.remove().dispose();
    this.#inputElement?.remove();
    this.#interactive?.dispose();
    this.#style.dispose();

    this.#interactive = null;
    this.#style = null;
    this.#rect = null;
    this.#text = null;
    this.#tempText = null;
    this.#focusGlow = null;
    this.#inputElement = null;
    this.#content = null;
  }
}
