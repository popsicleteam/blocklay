import Two from 'two.js';

/**
 * Style class for managing GUI component styling properties.
 * Style 类，用于管理 GUI 组件的样式属性。
 *
 * Extends Two.Events to provide event-driven style updates.
 * 继承 Two.Events，提供事件驱动式的样式更新。
 *
 * Supports built-in properties, hover/active states, and custom styles.
 * 支持内置属性、悬停/激活状态和自定义样式。
 */
export class Style extends Two.Events {
  #width;
  #height;
  #radius;
  #padding;
  #fillColor;
  #strokeColor;
  #strokeWidth;
  #text;
  #textColor;
  #textAlign;
  #fontSize;
  #fontFamily;
  #fontWeight;

  /** Hover state styles / 悬停状态样式 */
  #hover = Object.create(null);
  /** Active state styles / 激活状态样式 */
  #active = Object.create(null);
  /** Disable state styles / 禁用状态样式 */
  #disable = Object.create(null);

  /** Custom style properties storage / 自定义样式属性存储 */
  #customStyles = new Map();

  /**
   * Creates a nested Proxy for deep property access with event triggering.
   * 创建嵌套代理，实现深层属性访问并触发事件。
   *
   * @param {Object} target - The target object to proxy / 要代理的目标对象
   * @param {string} basePath - The base path for property identification / 属性标识的基础路径
   * @returns {Proxy} A proxy that triggers events on property changes / 在属性变化时触发事件的代理
   */
  #createNestedProxy(target, basePath) {
    return new Proxy(target, {
      get: (target, prop) => {
        const value = target[prop];
        if (typeof value === 'object' && value !== null) {
          return this.#createNestedProxy(value, `${basePath}.${prop}`);
        }
        return value;
      },
      set: (target, prop, newVal) => {
        const oldVal = target[prop];
        if (oldVal === newVal) return true;
        target[prop] = newVal;
        const fullPath = `${basePath}.${prop}`;
        this.#update(fullPath, oldVal, newVal);
        return true;
      },
    });
  }

  /**
   * Triggers an update event with property change details.
   * 触发带有属性变更详情的更新事件。
   *
   * @param {string} name - The property name that changed / 发生变更的属性名
   * @param {*} oldValue - The old property value / 原属性值
   * @param {*} newValue - The new property value / 新属性值
   */
  #update(name, oldValue, newValue) {
    this.trigger('update', { name, oldValue, newValue });
  }

  constructor() {
    super();
    this.hover = this.#createNestedProxy(this.#hover, 'hover');
    this.active = this.#createNestedProxy(this.#active, 'active');
    this.disable = this.#createNestedProxy(this.#disable, 'disable');
  }

  /** Width / 宽度 */
  get width() {
    return this.#width;
  }
  set width(v) {
    if (this.#width === v) return;
    const old = this.#width;
    this.#width = v;
    this.#update('width', old, v);
  }

  /** Height / 高度 */
  get height() {
    return this.#height;
  }
  set height(v) {
    if (this.#height === v) return;
    const old = this.#height;
    this.#height = v;
    this.#update('height', old, v);
  }

  /** Corner radius / 圆角半径 */
  get radius() {
    return this.#radius;
  }
  set radius(v) {
    if (this.#radius === v) return;
    const old = this.#radius;
    this.#radius = v;
    this.#update('radius', old, v);
  }

  /** Padding / 内边距 */
  get padding() {
    return this.#padding;
  }
  set padding(v) {
    if (this.#padding === v) return;
    const old = this.#padding;
    this.#padding = v;
    this.#update('padding', old, v);
  }

  /** Fill color / 填充颜色 */
  get fillColor() {
    return this.#fillColor;
  }
  set fillColor(v) {
    if (this.#fillColor === v) return;
    const old = this.#fillColor;
    this.#fillColor = v;
    this.#update('fillColor', old, v);
  }

  /** Stroke color / 描边颜色 */
  get strokeColor() {
    return this.#strokeColor;
  }
  set strokeColor(v) {
    if (this.#strokeColor === v) return;
    const old = this.#strokeColor;
    this.#strokeColor = v;
    this.#update('strokeColor', old, v);
  }

  /** Stroke width / 描边宽度 */
  get strokeWidth() {
    return this.#strokeWidth;
  }
  set strokeWidth(v) {
    if (this.#strokeWidth === v) return;
    const old = this.#strokeWidth;
    this.#strokeWidth = v;
    this.#update('strokeWidth', old, v);
  }

  /** Text content / 文本内容 */
  get text() {
    return this.#text;
  }
  set text(v) {
    if (this.#text === v) return;
    const old = this.#text;
    this.#text = v;
    this.#update('text', old, v);
  }

  /** Text color / 文本颜色 */
  get textColor() {
    return this.#textColor;
  }
  set textColor(v) {
    if (this.#textColor === v) return;
    const old = this.#textColor;
    this.#textColor = v;
    this.#update('textColor', old, v);
  }

  /** Text align / 文本对齐 */
  get textAlign() {
    return this.#textAlign;
  }
  set textAlign(v) {
    if (this.#textAlign === v) return;
    const old = this.#textAlign;
    this.#textAlign = v;
    this.#update('textAlign', old, v);
  }

  /** Font size / 字体大小 */
  get fontSize() {
    return this.#fontSize;
  }
  set fontSize(v) {
    if (this.#fontSize === v) return;
    const old = this.#fontSize;
    this.#fontSize = v;
    this.#update('fontSize', old, v);
  }

  /** Font family / 字体系列 */
  get fontFamily() {
    return this.#fontFamily;
  }
  set fontFamily(v) {
    if (this.#fontFamily === v) return;
    const old = this.#fontFamily;
    this.#fontFamily = v;
    this.#update('fontFamily', old, v);
  }

  /** Font weight / 字体粗细 */
  get fontWeight() {
    return this.#fontWeight;
  }
  set fontWeight(v) {
    if (this.#fontWeight === v) return;
    const old = this.#fontWeight;
    this.#fontWeight = v;
    this.#update('fontWeight', old, v);
  }

  /**
   * Adds a custom style property to the Style instance.
   * 向 Style 实例添加自定义样式属性。
   *
   * @param {string} name - The name of the custom style property / 自定义样式属性名
   * @param {*} initialValue - The initial value for the custom style / 自定义样式的初始值
   * @returns {Style} This Style instance for method chaining / 当前 Style 实例，用于链式调用
   */
  addStyle(name, initialValue) {
    if (name in this) {
      console.warn(`Style: Style "${name}" already exists.`);
      return this;
    }
    this.#customStyles.set(name, initialValue);
    Object.defineProperty(this, name, {
      enumerable: true,
      configurable: true,
      get: () => this.#customStyles.get(name),
      set: (newVal) => {
        const oldVal = this.#customStyles.get(name);
        if (oldVal === newVal) return;
        this.#customStyles.set(name, newVal);
        this.#update(name, oldVal, newVal);
      },
    });
    this.#update(name, undefined, initialValue);
    return this;
  }
}
