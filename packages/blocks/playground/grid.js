import Two from 'two.js';

export class Grid extends Two.Group {
  #step;
  #style;
  #lines = { vertical: [], horizontal: [] };

  constructor(two, step = 50, options = {}) {
    super();
    this.two = two;
    this.#step = step;
    this.#style = {
      stroke: options.stroke ?? '#334155',
      linewidth: options.linewidth ?? 0.5,
      opacity: options.opacity ?? 0.3,
    };
    this.#createGrid();
  }

  #createGrid() {
    const w = this.two.width;
    const h = this.two.height;
    const step = this.#step;

    for (let x = 0; x <= w; x += step) {
      const line = this.two.makeLine(x, 0, x, h);
      Object.assign(line, this.#style);
      this.add(line);
      this.#lines.vertical.push(line);
    }
    for (let y = 0; y <= h; y += step) {
      const line = this.two.makeLine(0, y, w, y);
      Object.assign(line, this.#style);
      this.add(line);
      this.#lines.horizontal.push(line);
    }
  }

  resize(width, height) {
    const step = this.#step;
    this.#lines.vertical.forEach((line, idx) => {
      const x = idx * step;
      if (x <= width) {
        line.vertices[0].x = x;
        line.vertices[1].x = x;
        line.vertices[0].y = 0;
        line.vertices[1].y = height;
        line.visible = true;
      } else {
        line.visible = false;
      }
    });
    this.#lines.horizontal.forEach((line, idx) => {
      const y = idx * step;
      if (y <= height) {
        line.vertices[0].x = 0;
        line.vertices[1].x = width;
        line.vertices[0].y = y;
        line.vertices[1].y = y;
        line.visible = true;
      } else {
        line.visible = false;
      }
    });
    const needV = Math.ceil(width / step) + 1;
    while (this.#lines.vertical.length < needV) {
      const x = this.#lines.vertical.length * step;
      const line = this.two.makeLine(x, 0, x, height);
      Object.assign(line, this.#style);
      this.add(line);
      this.#lines.vertical.push(line);
    }
    const needH = Math.ceil(height / step) + 1;
    while (this.#lines.horizontal.length < needH) {
      const y = this.#lines.horizontal.length * step;
      const line = this.two.makeLine(0, y, width, y);
      Object.assign(line, this.#style);
      this.add(line);
      this.#lines.horizontal.push(line);
    }
    for (let i = needV; i < this.#lines.vertical.length; i++) this.#lines.vertical[i].visible = false;
    for (let i = needH; i < this.#lines.horizontal.length; i++) this.#lines.horizontal[i].visible = false;
  }
}
