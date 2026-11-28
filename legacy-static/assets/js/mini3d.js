/*
 * Mini3D — a tiny dependency-free 3D renderer on <canvas> (2D context).
 * Flat-shaded low-poly meshes, painter's algorithm, auto-rotate + drag.
 * Works offline and from file:// (no modules, no libraries).
 */
(function (global) {
  'use strict';

  /* ---------- colour helpers ---------- */
  function hexToRgb(hex) {
    const n = parseInt(hex.replace('#', ''), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function shade(rgb, k) {
    return 'rgb(' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v * k)))).join(',') + ')';
  }

  /* ---------- vector helpers ---------- */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  /* ---------- mesh builder ---------- */
  function Mesh() { this.faces = []; this.dots = []; }

  Mesh.prototype.face = function (pts, color, twoSided) {
    this.faces.push({ pts: pts, rgb: hexToRgb(color), two: !!twoSided });
    return this;
  };

  // axis-aligned box centred on (x, y+h/2, z): y is the bottom
  Mesh.prototype.box = function (x, y, z, w, h, d, color) {
    const X0 = x - w / 2, X1 = x + w / 2, Y0 = y, Y1 = y + h, Z0 = z - d / 2, Z1 = z + d / 2;
    const v = [[X0, Y0, Z0], [X1, Y0, Z0], [X1, Y1, Z0], [X0, Y1, Z0], [X0, Y0, Z1], [X1, Y0, Z1], [X1, Y1, Z1], [X0, Y1, Z1]];
    const f = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 4, 7, 3], [1, 2, 6, 5], [3, 7, 6, 2], [0, 1, 5, 4]];
    f.forEach(q => this.face(q.map(i => v[i]), color));
    return this;
  };

  // cylinder / frustum / cone, bottom at y
  Mesh.prototype.cyl = function (x, y, z, r1, r2, h, seg, color, capColor) {
    seg = seg || 16;
    const b = [], t = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      b.push([x + c * r1, y, z + s * r1]);
      t.push([x + c * r2, y + h, z + s * r2]);
    }
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      if (r2 > 0.0001) this.face([b[i], t[i], t[j], b[j]], color);
      else this.face([b[i], [x, y + h, z], b[j]], color);
    }
    if (r2 > 0.0001) this.face(t.slice().reverse(), capColor || color);
    this.face(b.slice(), color);
    return this;
  };
  Mesh.prototype.cone = function (x, y, z, r, h, seg, color) { return this.cyl(x, y, z, r, 0, h, seg, color); };

  // upper hemisphere (dome) sitting on y
  Mesh.prototype.dome = function (x, y, z, r, color, lat, lon) {
    lat = lat || 7; lon = lon || 18;
    const P = (i, j) => {
      const th = (i / lat) * Math.PI / 2, ph = (j / lon) * Math.PI * 2;
      return [x + Math.cos(th) * Math.cos(ph) * r, y + Math.sin(th) * r, z + Math.cos(th) * Math.sin(ph) * r];
    };
    for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
      const a = P(i, j), b = P(i, j + 1), c = P(i + 1, j + 1), d = P(i + 1, j);
      if (i === lat - 1) this.face([a, d, b], color); else this.face([a, d, c, b], color);
    }
    return this;
  };

  Mesh.prototype.sphere = function (x, y, z, r, color, lat, lon) {
    lat = lat || 8; lon = lon || 14;
    const P = (i, j) => {
      const th = -Math.PI / 2 + (i / lat) * Math.PI, ph = (j / lon) * Math.PI * 2;
      return [x + Math.cos(th) * Math.cos(ph) * r, y + Math.sin(th) * r, z + Math.cos(th) * Math.sin(ph) * r];
    };
    for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
      this.face([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], color);
    }
    return this;
  };

  // gable roof (triangular prism) over a w×d footprint, ridge along x
  Mesh.prototype.roof = function (x, y, z, w, h, d, color, gableColor) {
    const X0 = x - w / 2, X1 = x + w / 2, Z0 = z - d / 2, Z1 = z + d / 2, R = y + h;
    this.face([[X0, y, Z1], [X1, y, Z1], [X1, R, z], [X0, R, z]], color);
    this.face([[X1, y, Z0], [X0, y, Z0], [X0, R, z], [X1, R, z]], color);
    this.face([[X0, y, Z0], [X0, y, Z1], [X0, R, z]], gableColor || color);
    this.face([[X1, y, Z1], [X1, y, Z0], [X1, R, z]], gableColor || color);
    return this;
  };

  // flat decal on a wall: plane facing +z (front) or +x (side)
  Mesh.prototype.panel = function (x, y, z, w, h, color, facing) {
    const f = facing || 'z';
    if (f === 'z') this.face([[x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]], color);
    else if (f === '-z') this.face([[x + w / 2, y, z], [x - w / 2, y, z], [x - w / 2, y + h, z], [x + w / 2, y + h, z]], color);
    else if (f === 'x') this.face([[x, y, z + w / 2], [x, y, z - w / 2], [x, y + h, z - w / 2], [x, y + h, z + w / 2]], color);
    else this.face([[x, y, z - w / 2], [x, y, z + w / 2], [x, y + h, z + w / 2], [x, y + h, z - w / 2]], color);
    return this;
  };

  // extrude a 2D outline (array of [x,y]) along z, centred
  Mesh.prototype.extrude = function (outline, depth, color, sideColor) {
    const d = depth / 2;
    const front = outline.map(p => [p[0], p[1], d]);
    const back = outline.map(p => [p[0], p[1], -d]).reverse();
    this.face(front, color, true);
    this.face(back, color, true);
    for (let i = 0; i < outline.length; i++) {
      const j = (i + 1) % outline.length, a = outline[i], b = outline[j];
      this.face([[a[0], a[1], -d], [b[0], b[1], -d], [b[0], b[1], d], [a[0], a[1], d]], sideColor || color, true);
    }
    return this;
  };

  Mesh.prototype.dot = function (x, y, z, r, color) { this.dots.push({ p: [x, y, z], r: r, rgb: hexToRgb(color) }); return this; };

  /* ---------- viewer ---------- */
  function Viewer(container, mesh, opts) {
    opts = opts || {};
    this.box = container;
    this.mesh = mesh;
    this.yaw = opts.yaw != null ? opts.yaw : Math.PI - 0.6;   // start facing the front (+z) side
    this.pitch = opts.pitch != null ? opts.pitch : 0.42;
    this.speed = opts.speed != null ? opts.speed : 0.35; // radians per second
    this.target = opts.target || [0, 1.5, 0];
    this.fitRadius = opts.radius || 4.2;
    this.reduce = !!opts.reduce;
    this.light = norm([-0.45, 0.85, 0.55]);
    this.grow = 0;

    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('aria-hidden', 'true');
    container.prepend(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    this._bind();
    this._resize();
    this._raf = requestAnimationFrame(this._frame.bind(this));
  }

  Viewer.prototype._bind = function () {
    const c = this.box;
    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(c);
    let lastX = null, lastY = null;
    this._down = e => { lastX = e.clientX; lastY = e.clientY; this.dragging = true; this.vel = 0; try { c.setPointerCapture(e.pointerId); } catch (_) {} };
    this._move = e => {
      if (!this.dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      this.yaw -= dx * 0.01; this.vel = -dx * 0.01;
      this.pitch = Math.max(0.05, Math.min(1.1, this.pitch + dy * 0.006));
      lastX = e.clientX; lastY = e.clientY;
    };
    this._up = () => { this.dragging = false; };
    c.addEventListener('pointerdown', this._down);
    c.addEventListener('pointermove', this._move);
    c.addEventListener('pointerup', this._up);
    c.addEventListener('pointercancel', this._up);
  };

  Viewer.prototype._resize = function () {
    const r = this.box.getBoundingClientRect();
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  Viewer.prototype._frame = function (t) {
    if (this._last == null) this._last = t;
    const dt = Math.min(0.05, (t - this._last) / 1000);
    this._last = t;
    if (!this.dragging && !this.reduce) {
      this.vel = (this.vel || 0) * 0.92;
      this.yaw += this.speed * dt + this.vel;
    }
    this.grow = this.reduce ? 1 : Math.min(1, this.grow + dt / 0.9);
    this.draw();
    this._raf = requestAnimationFrame(this._frame.bind(this));
  };

  Viewer.prototype.draw = function () {
    const ctx = this.ctx, W = this.w, H = this.h;
    ctx.clearRect(0, 0, W, H);
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    const T = this.target, g = 1 - Math.pow(1 - this.grow, 3);
    const scale = (Math.min(W, H) / (this.fitRadius * 2)) * 1.12 * (0.35 + 0.65 * g);
    const camDist = this.fitRadius * 3.2;

    // world -> camera space
    const view = p => {
      let x = p[0] - T[0], y = p[1] - T[1], z = p[2] - T[2];
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy;           // yaw
      const y2 = y * cp + z1 * sp, z2 = -y * sp + z1 * cp;        // pitch (look down at the model)
      return [x1, y2, z2];
    };
    const proj = v => {
      const k = camDist / (camDist + v[2]);
      return [W / 2 + v[0] * scale * k, H * 0.5 - v[1] * scale * k];
    };
    // light in camera space (fixed to camera so the model turns through it)
    const L = this.light;
    const list = [];

    this.mesh.faces.forEach(f => {
      const vs = f.pts.map(view);
      let n = norm(cross(sub(vs[1], vs[0]), sub(vs[2], vs[0])));
      // camera looks along +z; a face is visible when its normal points to -z
      const facing = n[2] < 0;
      if (!facing && !f.two) return;
      if (!facing) n = [-n[0], -n[1], -n[2]];
      const diff = Math.max(0, dot(n, [L[0], L[1], -L[2]]));
      const k = 0.58 + 0.55 * diff;
      let depth = 0; vs.forEach(v => { depth += v[2]; }); depth /= vs.length;
      list.push({ d: depth, pts: vs.map(proj), col: shade(f.rgb, k) });
    });
    this.mesh.dots.forEach(dt => {
      const v = view(dt.p);
      const k = camDist / (camDist + v[2]);
      const light = 0.75 + 0.35 * Math.max(-1, Math.min(1, -v[2] / this.fitRadius));
      list.push({ d: v[2], dot: proj(v), r: dt.r * scale * k, col: shade(dt.rgb, light) });
    });

    list.sort((a, b) => b.d - a.d);
    ctx.lineJoin = 'round';
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      ctx.fillStyle = it.col;
      if (it.dot) {
        ctx.beginPath(); ctx.arc(it.dot[0], it.dot[1], Math.max(0.6, it.r), 0, Math.PI * 2); ctx.fill();
        continue;
      }
      ctx.strokeStyle = it.col; ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(it.pts[0][0], it.pts[0][1]);
      for (let j = 1; j < it.pts.length; j++) ctx.lineTo(it.pts[j][0], it.pts[j][1]);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  };

  Viewer.prototype.destroy = function () {
    cancelAnimationFrame(this._raf);
    this._ro.disconnect();
    this.box.removeEventListener('pointerdown', this._down);
    this.box.removeEventListener('pointermove', this._move);
    this.box.removeEventListener('pointerup', this._up);
    this.box.removeEventListener('pointercancel', this._up);
    this.canvas.remove();
  };

  global.Mini3D = { Mesh: Mesh, Viewer: Viewer };
})(window);
