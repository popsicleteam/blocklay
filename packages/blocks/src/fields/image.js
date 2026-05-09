import Two from 'two.js';
import { Interactive } from '../../lib/interactive';

export class Image extends Two.Group {
  #domElement;
  #interactive;
  #sprite;
  #src;
  #rows;
  #columns;
  #frameRate;

  constructor(domElement, x, y, config = {}) {
    super();
    this.#domElement = domElement;
    this.#src = config.src ?? null;
    this.#rows = Math.max(1, config.rows ?? 1);
    this.#columns = Math.max(1, config.columns ?? 1);
    this.#frameRate = Math.max(0, config.frameRate ?? 1);

    this.position.set(x, y);
    this.#createSprite();

    if (config.setupInteractive === true) {
      this.#setupInteractive();
    }
  }

  #createSprite() {
    if (this.#sprite) {
      this.remove(this.#sprite);
      this.#sprite?.texture?.dispose?.();
    }

    let finalSrc = this.#src;
    if (!finalSrc) {
      finalSrc = this.#generateDynamicSpriteTexture();
    }

    this.#sprite = new Two.Sprite(finalSrc, 0, 0, this.#columns, this.#rows, this.#frameRate);
    if (this.#frameRate > 0) {
      this.#sprite.play();
    } else {
      this.#sprite.pause();
    }
    this.add(this.#sprite);
  }

  #generateDynamicSpriteTexture() {
    const cols = Math.max(1, this.#columns);
    const rows = Math.max(1, this.#rows);
    const cellW = 64,
      cellH = 64;
    const canvas = document.createElement('canvas');
    canvas.width = cellW * cols;
    canvas.height = cellH * rows;
    const ctx = canvas.getContext('2d');

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const hue = (((row * cols + col) * 360) / (cols * rows)) % 360;
        ctx.fillStyle = `hsl(${hue}, 70%, 60%)`;
        ctx.fillRect(col * cellW, row * cellH, cellW, cellH);
        ctx.strokeStyle = '#fff';
        ctx.strokeRect(col * cellW, row * cellH, cellW, cellH);
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText(`${col},${row}`, col * cellW + 20, row * cellH + 40);
      }
    }
    return canvas.toDataURL('image/png');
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
    this.#interactive.on('pointerenter', () => {
      this.#domElement.style.cursor = 'pointer';
    });
    this.#interactive.on('pointerleave', () => {
      this.#domElement.style.cursor = 'default';
    });
  }

  get domElement() {
    return this.#domElement;
  }

  get width() {
    return this.#sprite?.width ?? 0;
  }

  get height() {
    return this.#sprite?.height ?? 0;
  }

  get src() {
    return this.#src;
  }
  set src(value) {
    this.#src = value;
    this.#createSprite();
    if (this.#frameRate > 0 && this.#sprite) this.#sprite.play();
    else if (this.#sprite) this.#sprite.pause();
  }

  get rows() {
    return this.#sprite?.rows ?? this.#rows;
  }
  set rows(value) {
    this.#rows = Math.max(1, value);
    if (this.#sprite) this.#sprite.rows = this.#rows;
  }

  get columns() {
    return this.#sprite?.columns ?? this.#columns;
  }
  set columns(value) {
    this.#columns = Math.max(1, value);
    if (this.#sprite) this.#sprite.columns = this.#columns;
  }

  get frameRate() {
    return this.#sprite?.frameRate ?? this.#frameRate;
  }
  set frameRate(value) {
    this.#frameRate = Math.max(0, value);
    if (this.#sprite) {
      this.#sprite.frameRate = this.#frameRate;
      if (this.#frameRate > 0 && !this.#sprite._playing) this.#sprite.play();
      else if (this.#frameRate === 0) this.#sprite.pause();
    }
  }

  get index() {
    return this.#sprite?.index ?? 0;
  }
  set index(value) {
    if (this.#sprite) this.#sprite.index = value;
  }

  get loop() {
    return this.#sprite?.loop ?? false;
  }
  set loop(value) {
    if (this.#sprite) this.#sprite.loop = value;
  }

  play() {
    if (this.#frameRate > 0) this.#sprite?.play();
  }

  pause() {
    this.#sprite?.pause();
  }

  stop() {
    if (this.#sprite) {
      this.#sprite.pause();
      this.#sprite.index = 0;
    }
  }

  contains(worldX, worldY) {
    return this.#sprite?.contains(worldX, worldY) ?? false;
  }

  dispose() {
    if (this.#sprite) {
      this.#sprite.texture?.dispose?.();
      this.#sprite.remove().dispose();
    }
    this.#interactive?.dispose();
    this.#interactive = null;
    this.#sprite = null;
    this.#src = null;
  }
}
