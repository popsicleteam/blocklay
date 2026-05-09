import Two from 'two.js';

/**
 * Interactive class for handling pointer events and user interactions.
 * Interactive 类，用于处理指针事件和用户交互。
 *
 * Extends Two.Events to provide event-driven interaction handling.
 * 继承 Two.Events，提供事件驱动式的交互处理。
 */
export class Interactive extends Two.Events {
  #target;
  #domElement;
  #activePointerId;
  #isDisabled = false;
  #isHovered = false;
  #isPressed = false;

  /** Currently focused element / 当前聚焦的元素 */
  static #currentFocusedElement;
  /** Global event handlers attached flag / 全局事件处理器是否已附加 */
  static #globalEventsAttached = false;

  /**
   * Sets focus to a target element.
   * 设置焦点到目标元素。
   *
   * @param {Object} target - The target to focus / 要聚焦的目标
   */
  static #setFocus(target) {
    if (Interactive.#currentFocusedElement === target) return;
    Interactive.#currentFocusedElement?.blur?.();
    Interactive.#currentFocusedElement = target;
    target?.focus?.();
  }

  /**
   * Clears the current focus.
   * 清除当前焦点。
   */
  static #clearFocus() {
    Interactive.#currentFocusedElement?.blur?.();
    Interactive.#currentFocusedElement = null;
  }

  /**
   * Converts client coordinates to world coordinates.
   * 将客户端坐标转换为世界坐标。
   *
   * @param {HTMLElement} domElement - The DOM element / DOM 元素
   * @param {number} clientX - Client X coordinate / 客户端 X 坐标
   * @param {number} clientY - Client Y coordinate / 客户端 Y 坐标
   * @returns {{x: number, y: number}} World coordinates / 世界坐标
   */
  static #clientToWorld(domElement, clientX, clientY) {
    const rect = domElement.getBoundingClientRect();
    const scaleX = domElement.clientWidth / rect.width;
    const scaleY = domElement.clientHeight / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  }

  /**
   * Attaches global event listeners for focus management.
   * 附加用于焦点管理的全局事件监听器。
   */
  static #attachGlobalEvents() {
    if (Interactive.#globalEventsAttached) return;
    window.addEventListener('pointerdown', (e) => {
      const focused = Interactive.#currentFocusedElement;
      if (!focused) return;
      const { x, y } = Interactive.#clientToWorld(focused.domElement, e.clientX, e.clientY);
      if (!focused.contains?.(x, y)) {
        Interactive.#clearFocus();
      }
    });
    window.addEventListener('blur', () => {
      Interactive.#clearFocus();
    });
    Interactive.#globalEventsAttached = true;
  }

  /**
   * Creates an Interactive instance.
   * 创建 Interactive 实例。
   *
   * @param {Object} target - The target object with domElement / 包含 domElement 的目标对象
   */
  constructor(target) {
    super();
    this.#target = target;
    this.#domElement = target.domElement;
    if (!this.#domElement) {
      throw new Error('target.domElement not available');
    }
    Interactive.#attachGlobalEvents();
    this.#attachEvents();
  }

  /**
   * Attaches event listeners to the DOM element.
   * 将事件监听器附加到 DOM 元素。
   */
  #attachEvents() {
    this.#domElement.addEventListener('click', this.#onClick);
    this.#domElement.addEventListener('pointerenter', this.#onPointerEnter);
    this.#domElement.addEventListener('pointermove', this.#onPointerMove);
    this.#domElement.addEventListener('pointerdown', this.#onPointerDown);
    this.#domElement.addEventListener('pointerleave', this.#onPointerLeave);
    this.#domElement.addEventListener('pointercancel', this.#onPointerCancel);
    window.addEventListener('pointerup', this.#onWindowPointerUp);
  }

  /**
   * Triggers an event with the target reference.
   * 触发带有目标引用的事件。
   *
   * @param {string} eventName - The event name / 事件名
   * @param {Object} data - Event data / 事件数据
   */
  #trigger(eventName, data) {
    this.trigger(eventName, { ...data, target: this.#target });
  }

  /** Pointer enter handler / 指针进入处理器 */
  #onPointerEnter = (e) => {
    if (this.#isDisabled) return;
    const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
    if (!this.#target.contains?.(x, y)) return;
    if (!this.#isHovered) {
      this.#isHovered = true;
      this.#trigger('pointerenter', { originalEvent: e, worldX: x, worldY: y });
    }
  };

  /** Pointer move handler / 指针移动处理器 */
  #onPointerMove = (e) => {
    if (this.#isDisabled) return;
    const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
    const isInside = this.#target.contains?.(x, y);
    if (isInside && !this.#isHovered) {
      this.#isHovered = true;
      this.#trigger('pointerenter', { originalEvent: e, worldX: x, worldY: y });
    } else if (!isInside && this.#isHovered) {
      this.#isHovered = false;
      this.#trigger('pointerleave', { originalEvent: e, worldX: x, worldY: y });
    }
    if (this.#isHovered || isInside) {
      if (!this.#isHovered) this.#isHovered = true;
      this.#trigger('pointermove', { originalEvent: e, worldX: x, worldY: y });
    }
  };

  /** Pointer down handler / 指针按下处理器 */
  #onPointerDown = (e) => {
    if (this.#isDisabled) return;
    const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
    if (!this.#target.contains?.(x, y)) return;
    if (!this.#isPressed) {
      this.#isPressed = true;
      this.#activePointerId = e.pointerId;
      this.#trigger('pointerdown', { originalEvent: e, worldX: x, worldY: y });
      this.#domElement.setPointerCapture?.(e.pointerId);
    }
  };

  /** Click handler / 点击处理器 */
  #onClick = (e) => {
    if (this.#isDisabled) return;
    const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
    if (this.#target.contains?.(x, y)) {
      this.#trigger('click', { originalEvent: e, worldX: x, worldY: y });
      Interactive.#setFocus(this.#target);
    }
  };

  /** Pointer leave handler / 指针离开处理器 */
  #onPointerLeave = (e) => {
    if (this.#isDisabled) return;
    if (this.#isHovered) {
      this.#isHovered = false;
      const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
      this.#trigger('pointerleave', { originalEvent: e, worldX: x, worldY: y });
    }
  };

  /** Pointer cancel handler / 指针取消处理器 */
  #onPointerCancel = (e) => {
    if (this.#isDisabled) return;
    if (this.#isPressed && (this.#activePointerId === null || this.#activePointerId === e.pointerId)) {
      this.#isPressed = false;
      this.#activePointerId = null;
      this.#domElement.releasePointerCapture?.(e.pointerId);
      this.#trigger('pointercancel', { originalEvent: e });
    }
  };

  /** Window pointer up handler / 窗口指针抬起处理器 */
  #onWindowPointerUp = (e) => {
    if (this.#isDisabled) return;
    if (this.#isPressed && (this.#activePointerId === null || this.#activePointerId === e.pointerId)) {
      this.#isPressed = false;
      this.#activePointerId = null;
      this.#domElement.releasePointerCapture?.(e.pointerId);
      const { x, y } = Interactive.#clientToWorld(this.#domElement, e.clientX, e.clientY);
      const isInside = this.#target.contains?.(x, y);
      if (isInside && !this.#isHovered) {
        this.#isHovered = true;
        this.#trigger('pointerenter', { originalEvent: e, worldX: x, worldY: y });
      } else if (!isInside && this.#isHovered) {
        this.#isHovered = false;
        this.#trigger('pointerleave', { originalEvent: e, worldX: x, worldY: y });
      }
      this.#trigger('pointerup', { originalEvent: e, worldX: x, worldY: y, inside: isInside });
    }
  };

  /** Whether the target is being hovered / 目标是否正在被悬停 */
  get hovered() {
    return this.#isHovered;
  }

  /** Whether the target is being pressed / 目标是否正在被按下 */
  get pressed() {
    return this.#isPressed;
  }

  /** Whether the target is disabled / 目标事件是否被禁用 */
  get disabled() {
    return this.#isDisabled;
  }
  set disabled(value) {
    this.#isDisabled = value;
    if (this.#isDisabled && this.#isPressed && this.#activePointerId === null) {
      this.#isPressed = false;
      this.#activePointerId = null;
      this.#domElement.releasePointerCapture?.(this.#activePointerId);
      this.#trigger('pointercancel');
    }
  }

  /** Whether the target is enabled / 目标事件是否启用 */
  get enabled() {
    return !this.#isDisabled;
  }
  set enabled(value) {
    this.disabled = !value;
  }

  /**
   * Cleans up event listeners and resources.
   * 清理事件监听器和资源。
   */
  dispose() {
    if (Interactive.#currentFocusedElement === this.#target) {
      Interactive.clearFocus();
    }
    if (this.#domElement) {
      this.#domElement.removeEventListener('click', this.#onClick);
      this.#domElement.removeEventListener('pointerenter', this.#onPointerEnter);
      this.#domElement.removeEventListener('pointermove', this.#onPointerMove);
      this.#domElement.removeEventListener('pointerdown', this.#onPointerDown);
      this.#domElement.removeEventListener('pointerleave', this.#onPointerLeave);
      this.#domElement.removeEventListener('pointercancel', this.#onPointerCancel);
    }
    window.removeEventListener('pointerup', this.#onWindowPointerUp);
  }
}
