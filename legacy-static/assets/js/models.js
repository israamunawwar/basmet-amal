/*
 * Low-poly 3D models for the cards, in Basmet Amal's colours.
 */
(function (global) {
  'use strict';
  const M = global.Mini3D.Mesh;
  const C = {
    teal: '#4A9483', tealDark: '#2F7564', navy: '#284B62', lime: '#C4D474', limeDark: '#9DB44E',
    stone: '#F1E8D6', wall: '#FBF4E6', ground: '#DCE8E2', trunk: '#8A6A4A'
  };

  function ground(m) { return m.cyl(0, -0.25, 0, 3.6, 3.6, 0.25, 40, C.ground); }

  function mosque() {
    const m = new M();
    ground(m);
    m.box(0, 0, 0, 3.2, 1.7, 2.6, C.stone);                 // prayer hall
    m.cyl(0, 1.7, 0, 1.12, 1.08, 0.35, 24, C.stone);        // drum
    m.dome(0, 2.05, 0, 1.06, C.teal, 7, 24);                // main dome
    m.cyl(0, 3.08, 0, 0.04, 0.04, 0.5, 6, C.lime);          // finial
    m.sphere(0, 3.66, 0, 0.13, C.lime, 5, 8);
    [[-1.25, -0.95], [1.25, -0.95], [-1.25, 0.95], [1.25, 0.95]].forEach(p => {
      m.cyl(p[0], 1.7, p[1], 0.3, 0.3, 0.12, 12, C.stone);
      m.dome(p[0], 1.82, p[1], 0.28, C.teal, 4, 12);
    });
    // minaret
    m.cyl(2.15, 0, -1.05, 0.32, 0.26, 3.0, 14, C.stone);
    m.cyl(2.15, 2.95, -1.05, 0.44, 0.44, 0.14, 14, C.teal);
    m.cyl(2.15, 3.09, -1.05, 0.24, 0.2, 0.7, 14, C.stone);
    m.cone(2.15, 3.79, -1.05, 0.3, 0.75, 14, C.teal);
    m.sphere(2.15, 4.62, -1.05, 0.09, C.lime, 4, 8);
    // door + windows (front, back and sides)
    m.panel(0, 0, 1.305, 0.72, 1.05, C.navy, 'z');
    m.panel(0, 1.05, 1.305, 0.5, 0.22, C.navy, 'z');
    [-1.05, 1.05].forEach(x => { m.panel(x, 0.9, 1.305, 0.42, 0.62, C.navy, 'z'); m.panel(x, 0.9, -1.305, 0.42, 0.62, C.navy, '-z'); });
    [-0.7, 0.7].forEach(z => { m.panel(1.605, 0.9, z, 0.42, 0.62, C.navy, 'x'); m.panel(-1.605, 0.9, z, 0.42, 0.62, C.navy, '-x'); });
    return { mesh: m, target: [0, 1.9, 0], radius: 3.9 };
  }

  function orphanage() {
    const m = new M();
    ground(m);
    m.box(0, 0, 0, 3.4, 1.9, 2.2, C.wall);
    m.roof(0, 1.9, 0, 3.7, 1.2, 2.6, C.teal, C.wall);
    m.box(1.05, 2.2, -0.45, 0.32, 0.8, 0.32, C.stone);       // chimney
    m.panel(0, 0, 1.105, 0.72, 1.15, C.tealDark, 'z');        // door
    [-1.15, 1.15].forEach(x => {
      m.panel(x, 0.95, 1.105, 0.56, 0.56, C.lime, 'z');
      m.panel(x, 0.87, 1.11, 0.66, 0.08, C.navy, 'z');
      m.panel(x, 0.95, -1.105, 0.56, 0.56, C.lime, '-z');
    });
    [-0.5, 0.5].forEach(z => { m.panel(1.705, 1.0, z, 0.5, 0.5, C.lime, 'x'); m.panel(-1.705, 1.0, z, 0.5, 0.5, C.lime, '-x'); });
    // tree
    m.cyl(-2.55, 0, 0.9, 0.12, 0.09, 0.95, 8, C.trunk);
    m.sphere(-2.55, 1.45, 0.9, 0.6, C.limeDark, 5, 8);
    m.sphere(-2.3, 1.85, 0.65, 0.4, C.teal, 4, 7);
    // swing
    [0.5, 1.3].forEach(z => m.cyl(2.55, 0, z, 0.05, 0.05, 1.3, 6, C.navy));
    m.box(2.55, 1.28, 0.9, 0.1, 0.08, 0.9, C.navy);
    m.box(2.55, 0.45, 0.9, 0.42, 0.06, 0.28, C.lime);
    return { mesh: m, target: [0, 1.3, 0], radius: 3.5 };
  }

  function heart() {
    const m = new M();
    const pts = [];
    for (let i = 0; i < 48; i++) {
      const t = (i / 48) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      pts.push([x * 0.085, y * 0.085 + 2.1]);
    }
    m.extrude(pts.reverse(), 0.7, C.teal, C.tealDark);
    // two open hands (low-poly slabs) under the heart
    [-1, 1].forEach(s => {
      m.face([[s * 0.2, 0.55, 0.5], [s * 2.0, 1.35, 0.5], [s * 2.25, 0.95, 0.5], [s * 0.35, 0.1, 0.5]], C.lime, true);
      m.face([[s * 0.2, 0.55, -0.5], [s * 2.0, 1.35, -0.5], [s * 2.25, 0.95, -0.5], [s * 0.35, 0.1, -0.5]], C.lime, true);
      m.face([[s * 0.2, 0.55, 0.5], [s * 2.0, 1.35, 0.5], [s * 2.0, 1.35, -0.5], [s * 0.2, 0.55, -0.5]], C.limeDark, true);
      m.face([[s * 2.0, 1.35, 0.5], [s * 2.25, 0.95, 0.5], [s * 2.25, 0.95, -0.5], [s * 2.0, 1.35, -0.5]], C.limeDark, true);
    });
    return { mesh: m, target: [0, 1.6, 0], radius: 3.0, pitch: 0.15 };
  }

  // 500 dots on a sphere: one dot per child in the campaign
  function campaign() {
    const m = new M(), N = 500, R = 2.2;
    const a = [74, 148, 131], b = [196, 212, 116];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      const k = (y + 1) / 2;
      const col = '#' + [0, 1, 2].map(c => Math.round(a[c] + (b[c] - a[c]) * k).toString(16).padStart(2, '0')).join('');
      m.dot(Math.cos(th) * r * R, y * R + 1.5, Math.sin(th) * r * R, 0.075, col);
    }
    m.sphere(0, 1.5, 0, 0.85, C.teal, 8, 14);
    return { mesh: m, target: [0, 1.5, 0], radius: 2.8, pitch: 0.25 };
  }

  global.BasmaModels = { mosque: mosque, orphanage: orphanage, heart: heart, campaign: campaign };
})(window);
