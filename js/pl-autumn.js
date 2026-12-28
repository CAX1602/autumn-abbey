/* 四相机关库 · 秋相《沉钟院》6 机关（半淹修道院：铜钟阵、圣水闸室、墓穴回廊） */
(function (root) {
  'use strict';
  var Art = root.Art, Plib = root.Plib, U = root.PCommon;

  var BRASS = '#c99a4b', BRASS_L = '#f0cf7c', BONE = '#efe2c0', TEAL = '#4d857e', WATER = '#4db6c4';
  var STONE_D = '#1a211f', STONE = '#262c2a', STONE_L = '#34403b', RED = '#d8493a', GREEN = '#8ef0a0';

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function lcm2(a, b) { return Math.abs(a * b) / gcd(a, b); }
  function lcm3(a, b, c) { return lcm2(lcm2(a, b), c); }
  function resetBtnHtml() { return '<button class="btn icon-btn" data-act="reset" aria-label="reset">' + Art.viconSVG('reset', 28) + '</button>'; }
  function arrowPoly(cx, cy, dirIdx, size, color) {
    var ang = { 1: 0, 3: 90, 0: 180, 2: 270 }[dirIdx] || 0, s = (size || 20) / 24;
    return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + ang + ') scale(' + s.toFixed(3) + ')">' +
      '<polygon points="-9,-4 2,-4 2,-10 12,0 2,10 2,4 -9,4" fill="' + (color || BRASS_L) + '" stroke="#1a1207" stroke-width="2" stroke-linejoin="round"/></g>';
  }
  function arcArrow(cx, cy, r, a0, a1, color, width) {
    // angles in degrees, screen coords (y down); draws arc from a0 to a1 with arrowhead at a1
    function pt(a) { var rad = a * Math.PI / 180; return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r]; }
    var p0 = pt(a0), p1 = pt(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 1 : 0;
    var rad = a1 * Math.PI / 180, dirSign = a1 > a0 ? 1 : -1;
    var tx = -Math.sin(rad) * dirSign, ty = Math.cos(rad) * dirSign, nx = -ty, ny = tx;
    return '<path d="M ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' ' + sweep + ' ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="' + (width || 3.5) + '" stroke-linecap="round"/>' +
      '<polygon points="' + (p1[0] + tx * 11).toFixed(1) + ',' + (p1[1] + ty * 11).toFixed(1) + ' ' + (p1[0] - tx * 4 + nx * 7.5).toFixed(1) + ',' + (p1[1] - ty * 4 + ny * 7.5).toFixed(1) + ' ' + (p1[0] - tx * 4 - nx * 7.5).toFixed(1) + ',' + (p1[1] - ty * 4 - ny * 7.5).toFixed(1) + '" fill="' + color + '"/>';
  }
  // Bell icon: mode 'solid' (gold ringing), 'dark' (hollow + red cross), 'brass' (decor bronze bell)
  function bellSvg(cx, cy, size, mode) {
    var s = size / 32, g = '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + s.toFixed(3) + ')">';
    var fill = mode === 'solid' ? BRASS_L : (mode === 'brass' ? BRASS : '#1b2421');
    var stroke = mode === 'solid' ? '#2b1e0d' : (mode === 'brass' ? '#3a2812' : '#6d857b');
    g += '<path d="M -4 -20 A 4 4 0 1 1 4 -20" fill="none" stroke="' + (mode === 'dark' ? '#6d857b' : BRASS_L) + '" stroke-width="2.6"/>' +
      '<path d="M -13 10 C -13 2 -11 -4 -10 -10 C -9 -15 -5 -17 0 -17 C 5 -17 9 -15 10 -10 C 11 -4 13 2 13 10 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect x="-15" y="9" width="30" height="4.5" rx="2" fill="' + (mode === 'dark' ? '#26322d' : BRASS) + '" stroke="' + stroke + '" stroke-width="1.8"/>' +
      '<circle cx="0" cy="16" r="3" fill="' + (mode === 'dark' ? '#5b6d65' : '#8c5e22') + '"/>';
    if (mode === 'solid') {
      g += '<path d="M -19 -10 A 21 21 0 0 0 -19 4 M 19 -10 A 21 21 0 0 1 19 4" fill="none" stroke="' + GREEN + '" stroke-width="2.4" stroke-linecap="round"/>';
    } else if (mode === 'dark') {
      g += '<circle cx="11" cy="11" r="8.5" fill="#2b1512" stroke="' + RED + '" stroke-width="2"/>' +
        '<path d="M 7.5 7.5 L 14.5 14.5 M 14.5 7.5 L 7.5 14.5" stroke="#ff7a66" stroke-width="2.4" stroke-linecap="round"/>';
    }
    return g + '</g>';
  }

  // ======================================================================
  // 1. au_pend：三钟鸣谱（周期池 + 拍点轨道 + 3 位钟声目标印章，27 组合唯一解）
  // ======================================================================
  (function () {
    var TMAX = 48;
    var POOLS = [[8, 12, 16], [6, 9, 12], [4, 6, 8]]; // A 大钟、B 中钟、C 小钟
    var GOALS = [
      { g: 12, r: [false, true, true] },
      { g: 30, r: [false, false, false] },
      { g: 40, r: [false, false, true] },
      { g: 48, r: [true, true, true] }
    ];
    var TX0 = 124, TX1 = 668, TY = [166, 236, 306];
    function xOf(g) { return TX0 + (TX1 - TX0) * g / TMAX; }
    function periods(sel) { return [POOLS[0][sel[0]], POOLS[1][sel[1]], POOLS[2][sel[2]]]; }
    function matchesSel(sel) {
      var P = periods(sel);
      for (var k = 0; k < GOALS.length; k++) {
        for (var i = 0; i < 3; i++) if ((GOALS[k].g % P[i] === 0) !== GOALS[k].r[i]) return false;
      }
      return true;
    }
    var TARGET_SEL = (function () {
      var found = [];
      for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) for (var c = 0; c < 3; c++) {
        if (matchesSel([a, b, c])) found.push([a, b, c]);
      }
      return found.length === 1 ? found[0] : [2, 2, 0];
    })();
    function computeSteps(pz) {
      var out = [];
      for (var i = 0; i < 3; i++) {
        var n = (TARGET_SEL[i] - pz.sel[i] + 3) % 3;
        for (var k = 0; k < n; k++) out.push({ action: 'sel', idx: i });
      }
      return out;
    }
    U.wrapPuzzle('au_pend', {
      title: '三钟谱',
      init: function () { return { sel: [0, 0, 0] }; },
      isSolved: function (pz) { return matchesSel(pz.sel); },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.sel = [0, 0, 0]; return { ok: true }; }
        if (action === 'sel') {
          idx = parseInt(idx, 10);
          if (idx >= 0 && idx < 3) { pz.sel[idx] = (pz.sel[idx] + 1) % 3; return { ok: true }; }
          return { ok: false };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '三条时间轨道分别记录大钟 A、中钟 B、小钟 C 的敲响拍点（金点处敲响）。转动下方三个档位盘改变各钟周期，让 4 个金色印章列上的「响/不响」图案与轨道金点完全一致。';
        if (tier === 2) return '印章里实心金钟表示该拍敲响（格子号能被该钟周期整除），暗钟红叉表示该拍不响。每口钟有 3 档周期写在钟旁，格号 12、30、40、48 正上方的印章框与下方轨道格一一对齐。';
        var names = ['A 大钟', 'B 中钟', 'C 小钟'], parts = [];
        for (var i = 0; i < 3; i++) {
          var clicks = (TARGET_SEL[i] - pz.sel[i] + 3) % 3;
          if (clicks > 0) parts.push(names[i] + '的档位盘点 ' + clicks + ' 次（周期调到 ' + POOLS[i][TARGET_SEL[i]] + '）');
        }
        return parts.length ? '目标档位唯一：' + parts.join('；') + '。' : '三钟已与目标谱吻合。';
      },
      render: function (pz) {
        var o = '', P = periods(pz.sel), lcmV = lcm3(P[0], P[1], P[2]), matched = 0;
        o += '<rect x="4" y="4" width="712" height="412" rx="12" fill="' + STONE + '" stroke="#6d5732" stroke-width="3"/>';
        for (var k = 0; k < GOALS.length; k++) {
          var G = GOALS[k], cx = xOf(G.g), x0 = cx - 38, y0 = 14, ok = true;
          for (var j = 0; j < 3; j++) if ((G.g % P[j] === 0) !== G.r[j]) ok = false;
          if (ok) matched++;
          o += '<rect x="' + (cx - 5.7).toFixed(2) + '" y="114" width="11.4" height="218" fill="' + BRASS_L + '" opacity="' + (ok ? '.24' : '.1') + '"/>';
          o += '<line x1="' + cx.toFixed(2) + '" y1="114" x2="' + cx.toFixed(2) + '" y2="334" stroke="' + BRASS + '" stroke-width="1.8" stroke-dasharray="5 4" opacity=".75"/>';
          o += '<rect x="' + x0.toFixed(2) + '" y="' + y0 + '" width="76" height="100" rx="9" fill="#24221a" stroke="' + (ok ? GREEN : BRASS) + '" stroke-width="' + (ok ? 3.2 : 2.4) + '"/>';
          o += Art.txt(cx, y0 + 27, String(G.g), 22, BRASS_L, 'font-weight="bold"');
          if (ok) o += Art.vicon('check', cx + 27, y0 + 14, 17);
          for (var i = 0; i < 3; i++) {
            var bx = cx + (i - 1) * 24;
            o += Art.txt(bx, y0 + 46, 'ABC'[i], 11, '#cbbd9c', 'font-weight="bold"');
            o += bellSvg(bx, y0 + 73, 23, G.r[i] ? 'solid' : 'dark');
          }
        }
        // Three tracks
        var sizes = [46, 36, 27];
        for (var i = 0; i < 3; i++) {
          var ty = TY[i];
          o += '<rect x="' + (TX0 - 8) + '" y="' + (ty - 26) + '" width="' + (TX1 - TX0 + 16) + '" height="52" rx="6" fill="#141c19" stroke="' + (i === 0 ? BRASS : '#4e635b') + '" stroke-width="1.6"/>';
          for (var g = 0; g <= TMAX; g++) {
            var x = xOf(g), major = g % 6 === 0;
            o += '<line x1="' + x.toFixed(2) + '" y1="' + (ty - (major ? 23 : 14)) + '" x2="' + x.toFixed(2) + '" y2="' + (ty + (major ? 23 : 14)) + '" stroke="' + (major ? '#4d655c' : '#2c3d36') + '" stroke-width="' + (major ? 1.6 : 1) + '"/>';
          }
          o += bellSvg(48, ty, sizes[i], 'brass');
          o += Art.txt(16, ty + 6, 'ABC'[i], 16, BRASS_L, 'font-weight="bold"');
          o += Art.txt(95, ty + 7, String(P[i]), 21, BRASS_L, 'font-weight="bold"');
          for (var beat = 0; beat <= TMAX; beat += P[i]) {
            var bx2 = xOf(beat);
            o += '<circle cx="' + bx2.toFixed(2) + '" cy="' + ty + '" r="6.8" fill="' + BRASS_L + '" stroke="#5c4218" stroke-width="2"/><circle cx="' + bx2.toFixed(2) + '" cy="' + ty + '" r="2.4" fill="#fff4cc"/>';
          }
        }
        // Bottom dial buttons + LCM plaque
        for (var d = 0; d < 3; d++) {
          var dx = 120 + d * 134, by = 350;
          o += '<g class="pz-tile" data-act="sel" data-idx="' + d + '">' +
            '<rect class="pz-bg" x="' + dx + '" y="' + by + '" width="128" height="54" rx="9" fill="#26322d" stroke="' + BRASS + '" stroke-width="2.5"/>' +
            '<circle cx="' + (dx + 21) + '" cy="' + (by + 27) + '" r="14" fill="#18211e" stroke="' + BRASS_L + '" stroke-width="2.4"/>';
          for (var t = 0; t < 3; t++) {
            var ang = (-90 + t * 120) * Math.PI / 180, on = pz.sel[d] === t;
            o += '<circle cx="' + (dx + 21 + Math.cos(ang) * 7.8).toFixed(1) + '" cy="' + (by + 27 + Math.sin(ang) * 7.8).toFixed(1) + '" r="' + (on ? 3.8 : 2.2) + '" fill="' + (on ? BRASS_L : '#5d7068') + '"/>';
          }
          o += Art.txt(dx + 67, by + 35, 'ABC'[d] + ':' + P[d], 20, BRASS_L, 'font-weight="bold"');
          o += arcArrow(dx + 109, by + 27, 11, -215, 35, '#9fb3aa', 2.4);
          o += '</g>';
        }
        // Vertical guide lines on top of tracks + major beat labels with halo
        for (var gk = 0; gk < GOALS.length; gk++) {
          var gxL = xOf(GOALS[gk].g);
          o += '<line x1="' + gxL.toFixed(2) + '" y1="114" x2="' + gxL.toFixed(2) + '" y2="332" stroke="' + BRASS_L + '" stroke-width="1.8" stroke-dasharray="4 4" opacity=".55"/>';
        }
        for (var m = 0; m <= TMAX; m += 6) o += Art.txt(xOf(m), 135, String(m), 11, '#c4d6ce', 'font-weight="bold" paint-order="stroke" stroke="#141c19" stroke-width="3.5"');
        o += '<rect x="528" y="350" width="176" height="54" rx="9" fill="#24221a" stroke="' + BRASS + '" stroke-width="2.5"/>';
        // small gold gear icon
        var gx = 556, gy = 377, gear = '<g transform="translate(' + gx + ',' + gy + ')">';
        for (var q = 0; q < 8; q++) gear += '<rect x="-2.5" y="-17" width="5" height="6" fill="' + BRASS_L + '" transform="rotate(' + (q * 45) + ')"/>';
        gear += '<circle r="12" fill="' + BRASS + '" stroke="#2b1e0d" stroke-width="2"/><circle r="4.5" fill="' + STONE_D + '"/></g>';
        o += gear + Art.txt(634, gy + 8, 'LCM ' + lcmV, 21, BRASS_L, 'font-weight="bold"');
        var st = isSolvedState(pz) ? Art.vicon('check', 210, 22, 26) : Art.txt(195, 29, P[0] + ' / ' + P[1] + ' / ' + P[2], 21, BRASS_L, 'font-weight="bold"');
        st += Art.txt(310, 29, matched + ' / 4', 20, matched === 4 ? GREEN : '#cbbd9c', 'font-weight="bold"');
        return Art.svgWrap('0 0 720 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHtml(), false);
      }
    });
    function isSolvedState(pz) { return matchesSel(pz.sel); }
  })();

  // ======================================================================
  // 2. au_orbit：双轨星环（内6+外6，3 纹各 4 珠，5 按钮，全图反向 BFS 距离表）
  // ======================================================================
  (function () {
    var TGT_IN = [2, 2, 2, 0, 0, 2], TGT_OUT = [0, 1, 1, 1, 1, 0];
    var INIT_IN = [1, 0, 1, 1, 1, 0], INIT_OUT = [2, 2, 2, 0, 0, 2];
    var ACTS = ['inL', 'inR', 'outL', 'outR', 'swap'];
    var INV = [1, 0, 3, 2, 4];
    var POW3 = [1]; for (var i = 1; i <= 12; i++) POW3.push(POW3[i - 1] * 3);
    function encode(arr) { var c = 0; for (var i = 0; i < 12; i++) c += arr[i] * POW3[i]; return c; }
    function applyAct(arr, ai) {
      var out = arr.slice(), k;
      if (ai === 0) { for (k = 0; k < 6; k++) out[k] = arr[(k + 1) % 6]; }
      else if (ai === 1) { for (k = 0; k < 6; k++) out[k] = arr[(k + 5) % 6]; }
      else if (ai === 2) { for (k = 0; k < 6; k++) out[6 + k] = arr[6 + (k + 1) % 6]; }
      else if (ai === 3) { for (k = 0; k < 6; k++) out[6 + k] = arr[6 + (k + 5) % 6]; }
      else if (ai === 4) { var t = out[0]; out[0] = out[6]; out[6] = t; }
      return out;
    }
    var cache = null;
    function ensureTable() {
      if (cache) return cache;
      var N3 = POW3[12], dist = new Int16Array(N3).fill(-1), nextA = new Int8Array(N3).fill(-1);
      var sc = encode(TGT_IN.concat(TGT_OUT));
      dist[sc] = 0;
      var q = new Int32Array(N3); q[0] = sc;
      var head = 0, tail = 1, buf = new Array(12), i;
      while (head < tail) {
        var cc = q[head++], tmp = cc;
        for (i = 0; i < 12; i++) { buf[i] = tmp % 3; tmp = (tmp / 3) | 0; }
        var nd = dist[cc] + 1;
        for (var a = 0; a < 5; a++) {
          var pc = encode(applyAct(buf, INV[a]));
          if (dist[pc] !== -1) continue;
          dist[pc] = nd; nextA[pc] = a; q[tail++] = pc;
        }
      }
      cache = { dist: dist, nextA: nextA, count: tail };
      return cache;
    }
    function computeSteps(pz) {
      var t = ensureTable(), cur = pz.inner.concat(pz.outer), out = [], guard = 0;
      while (guard++ < 80) {
        var code = encode(cur), d = t.dist[code];
        if (d <= 0) break;
        var a = t.nextA[code];
        if (a < 0) break;
        out.push({ action: ACTS[a] });
        cur = applyAct(cur, a);
      }
      return out;
    }
    function matchedCount(pz) {
      var m = 0;
      for (var k = 0; k < 6; k++) {
        if (pz.inner[k] === TGT_IN[k]) m++;
        if (pz.outer[k] === TGT_OUT[k]) m++;
      }
      return m;
    }
    function isWin(pz) {
      for (var k = 0; k < 6; k++) if (pz.inner[k] !== TGT_IN[k] || pz.outer[k] !== TGT_OUT[k]) return false;
      return true;
    }
    // Symbol motifs (drawn centered at 0,0; scale via r)
    function motifSvg(type, r, cx, cy) {
      var s = (r || 14) / 14, g = '<g transform="translate(' + (cx || 0).toFixed(1) + ',' + (cy || 0).toFixed(1) + ') scale(' + s.toFixed(3) + ')">';
      if (type === 0) {
        g += '<polygon points="0,-12 11,8 -11,8" fill="#d8493a" stroke="#2a0e0a" stroke-width="2" stroke-linejoin="round"/>' +
          '<polygon points="0,-4 4.5,4 -4.5,4" fill="#ffd7cc"/>';
      } else if (type === 1) {
        g += '<circle cx="0" cy="0" r="6.5" fill="#f0cf7c" stroke="#3a2810" stroke-width="2"/>';
        for (var i = 0; i < 8; i++) {
          var a = i * 45 * Math.PI / 180;
          g += '<line x1="' + (Math.cos(a) * 9).toFixed(1) + '" y1="' + (Math.sin(a) * 9).toFixed(1) + '" x2="' + (Math.cos(a) * 12.5).toFixed(1) + '" y2="' + (Math.sin(a) * 12.5).toFixed(1) + '" stroke="#f0cf7c" stroke-width="2.4" stroke-linecap="round"/>';
        }
      } else {
        g += '<g fill="none" stroke="#4db6c4" stroke-width="2.8" stroke-linecap="round">' +
          '<path d="M -11 -7 Q -5.5 -12 0 -7 T 11 -7"/><path d="M -11 0 Q -5.5 -5 0 0 T 11 0"/><path d="M -11 7 Q -5.5 2 0 7 T 11 7"/></g>';
      }
      return g + '</g>';
    }
    function beadSvg(type, x, y, r) {
      return '<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + r + '" fill="#141d1a" stroke="#c99a4b" stroke-width="2.6"/>' +
        '<circle cx="' + x.toFixed(2) + '" cy="' + y.toFixed(2) + '" r="' + (r - 3.5) + '" fill="#1e2a26" stroke="#3a4d45" stroke-width="1"/>' +
        motifSvg(type, r * 0.72, x, y);
    }
    function sectorPath(cx, cy, r0, r1, a0, a1) {
      var r0d = a0 * Math.PI / 180, r1d = a1 * Math.PI / 180;
      function p(r, a) { return (cx + Math.cos(a * Math.PI / 180) * r).toFixed(2) + ',' + (cy + Math.sin(a * Math.PI / 180) * r).toFixed(2); }
      return 'M ' + p(r1, a0) + ' A ' + r1 + ' ' + r1 + ' 0 0 1 ' + p(r1, a1) + ' L ' + p(r0, a1) + ' A ' + r0 + ' ' + r0 + ' 0 0 0 ' + p(r0, a0) + ' Z';
    }
    function rotBtnContent(kind, cx, cy) {
      var inner = kind === 'inL' || kind === 'inR', cw = kind === 'inR' || kind === 'outR';
      var rIn = 13, rOut = 25;
      var g = '<circle cx="' + cx + '" cy="' + cy + '" r="' + rOut + '" fill="none" stroke="' + (inner ? '#4d635a' : BRASS_L) + '" stroke-width="' + (inner ? 2 : 3.5) + '"/>';
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rIn + '" fill="none" stroke="' + (inner ? BRASS_L : '#4d635a') + '" stroke-width="' + (inner ? 3.5 : 2) + '"/>';
      var rm = inner ? rIn : rOut;
      for (var k = 0; k < 6; k++) {
        var a = (-90 + k * 60) * Math.PI / 180;
        g += '<circle cx="' + (cx + Math.cos(a) * rm).toFixed(1) + '" cy="' + (cy + Math.sin(a) * rm).toFixed(1) + '" r="' + (inner ? 2.6 : 3.2) + '" fill="' + (inner ? BRASS_L : '#ffe3a0') + '"/>';
      }
      // Bold top arc arrow: inL/outL sweep counter-clockwise (arrow left), inR/outR clockwise (arrow right)
      g += cw ? arcArrow(cx, cy, 37, -155, -25, '#8ef0a0', 4) : arcArrow(cx, cy, 37, -25, -155, '#8ef0a0', 4);
      return g;
    }
    U.wrapPuzzle('au_orbit', {
      title: '星环盘',
      init: function () { return { inner: INIT_IN.slice(), outer: INIT_OUT.slice() }; },
      isSolved: isWin,
      act: function (pz, action) {
        if (action === 'reset') { pz.inner = INIT_IN.slice(); pz.outer = INIT_OUT.slice(); return { ok: true }; }
        var ai = ACTS.indexOf(action);
        if (ai < 0) return { ok: true };
        var next = applyAct(pz.inner.concat(pz.outer), ai);
        pz.inner = next.slice(0, 6); pz.outer = next.slice(6);
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '内圈与外圈各有 6 颗纹样石珠（红三角、金日轮、青水波各 4 颗）。让每颗珠子转到与它同纹样的目标符号扇区：内圈对内外环隔板上的目标符号，外圈对最外圈目标带上的目标符号。';
        if (tier === 2) return '右侧 4 个圆钮分别让内圈或外圈逆时针、顺时针转一格；最下方大钮交换正上方 12 点钟金框里的内外两颗顶珠。珠子本身不换圈，只有顶槽交换能跨圈！';
        var steps = computeSteps(pz), map = { inL: '内圈↺', inR: '内圈↻', outL: '外圈↺', outR: '外圈↻', swap: '顶槽交换' };
        if (!steps.length) return '所有星纹已归位。';
        return '最少 ' + steps.length + ' 步，依次点击：' + steps.map(function (x) { return map[x.action]; }).join(' → ');
      },
      render: function (pz) {
        var o = '', CX = 248, CY = 212, R_IN = 62, R_OUT = 134;
        o += '<rect x="4" y="4" width="752" height="416" rx="12" fill="' + STONE + '" stroke="#6d5732" stroke-width="3"/>';
        // Stone plate backing
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="186" fill="#161f1c" stroke="#8c6b35" stroke-width="3.5"/>';
        // Inner target band r=83..110, outer target band r=157..184
        for (var k = 0; k < 6; k++) {
          var a0 = -90 + k * 60 - 29, a1 = -90 + k * 60 + 29, amid = -90 + k * 60;
          var mIn = pz.inner[k] === TGT_IN[k], mOut = pz.outer[k] === TGT_OUT[k];
          o += '<path d="' + sectorPath(CX, CY, 83, 110, a0, a1) + '" fill="' + (mIn ? '#1f3b2c' : '#24322d') + '" stroke="' + (mIn ? GREEN : TEAL) + '" stroke-width="' + (mIn ? 2.4 : 1.8) + '"/>';
          var xin = CX + Math.cos(amid * Math.PI / 180) * 96.5, yin = CY + Math.sin(amid * Math.PI / 180) * 96.5;
          o += motifSvg(TGT_IN[k], 10.5, xin, yin);
          o += '<path d="' + sectorPath(CX, CY, 157, 184, a0, a1) + '" fill="' + (mOut ? '#1f3b2c' : '#2c261a') + '" stroke="' + (mOut ? GREEN : BRASS) + '" stroke-width="' + (mOut ? 2.4 : 1.8) + '"/>';
          var xout = CX + Math.cos(amid * Math.PI / 180) * 170.5, yout = CY + Math.sin(amid * Math.PI / 180) * 170.5;
          o += motifSvg(TGT_OUT[k], 11, xout, yout);
        }
        // Ring tracks & socket circles
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R_IN + '" fill="none" stroke="#3d4f48" stroke-width="40"/>';
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="' + R_OUT + '" fill="none" stroke="#3d4f48" stroke-width="40"/>';
        for (var s = 0; s < 6; s++) {
          var a = (-90 + s * 60) * Math.PI / 180;
          o += '<circle cx="' + (CX + Math.cos(a) * R_IN).toFixed(1) + '" cy="' + (CY + Math.sin(a) * R_IN).toFixed(1) + '" r="20.5" fill="#101816" stroke="#5d4b2b" stroke-width="1.5"/>';
          o += '<circle cx="' + (CX + Math.cos(a) * R_OUT).toFixed(1) + '" cy="' + (CY + Math.sin(a) * R_OUT).toFixed(1) + '" r="20.5" fill="#101816" stroke="#5d4b2b" stroke-width="1.5"/>';
        }
        // Center rose boss
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="24" fill="#1d2824" stroke="' + BRASS + '" stroke-width="2.5"/><circle cx="' + CX + '" cy="' + CY + '" r="9" fill="' + BRASS + '"/>';
        // Top 12 o'clock swap window gold brackets around inner 0 and outer 0
        o += '<path d="M ' + (CX - 27) + ' ' + (CY - 40) + ' L ' + (CX - 27) + ' ' + (CY - 158) + ' L ' + (CX - 14) + ' ' + (CY - 158) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M ' + (CX + 27) + ' ' + (CY - 40) + ' L ' + (CX + 27) + ' ' + (CY - 158) + ' L ' + (CX + 14) + ' ' + (CY - 158) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M ' + (CX - 27) + ' ' + (CY - 84) + ' L ' + (CX - 34) + ' ' + (CY - 96) + ' M ' + (CX - 27) + ' ' + (CY - 108) + ' L ' + (CX - 34) + ' ' + (CY - 96) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="2.5"/>';
        // Beads on top
        for (var j = 0; j < 6; j++) {
          var aj = (-90 + j * 60) * Math.PI / 180;
          o += beadSvg(pz.inner[j], CX + Math.cos(aj) * R_IN, CY + Math.sin(aj) * R_IN, 19);
          o += beadSvg(pz.outer[j], CX + Math.cos(aj) * R_OUT, CY + Math.sin(aj) * R_OUT, 19);
        }
        // Right control panel: 3 motif legend + 4 rotation buttons + swap button
        o += '<rect x="458" y="20" width="288" height="384" rx="12" fill="#1d2623" stroke="#8c6b35" stroke-width="3"/>';
        for (var t = 0; t < 3; t++) o += beadSvg(t, 520 + t * 82, 56, 19);
        function rbtn(act, x, y, kind) {
          return '<g class="pz-tile" data-act="' + act + '"><rect class="pz-bg" x="' + x + '" y="' + y + '" width="124" height="98" rx="10" fill="#26322d" stroke="' + BRASS + '" stroke-width="2.5"/>' + rotBtnContent(kind, x + 62, y + 49) + '</g>';
        }
        o += rbtn('inL', 472, 90, 'inL') + rbtn('inR', 608, 90, 'inR') +
          rbtn('outL', 472, 198, 'outL') + rbtn('outR', 608, 198, 'outR');
        // Swap button
        var sx = 472, sy = 308;
        o += '<g class="pz-tile" data-act="swap"><rect class="pz-bg" x="' + sx + '" y="' + sy + '" width="260" height="84" rx="10" fill="#2c2a1d" stroke="' + BRASS_L + '" stroke-width="3"/>' +
          beadSvg(0, sx + 74, sy + 25, 13) + beadSvg(2, sx + 186, sy + 59, 13) +
          '<path d="M ' + (sx + 112) + ' ' + (sy + 25) + ' L ' + (sx + 150) + ' ' + (sy + 25) + ' M ' + (sx + 142) + ' ' + (sy + 18) + ' L ' + (sx + 150) + ' ' + (sy + 25) + ' L ' + (sx + 142) + ' ' + (sy + 32) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M ' + (sx + 148) + ' ' + (sy + 59) + ' L ' + (sx + 110) + ' ' + (sy + 59) + ' M ' + (sx + 118) + ' ' + (sy + 52) + ' L ' + (sx + 110) + ' ' + (sy + 59) + ' L ' + (sx + 118) + ' ' + (sy + 66) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</g>';
        var m = matchedCount(pz);
        var st = isWin(pz) ? Art.vicon('check', 225, 22, 26) : Art.vicon('sun', 185, 22, 22) + Art.txt(255, 29, m + ' / 12', 21, m === 12 ? GREEN : BRASS_L, 'font-weight="bold"');
        return Art.svgWrap('0 0 760 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHtml(), false);
      }
    });
  })();

  // ======================================================================
  // 3. au_water：圣水虹闸（3 槽容量 8，A→B ½、B→C ½、C→A ½、圣泉注 A +3）
  // ======================================================================
  (function () {
    var CAP = 8, INIT = [8, 0, 0], TARGET = [3, 1, 6];
    function wStep(lv, v) {
      var a = lv[0], b = lv[1], c = lv[2], m;
      if (v === 0) { m = Math.min(Math.floor(a / 2), CAP - b); if (m <= 0) return null; return [a - m, b + m, c]; }
      if (v === 1) { m = Math.min(Math.floor(b / 2), CAP - c); if (m <= 0) return null; return [a, b - m, c + m]; }
      if (v === 2) { m = Math.min(Math.floor(c / 2), CAP - a); if (m <= 0) return null; return [a + m, b, c - m]; }
      if (v === 3) { if (a >= CAP) return null; return [Math.min(CAP, a + 3), b, c]; }
      return null;
    }
    function keyW(lv) { return (lv[0] * 9 + lv[1]) * 9 + lv[2]; }
    function bfsWater(start) {
      var seen = new Uint8Array(729), q = [start.slice()], prev = [-1], stepOf = [-1], head = 0;
      seen[keyW(start)] = 1;
      while (head < q.length && head < 2000) {
        var cur = q[head];
        if (cur[0] === TARGET[0] && cur[1] === TARGET[1] && cur[2] === TARGET[2]) {
          var seq = [], idx = head;
          while (prev[idx] !== -1) { seq.unshift(stepOf[idx]); idx = prev[idx]; }
          return seq.map(function (v) { return { action: 'valve', idx: v }; });
        }
        for (var v = 0; v < 4; v++) {
          var nx = wStep(cur, v);
          if (!nx) continue;
          var k = keyW(nx);
          if (seen[k]) continue;
          seen[k] = 1; prev.push(head); stepOf.push(v); q.push(nx);
        }
        head++;
      }
      return null;
    }
    var initStepsCache = null;
    function computeWater(pz) {
      var s = bfsWater(pz.lv);
      if (s) return s;
      if (!initStepsCache) initStepsCache = bfsWater(INIT) || [];
      return [{ action: 'reset' }].concat(initStepsCache);
    }
    function lotusSvg(x, y) {
      return '<path d="M ' + (x - 24) + ' ' + y + ' Q ' + (x - 16) + ' ' + (y - 16) + ' ' + x + ' ' + (y - 7) + ' Q ' + (x + 16) + ' ' + (y - 16) + ' ' + (x + 24) + ' ' + y + ' Z" fill="' + BRASS + '" stroke="#2b1e0d" stroke-width="2"/>' +
        '<path d="M ' + (x - 13) + ' ' + (y - 2) + ' Q ' + x + ' ' + (y - 20) + ' ' + (x + 13) + ' ' + (y - 2) + ' Z" fill="' + BRASS_L + '" stroke="#2b1e0d" stroke-width="1.8"/>' +
        '<ellipse cx="' + x + '" cy="' + (y + 3) + '" rx="22" ry="4" fill="#8c6b35" stroke="#2b1e0d" stroke-width="1.5"/>';
    }
    function lampSvg(x, y) {
      return '<path d="M ' + x + ' ' + (y - 18) + ' L ' + x + ' ' + (y - 10) + '" stroke="#8c6b35" stroke-width="2.5"/>' +
        '<path d="M ' + (x - 11) + ' ' + (y - 4) + ' L ' + (x + 11) + ' ' + (y - 4) + ' L ' + (x + 8) + ' ' + (y + 10) + ' L ' + (x - 8) + ' ' + (y + 10) + ' Z" fill="' + BRASS_L + '" stroke="#2b1e0d" stroke-width="2"/>' +
        '<circle cx="' + x + '" cy="' + (y + 3) + '" r="3.2" fill="#3a2810"/><circle cx="' + (x - 4) + '" cy="' + (y + 3) + '" r="1.5" fill="#3a2810"/><circle cx="' + (x + 4) + '" cy="' + (y + 3) + '" r="1.5" fill="#3a2810"/>';
    }
    U.wrapPuzzle('au_water', {
      title: '圣水闸',
      init: function () { return { lv: INIT.slice() }; },
      isSolved: function (pz) { return pz.lv[0] === TARGET[0] && pz.lv[1] === TARGET[1] && pz.lv[2] === TARGET[2]; },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.lv = INIT.slice(); return { ok: true }; }
        if (action === 'valve') {
          var v = parseInt(idx, 10);
          if (v >= 0 && v < 4) {
            var nx = wStep(pz.lv, v);
            if (!nx) return { ok: false };
            pz.lv = nx;
            return { ok: true };
          }
          return { ok: false };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeWater(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '调节三座石槽 A、B、C 的水位，使水面铜莲浮台分别停到对应虚线目标水位（0–8 刻度，到达会亮绿勾）。右侧 4 个手轮阀门控制取水与注水。';
        if (tier === 2) return '按按钮角标编号：1 号从 A 抽一半（向下取整）倒给 B，2 号从 B 抽一半倒给 C，3 号从 C 抽一半倒回 A；目标槽满 8 就装不下（前三个阀不改变总水量）。4 号向 A 灌水最多加 3、但 A 到 8 就满，多灌的水会从 A 顶部的溢流口排掉——只有让 A 满溢才能减少「进水量」，把总量从 8 调到目标总量 10。';
        var steps = computeWater(pz), names = ['1(A半→B)', '2(B半→C)', '3(C半→A)', '4(泉注A+3)'], seq = [], hasReset = false;
        for (var i = 0; i < steps.length; i++) {
          if (steps[i].action === 'reset') hasReset = true;
          else seq.push(names[steps[i].idx]);
        }
        if (!seq.length && !hasReset) return '水位已到达目标。';
        return (hasReset ? '当前局面无法直接到位：先点 ↻ 重置，再' : '依次') + '按右侧阀门编号操作：' + seq.join(' → ');
      },
      render: function (pz) {
        var o = '', xs = [48, 206, 364], W = 86, Y_BOT = 326, UH = 32, Y_TOP = Y_BOT - 8 * UH;
        o += '<rect x="4" y="4" width="732" height="412" rx="12" fill="' + STONE + '" stroke="#6d5732" stroke-width="3"/>';
        // Overhead beam & lamps
        o += '<rect x="20" y="14" width="474" height="14" rx="3" fill="#3d2f1d" stroke="' + BRASS + '" stroke-width="2"/>';
        for (var i = 0; i < 3; i++) {
          var x = xs[i], cx = x + W / 2, lv = pz.lv[i], ySurf = Y_BOT - lv * UH, yT = Y_BOT - TARGET[i] * UH, hit = lv === TARGET[i];
          // Tick scale left of tank
          for (var u = 0; u <= CAP; u++) {
            var yu = Y_BOT - u * UH;
            o += '<line x1="' + (x - (u % 2 === 0 ? 9 : 5)) + '" y1="' + yu + '" x2="' + (x - 1) + '" y2="' + yu + '" stroke="#9fb3aa" stroke-width="1.6"/>';
            if (u % 2 === 0 || u === 8) o += Art.txt(x - 19, yu + 4, String(u), 11, u === TARGET[i] ? BRASS_L : '#8fa89d');
          }
          // Stone tank body & inner dark well
          o += '<rect x="' + (x - 8) + '" y="' + (Y_TOP - 8) + '" width="' + (W + 16) + '" height="' + (Y_BOT - Y_TOP + 20) + '" rx="6" fill="#303b36" stroke="' + (hit ? GREEN : '#6d5732') + '" stroke-width="3"/>';
          o += '<rect x="' + x + '" y="' + Y_TOP + '" width="' + W + '" height="' + (Y_BOT - Y_TOP) + '" fill="#101a1b"/>';
          // Water body
          if (lv > 0) {
            o += '<rect x="' + (x + 2) + '" y="' + ySurf + '" width="' + (W - 4) + '" height="' + (Y_BOT - ySurf) + '" fill="' + WATER + '" opacity=".58"/>';
            o += '<path d="M ' + (x + 2) + ' ' + ySurf + ' Q ' + (x + 12) + ' ' + (ySurf - 4) + ' ' + (x + 22) + ' ' + ySurf + ' T ' + (x + 42) + ' ' + ySurf + ' T ' + (x + 62) + ' ' + ySurf + ' T ' + (x + 84) + ' ' + ySurf + '" fill="none" stroke="#9beeff" stroke-width="2.5"/>';
          }
          // Glass highlight
          o += '<rect x="' + (x + 7) + '" y="' + (Y_TOP + 6) + '" width="6" height="' + (Y_BOT - Y_TOP - 14) + '" fill="#e8fff8" opacity=".12"/>';
          // Target level dashed line + right marker plaque
          o += '<line x1="' + (x - 4) + '" y1="' + yT + '" x2="' + (x + W + 6) + '" y2="' + yT + '" stroke="' + (hit ? GREEN : BRASS_L) + '" stroke-width="2.4" stroke-dasharray="6 4"/>';
          o += '<rect x="' + (x + W + 6) + '" y="' + (yT - 13) + '" width="36" height="26" rx="5" fill="' + (hit ? '#1f3d2b' : '#2b2418') + '" stroke="' + (hit ? GREEN : BRASS) + '" stroke-width="2"/>';
          o += Art.txt(x + W + 24, yT + 6, String(TARGET[i]), 16, hit ? GREEN : BRASS_L, 'font-weight="bold"');
          if (hit) o += Art.vicon('check', x + W + 50, yT, 20);
          // Lotus float on surface
          o += lotusSvg(cx, ySurf);
          // Hanging lamp above tank
          o += lampSvg(cx, 52);
          // Bottom label A/B/C and level number
          o += Art.txt(cx - 16, 370, 'ABC'[i], 22, BRASS_L, 'font-weight="bold"');
          o += Art.txt(cx + 16, 370, String(lv), 24, hit ? GREEN : BONE, 'font-weight="bold"');
        }
        // A 槽顶部溢流小水口与溢出小水滴（纯装饰图形，提示满 8 会外溢）
        o += '<path d="M ' + (xs[0] + W + 2) + ' ' + (Y_TOP - 4) + ' L ' + (xs[0] + W + 16) + ' ' + (Y_TOP - 4) + ' L ' + (xs[0] + W + 16) + ' ' + (Y_TOP + 3) + '" fill="none" stroke="' + BRASS + '" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M ' + (xs[0] + W + 16) + ' ' + (Y_TOP + 7) + ' C ' + (xs[0] + W + 21) + ' ' + (Y_TOP + 14) + ' ' + (xs[0] + W + 11) + ' ' + (Y_TOP + 14) + ' ' + (xs[0] + W + 16) + ' ' + (Y_TOP + 7) + ' Z" fill="' + WATER + '"/>';
        // Right valve panel
        o += '<rect x="508" y="12" width="222" height="394" rx="12" fill="#1d2623" stroke="#8c6b35" stroke-width="3"/>';
        var bys = [22, 118, 214, 310];
        for (var v = 0; v < 4; v++) {
          var bx = 516, by = bys[v];
          o += '<g class="pz-tile" data-act="valve" data-idx="' + v + '">' +
            '<rect class="pz-bg" x="' + bx + '" y="' + by + '" width="206" height="86" rx="10" fill="#26322d" stroke="' + BRASS + '" stroke-width="2.5"/>';
          // Handwheel
          var wx = bx + 36, wy = by + 43;
          o += '<circle cx="' + wx + '" cy="' + wy + '" r="25" fill="#1a231f" stroke="' + BRASS + '" stroke-width="4.5"/>';
          for (var sp = 0; sp < 6; sp++) {
            var ang = sp * 60 * Math.PI / 180;
            o += '<line x1="' + wx + '" y1="' + wy + '" x2="' + (wx + Math.cos(ang) * 24).toFixed(1) + '" y2="' + (wy + Math.sin(ang) * 24).toFixed(1) + '" stroke="' + BRASS_L + '" stroke-width="2.6"/>';
          }
          o += '<circle cx="' + wx + '" cy="' + wy + '" r="6.5" fill="' + BRASS_L + '" stroke="#2b1e0d" stroke-width="2"/>';
          // Mini tank bars A,B,C
          var mx = [bx + 98, bx + 136, bx + 174], top = by + 36, bh = 32;
          for (var m = 0; m < 3; m++) {
            var involved = v === 3 ? (m === 0) : (v === 0 ? (m < 2) : (v === 1 ? (m >= 1) : (m === 0 || m === 2)));
            o += '<rect x="' + (mx[m] - 10) + '" y="' + top + '" width="20" height="' + bh + '" rx="2" fill="#131d1b" stroke="' + (involved ? BRASS_L : '#556861') + '" stroke-width="1.8"/>';
            if (v !== 3 && m === (v === 0 ? 0 : v === 1 ? 1 : 2)) o += '<rect x="' + (mx[m] - 8) + '" y="' + (top + 8) + '" width="16" height="22" fill="' + WATER + '" opacity=".85"/>';
            else if (v === 3 && m === 0) o += '<rect x="' + (mx[0] - 8) + '" y="' + (top + 14) + '" width="16" height="16" fill="' + WATER + '" opacity=".85"/>';
            o += Art.txt(mx[m], by + 80, 'ABC'[m], 11, involved ? BRASS_L : '#8fa89d', 'font-weight="bold"');
          }
          if (v < 3) {
            var si = v === 0 ? 0 : v === 1 ? 1 : 2, di = v === 0 ? 1 : v === 1 ? 2 : 0;
            var sx2 = mx[si], dx2 = mx[di], midx = (sx2 + dx2) / 2;
            o += '<path d="M ' + sx2 + ' ' + (top - 2) + ' Q ' + midx + ' ' + (top - 28) + ' ' + dx2 + ' ' + (top - 2) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="2.6"/>';
            o += '<polygon points="' + (dx2 - 6) + ',' + (top - 2) + ' ' + (dx2 + 6) + ',' + (top - 2) + ' ' + dx2 + ',' + (top + 6) + '" fill="' + BRASS_L + '"/>';
            o += Art.txt(midx, top - 16, '½', 15, BRASS_L, 'font-weight="bold" paint-order="stroke" stroke="#26322d" stroke-width="4"');
          } else {
            o += Art.vicon('drop', mx[0] - 14, by + 19, 22) +
              Art.txt(mx[0] + 24, by + 26, '+3', 22, BRASS_L, 'font-weight="bold"');
            // 满溢示意：A 小槽顶画水位线，外溢一滴水沿右侧箭头流走（纯图形，不占额外高度）
            o += '<line x1="' + (mx[0] - 12) + '" y1="' + top + '" x2="' + (mx[0] + 14) + '" y2="' + top + '" stroke="#8ef0a0" stroke-width="2"/>';
            o += '<path d="M ' + (mx[0] + 12) + ' ' + (top + 2) + ' Q ' + (mx[0] + 22) + ' ' + (top + 4) + ' ' + (mx[0] + 22) + ' ' + (top + 14) + '" fill="none" stroke="' + WATER + '" stroke-width="2"/>';
            o += '<circle cx="' + (mx[0] + 22) + '" cy="' + (top + 17) + '" r="3" fill="' + WATER + '"/>';
          }
          // 右上角黄铜编号牌 1–4（最后画避免被手轮盖住，且绝不与其他可点元素重叠）
          o += '<circle cx="' + (bx + 20) + '" cy="' + (by + 18) + '" r="11.5" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/>' +
            Art.txt(bx + 20, by + 23, String(v + 1), 14, '#23190c', 'font-weight="bold"');
          o += '</g>';
        }
        var solved = pz.lv[0] === TARGET[0] && pz.lv[1] === TARGET[1] && pz.lv[2] === TARGET[2];
        var st = solved ? Art.vicon('check', 230, 22, 26) : Art.vicon('drop', 175, 22, 24) + Art.txt(255, 29, pz.lv[0] + ' / ' + pz.lv[1] + ' / ' + pz.lv[2], 21, BRASS_L, 'font-weight="bold"');
        return Art.svgWrap('0 0 740 420', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHtml(), false);
      }
    });
  })();

  // ======================================================================
  // 4. au_hamil：回廊一笔巡（24 节点平面玫瑰窗图，START→END 唯一哈密顿路径）
  // ======================================================================
  (function () {
    var N = 24, START = 0, END = 5, FULL = (1 << N) - 1;
    var POS = [[0, -158], [93, -128], [150, -49], [150, 49], [93, 128], [0, 158], [-93, 128], [-150, 49], [-150, -49], [-93, -128],
      [40, -97], [97, -40], [97, 40], [40, 97], [-40, 97], [-97, 40], [-97, -40], [-40, -97],
      [0, -54], [47, -27], [47, 27], [0, 54], [-47, 27], [-47, -27]];
    var EDGES = [[0, 9], [8, 9], [7, 8], [6, 7], [6, 15], [15, 16], [16, 17], [17, 23], [18, 23], [10, 18], [1, 10], [1, 2], [2, 3], [3, 11], [11, 12], [4, 12], [4, 13], [13, 20], [19, 20], [19, 22], [21, 22], [14, 21], [5, 14], [8, 17], [1, 19], [5, 21], [3, 4], [2, 11], [22, 23], [16, 23], [15, 22], [0, 10], [20, 21], [12, 20]];
    var ADJ = [], ADJ_MASK = [], EDGE_SET = {};
    for (var i = 0; i < N; i++) { ADJ.push([]); ADJ_MASK.push(0); }
    EDGES.forEach(function (e) {
      ADJ[e[0]].push(e[1]); ADJ[e[1]].push(e[0]);
      ADJ_MASK[e[0]] |= (1 << e[1]); ADJ_MASK[e[1]] |= (1 << e[0]);
      EDGE_SET[e[0] + ',' + e[1]] = true; EDGE_SET[e[1] + ',' + e[0]] = true;
    });
    function popcnt(x) { var c = 0; while (x) { x &= x - 1; c++; } return c; }
    // Find Hamiltonian completion to END from a valid simple path prefix; returns remaining node list or null
    function findCompletion(path) {
      if (!path.length || path[0] !== START || path.length > N) return null;
      var vis = 0;
      for (var i = 0; i < path.length; i++) {
        var u = path[i];
        if (u < 0 || u >= N || (vis & (1 << u))) return null;
        if (i > 0 && !EDGE_SET[path[i - 1] + ',' + u]) return null;
        vis |= (1 << u);
      }
      if (path.length < N && (vis & (1 << END))) return null;
      var out = [];
      function dfs(cur, visM, left) {
        if (left === 0) return cur === END;
        var rem = FULL ^ visM, m = rem;
        while (m) {
          var lb = m & -m, v = 31 - Math.clz32(lb); m ^= lb;
          var deg = popcnt(ADJ_MASK[v] & (rem | (1 << cur)));
          if (v === END) { if (deg < 1) return false; } else if (deg < 2) return false;
        }
        var allowed = rem | (1 << cur), seen = 1 << cur, fr = 1 << cur;
        while (fr) {
          var nf = 0, f = fr;
          while (f) { var b = f & -f; f ^= b; nf |= ADJ_MASK[31 - Math.clz32(b)]; }
          nf &= allowed & ~seen; seen |= nf; fr = nf;
        }
        if ((seen & rem) !== rem) return false;
        for (var j = 0; j < ADJ[cur].length; j++) {
          var u = ADJ[cur][j];
          if (visM & (1 << u)) continue;
          if (u === END && left !== 1) continue;
          out.push(u);
          if (dfs(u, visM | (1 << u), left - 1)) return true;
          out.pop();
        }
        return false;
      }
      if (dfs(path[path.length - 1], vis, N - path.length)) return out;
      return null;
    }
    var fullTailCache = null;
    function fullTail() { if (!fullTailCache) fullTailCache = findCompletion([START]) || []; return fullTailCache; }
    function computeSteps(pz) {
      var comp = findCompletion(pz.path);
      if (comp) return comp.map(function (n) { return { action: 'node', idx: n }; });
      return [{ action: 'reset' }].concat(fullTail().map(function (n) { return { action: 'node', idx: n }; }));
    }
    function gateIcon(x, y) {
      return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')">' +
        '<path d="M -8 10 L -8 -2 A 8 8 0 0 1 8 -2 L 8 10 Z" fill="' + BRASS_L + '" stroke="#2b1e0d" stroke-width="2"/>' +
        '<path d="M -4.5 10 L -4.5 -1 A 4.5 4.5 0 0 1 4.5 -1 L 4.5 10 Z" fill="#1a211f"/>' +
        '<line x1="-11" y1="10" x2="11" y2="10" stroke="' + BRASS_L + '" stroke-width="3"/></g>';
    }
    function crossIcon(x, y) {
      return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')">' +
        '<path d="M -3 -11 L 3 -11 L 3 -3.5 L 10.5 -3.5 L 10.5 3 L 3 3 L 3 11 L -3 11 L -3 3 L -10.5 3 L -10.5 -3.5 L -3 -3.5 Z" fill="' + BRASS_L + '" stroke="#2b1e0d" stroke-width="2" stroke-linejoin="round"/></g>';
    }
    U.wrapPuzzle('au_hamil', {
      title: '回廊巡',
      init: function () { return { path: [START] }; },
      isSolved: function (pz) { return pz.path.length === N && pz.path[0] === START && pz.path[N - 1] === END; },
      act: function (pz, action, idx) {
        if (action === 'reset') { pz.path = [START]; return { ok: true }; }
        if (action === 'undo') {
          if (pz.path.length > 1) { pz.path.pop(); return { ok: true }; }
          return { ok: false };
        }
        if (action === 'node') {
          var k = parseInt(idx, 10);
          if (!(k >= 0 && k < N)) return { ok: false };
          var last = pz.path[pz.path.length - 1];
          if (k === last || pz.path.indexOf(k) !== -1 || !EDGE_SET[last + ',' + k]) return { ok: false };
          pz.path.push(k);
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '从上方金环大门（编号 1）出发沿走廊一笔走完回廊全部 24 个节点，最后停在下方金色十字圣坛（编号 6）。走过的节点不能再走，点相邻未走节点前进。';
        if (tier === 2) return '不是每步都能贪心往前走：要提前给终点留出最后一条走廊，并留意只连着两条走廊的「咽喉节点」，一旦提前穿过就会封死其他支路。走错可点底部回退钮退一格，或 ↻ 重来。';
        var steps = computeSteps(pz), seq = [], hasReset = false;
        for (var i = 0; i < steps.length; i++) {
          if (steps[i].action === 'reset') hasReset = true;
          else seq.push(steps[i].idx + 1);
        }
        return (hasReset ? '当前路径已无法完成全巡：先点 ↻ 重置回大门，' : '当前路径可以走通！从当前金珠起') + '依次点击节点编号：' + seq.join(' → ') + '。';
      },
      render: function (pz) {
        var o = '', CX = 370, CY = 210, SC = 1.04;
        function nx(k) { return CX + POS[k][0] * SC; }
        function ny(k) { return CY + POS[k][1] * SC; }
        var inPath = {}, pzPath = pz.path;
        for (var i = 0; i < pzPath.length; i++) inPath[pzPath[i]] = true;
        var head = pzPath[pzPath.length - 1];
        o += '<rect x="4" y="4" width="732" height="416" rx="12" fill="' + STONE + '" stroke="#6d5732" stroke-width="3"/>';
        // Cloister rose-window stone rings backdrop
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="' + (158 * SC + 22) + '" fill="#18211e" stroke="#3c4d45" stroke-width="3"/>';
        [158, 105, 54].forEach(function (r) {
          o += '<circle cx="' + CX + '" cy="' + CY + '" r="' + (r * SC) + '" fill="none" stroke="#2c3b35" stroke-width="2"/>';
        });
        o += '<circle cx="' + CX + '" cy="' + CY + '" r="22" fill="#1d2824" stroke="' + BRASS + '" stroke-width="2"/><circle cx="' + CX + '" cy="' + CY + '" r="7" fill="' + BRASS + '" opacity=".6"/>';
        // Corridor edges
        o += '<g stroke-linecap="round">';
        for (var e = 0; e < EDGES.length; e++) {
          var a = EDGES[e][0], b = EDGES[e][1];
          o += '<line x1="' + nx(a).toFixed(1) + '" y1="' + ny(a).toFixed(1) + '" x2="' + nx(b).toFixed(1) + '" y2="' + ny(b).toFixed(1) + '" stroke="#0f1714" stroke-width="10"/>' +
            '<line x1="' + nx(a).toFixed(1) + '" y1="' + ny(a).toFixed(1) + '" x2="' + nx(b).toFixed(1) + '" y2="' + ny(b).toFixed(1) + '" stroke="#3f524a" stroke-width="5"/>';
        }
        o += '</g>';
        // Highlighted walked path
        o += '<g stroke="' + BRASS_L + '" stroke-width="6" stroke-linecap="round">';
        for (var p = 1; p < pzPath.length; p++) {
          var u = pzPath[p - 1], v = pzPath[p];
          o += '<line x1="' + nx(u).toFixed(1) + '" y1="' + ny(u).toFixed(1) + '" x2="' + nx(v).toFixed(1) + '" y2="' + ny(v).toFixed(1) + '"/>';
        }
        o += '</g>';
        // Nodes (all clickable)
        for (var k = 0; k < N; k++) {
          var x = nx(k), y = ny(k), vis = !!inPath[k], cur = k === head;
          var fill = cur ? '#ffd966' : (vis ? '#7a5a2b' : '#1e2d28'), stroke = cur ? BRASS_L : (vis ? BRASS : '#7c9a8e');
          o += '<g class="pz-tile" data-act="node" data-idx="' + k + '">' +
            '<rect class="pz-bg" x="' + (x - 16).toFixed(1) + '" y="' + (y - 16).toFixed(1) + '" width="32" height="32" rx="16" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (cur ? 3.5 : 2.5) + '"/>';
          if (!vis && k !== END && EDGE_SET[head + ',' + k]) o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="20" fill="none" stroke="' + WATER + '" stroke-width="2" opacity=".55"/>';
          if (cur) o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="22" fill="none" stroke="' + BRASS_L + '" stroke-width="2" opacity=".6"/>';
          if (k === START) o += gateIcon(x, y);
          else if (k === END) o += crossIcon(x, y);
          // Node number label placed radially outward
          var dx = x - CX, dy = y - CY, len = Math.hypot(dx, dy) || 1, lx = x + dx / len * 28, ly = y + dy / len * 28 + 4;
          lx = Math.max(18, Math.min(722, lx)); ly = Math.max(18, Math.min(412, ly));
          o += Art.txt(lx, ly, String(k + 1), 12, '#cbbd9c', 'font-weight="bold" paint-order="stroke" stroke="#141c19" stroke-width="3.5"');
          o += '</g>';
        }
        // Left legend plaque
        o += '<rect x="16" y="34" width="132" height="128" rx="10" fill="#1d2623" stroke="#8c6b35" stroke-width="2.5"/>';
        o += gateIcon(48, 72) + arrowPoly(88, 70, 1, 18) + crossIcon(124, 70);
        o += Art.txt(82, 140, pzPath.length + ' / ' + N, 24, BRASS_L, 'font-weight="bold"');
        var solved = pzPath.length === N && head === END;
        var st = solved ? Art.vicon('check', 230, 22, 26) : Art.txt(230, 29, pzPath.length + ' / ' + N, 21, BRASS_L, 'font-weight="bold"');
        var undoBtn = '<button class="btn icon-btn" data-act="undo" aria-label="undo">' + Art.viconSVG('turn', 28) + '</button>';
        return Art.svgWrap('0 0 740 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(undoBtn + resetBtnHtml(), false);
      }
    });
  })();

  // ======================================================================
  // 5. au_slide：圣印滑石（4×5 华容道：1 圣印 2×2 + 4 竖石 + 1 横石 + 4 方石）
  // ======================================================================
  (function () {
    var PIECES = [[2, 2], [1, 2], [1, 2], [1, 2], [1, 2], [2, 1], [1, 1], [1, 1], [1, 1], [1, 1]];
    var INIT_POS = [1, 12, 13, 3, 10, 8, 15, 18, 0, 4]; // 初态最短解 45 步
    var DX = [-1, 1, 0, 0], DY = [0, 0, -1, 1];
    var GROUPS = [[0], [1, 2, 3, 4], [5], [6, 7, 8, 9]];
    function canonKey(posArr) {
      var code = 0;
      for (var g = 0; g < GROUPS.length; g++) {
        var gr = GROUPS[g];
        if (gr.length === 1) code = code * 20 + posArr[gr[0]];
        else {
          var v = gr.map(function (i) { return posArr[i]; }).sort(function (a, b) { return a - b; });
          for (var j = 0; j < v.length; j++) code = code * 20 + v[j];
        }
      }
      return code;
    }
    function movedPos(posArr, b, d) {
      if (b < 0 || b >= PIECES.length || d < 0 || d > 3) return null;
      var p = PIECES[b], x = posArr[b] % 4, y = (posArr[b] / 4) | 0, nx = x + DX[d], ny = y + DY[d];
      if (nx < 0 || ny < 0 || nx + p[0] > 4 || ny + p[1] > 5) return null;
      var occ = new Int8Array(20).fill(0);
      for (var i = 0; i < posArr.length; i++) {
        if (i === b) continue;
        var q = PIECES[i], qx = posArr[i] % 4, qy = (posArr[i] / 4) | 0;
        for (var yy = 0; yy < q[1]; yy++) for (var xx = 0; xx < q[0]; xx++) occ[(qy + yy) * 4 + (qx + xx)] = 1;
      }
      for (var y2 = ny; y2 < ny + p[1]; y2++) for (var x2 = nx; x2 < nx + p[0]; x2++) if (occ[y2 * 4 + x2]) return null;
      var out = posArr.slice(); out[b] = ny * 4 + nx;
      return out;
    }
    function neighbors(posArr) {
      var out = [];
      for (var b = 0; b < PIECES.length; b++) for (var d = 0; d < 4; d++) {
        var np = movedPos(posArr, b, d);
        if (np) out.push({ b: b, d: d, pos: np });
      }
      return out;
    }
    var slideCache = null;
    function ensureSlide() {
      if (slideCache) return slideCache;
      var n = PIECES.length, posArr = new Array(n).fill(-1), occ = new Int8Array(20).fill(0);
      posArr[0] = 13;
      for (var dy = 0; dy < 2; dy++) for (var dx = 0; dx < 2; dx++) occ[(3 + dy) * 4 + (1 + dx)] = 1;
      var order = [];
      for (var i = 1; i < n; i++) order.push(i);
      order.sort(function (a, b) { return (PIECES[b][0] * PIECES[b][1]) - (PIECES[a][0] * PIECES[a][1]); });
      var gKey = order.map(function (b) { return PIECES[b][0] + 'x' + PIECES[b][1]; });
      var repPos = new Map();
      (function rec(k, lastSame) {
        if (k === order.length) {
          var ck = canonKey(posArr);
          if (!repPos.has(ck)) repPos.set(ck, posArr.slice());
          return;
        }
        var b = order[k], p = PIECES[b], sameNext = (k + 1 < order.length && gKey[k + 1] === gKey[k]);
        for (var y = 0; y <= 5 - p[1]; y++) for (var x = 0; x <= 4 - p[0]; x++) {
          var s = y * 4 + x;
          if (s < lastSame) continue;
          var free = true;
          for (var yy = 0; yy < p[1] && free; yy++) for (var xx = 0; xx < p[0]; xx++) if (occ[(y + yy) * 4 + (x + xx)]) { free = false; break; }
          if (!free) continue;
          posArr[b] = s;
          for (var y2 = 0; y2 < p[1]; y2++) for (var x2 = 0; x2 < p[0]; x2++) occ[(y + y2) * 4 + (x + x2)] = 1;
          rec(k + 1, sameNext ? s + 1 : 0);
          for (var y3 = 0; y3 < p[1]; y3++) for (var x3 = 0; x3 < p[0]; x3++) occ[(y + y3) * 4 + (x + x3)] = 0;
        }
      })(0, 0);
      var dist = new Map(), qP = [], qD = [];
      repPos.forEach(function (rp, ck) { dist.set(ck, 0); qP.push(rp); qD.push(0); });
      for (var h = 0; h < qP.length; h++) {
        var cp = qP[h], cd = qD[h], nb = neighbors(cp);
        for (var j = 0; j < nb.length; j++) {
          var nk = canonKey(nb[j].pos);
          if (dist.has(nk)) continue;
          dist.set(nk, cd + 1); qP.push(nb[j].pos); qD.push(cd + 1);
        }
      }
      slideCache = { dist: dist, initSteps: null };
      slideCache.initSteps = walkTable(INIT_POS);
      return slideCache;
    }
    function defaultSelFor(posArr) {
      for (var b = 0; b < PIECES.length; b++) {
        for (var d = 0; d < 4; d++) if (movedPos(posArr, b, d)) return b;
      }
      return 0;
    }
    function walkTable(startPos, startSel) {
      var t = ensureSlide(), sim = startPos.slice(), out = [], guard = 0;
      var sel = (startSel === undefined || startSel === null) ? defaultSelFor(startPos) : startSel;
      while (sim[0] !== 13 && guard++ < 300) {
        var d = t.dist.get(canonKey(sim));
        if (d === undefined) return null;
        var nb = neighbors(sim), mv = null;
        for (var i = 0; i < nb.length; i++) {
          if (t.dist.get(canonKey(nb[i].pos)) === d - 1) { mv = nb[i]; break; }
        }
        if (!mv) return null;
        if (mv.b !== sel) { out.push({ action: 'sel', idx: mv.b }); sel = mv.b; }
        out.push({ action: 'move', idx: mv.b * 4 + mv.d });
        sim = mv.pos;
      }
      return sim[0] === 13 ? out : null;
    }
    function computeSteps(pz) {
      var curSel = (pz.sel === undefined || pz.sel === null) ? defaultSelFor(pz.pos) : pz.sel;
      var s = walkTable(pz.pos, curSel);
      if (s) return s;
      var t = ensureSlide();
      return [{ action: 'reset' }].concat(t.initSteps || []);
    }
    function crossEmblem(cx, cy, s) {
      var k = s / 40;
      return '<g transform="translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + k.toFixed(3) + ')">' +
        '<circle cx="0" cy="0" r="25" fill="none" stroke="' + BRASS_L + '" stroke-width="3" opacity=".85"/>' +
        '<path d="M -5 -20 L 5 -20 L 5 -5 L 20 -5 L 20 5 L 5 5 L 5 20 L -5 20 L -5 5 L -20 5 L -20 -5 L -5 -5 Z" fill="' + BRASS_L + '" stroke="#3a2810" stroke-width="2"/></g>';
    }
    function pieceArtInner(b, bx, by, bw, bh) {
      var p = PIECES[b], o = '';
      var fill = b === 0 ? '#4a3419' : (p[0] === 1 && p[1] === 2 ? '#3b4a45' : (p[0] === 2 ? '#465650' : '#414f4a'));
      var stroke = b === 0 ? BRASS_L : '#2a3732';
      o += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (b === 0 ? 3 : 2.2) + '"/>';
      o += '<line x1="' + (bx + 6) + '" y1="' + (by + 5) + '" x2="' + (bx + bw - 6) + '" y2="' + (by + 5) + '" stroke="' + (b === 0 ? '#8c6b35' : '#63776e') + '" stroke-width="2" opacity=".7"/>';
      if (b === 0) o += crossEmblem(bx + bw / 2, by + bh / 2, Math.min(bw, bh) * 0.56);
      else if (p[0] === 1 && p[1] === 2) {
        o += '<line x1="' + (bx + bw * 0.35) + '" y1="' + (by + 14) + '" x2="' + (bx + bw * 0.35) + '" y2="' + (by + bh - 14) + '" stroke="#26332e" stroke-width="3"/>' +
          '<line x1="' + (bx + bw * 0.65) + '" y1="' + (by + 14) + '" x2="' + (bx + bw * 0.65) + '" y2="' + (by + bh - 14) + '" stroke="#26332e" stroke-width="3"/>';
      } else if (p[0] === 2) {
        o += '<line x1="' + (bx + 14) + '" y1="' + (by + bh * 0.38) + '" x2="' + (bx + bw - 14) + '" y2="' + (by + bh * 0.38) + '" stroke="#26332e" stroke-width="3"/>' +
          '<line x1="' + (bx + 14) + '" y1="' + (by + bh * 0.66) + '" x2="' + (bx + bw - 14) + '" y2="' + (by + bh * 0.66) + '" stroke="#26332e" stroke-width="3"/>';
      } else {
        o += '<polygon points="' + (bx + bw / 2) + ',' + (by + bh / 2 - 8) + ' ' + (bx + bw / 2 + 8) + ',' + (by + bh / 2) + ' ' + (bx + bw / 2) + ',' + (by + bh / 2 + 8) + ' ' + (bx + bw / 2 - 8) + ',' + (by + bh / 2) + '" fill="none" stroke="#6d857b" stroke-width="2"/>';
      }
      return o;
    }
    U.wrapPuzzle('au_slide', {
      title: '圣印棺',
      init: function () { return { pos: INIT_POS.slice(), sel: defaultSelFor(INIT_POS), moves: 0 }; },
      isSolved: function (pz) { return pz.pos[0] === 13; },
      act: function (pz, action, idx) {
        if (pz.sel === undefined || pz.sel === null || isNaN(pz.sel) || pz.sel < 0 || pz.sel >= PIECES.length) pz.sel = defaultSelFor(pz.pos);
        if (action === 'reset') { pz.pos = INIT_POS.slice(); pz.sel = defaultSelFor(INIT_POS); pz.moves = 0; return { ok: true }; }
        if (action === 'sel') {
          var sb = parseInt(idx, 10);
          if (!(sb >= 0 && sb < PIECES.length)) return { ok: false };
          pz.sel = sb;
          return { ok: true };
        }
        if (action === 'dir') {
          var dd = parseInt(idx, 10);
          if (!(dd >= 0 && dd < 4)) return { ok: false };
          var npD = movedPos(pz.pos, pz.sel, dd);
          if (!npD) return { ok: false };
          pz.pos = npD; pz.moves = (pz.moves || 0) + 1;
          return { ok: true };
        }
        if (action === 'move') {
          idx = parseInt(idx, 10);
          if (!(idx >= 0 && idx < 40)) return { ok: false };
          var b = (idx / 4) | 0, d = idx % 4, np = movedPos(pz.pos, b, d);
          if (!np) return { ok: false };
          pz.pos = np; pz.sel = b; pz.moves = (pz.moves || 0) + 1;
          return { ok: true };
        }
        return { ok: true };
      },
      solveSteps: function (pz) { return computeSteps(pz); },
      hint: function (pz, s, tier) {
        if (tier === 1) return '把刻着金十字的 2×2 圣印大石滑到棋盘正下方的金色拱门（盖住最下面两行、中间两列即过关）。先点一块石头选中它（会亮起金边），再点它前方空格里的大金箭头，或点右侧十字方向键移动。';
        if (tier === 2) return '右侧十字方向键移动「当前选中的石块」：金色亮的方向能走，灰色方向被挡住；点棋盘上的石块可随时切换选中。每次滑动一格，底部箭头旁的数字是你已经滑动的步数（不是关卡数）。';
        var steps = computeSteps(pz), sim = pz.pos.slice(), parts = [], hasReset = false, dNames = ['左', '右', '上', '下'];
        for (var i = 0; i < steps.length; i++) {
          var st = steps[i];
          if (st.action === 'reset') { sim = INIT_POS.slice(); hasReset = true; continue; }
          if (st.action !== 'move') continue;
          var b = (st.idx / 4) | 0, d = st.idx % 4, x = sim[b] % 4 + 1, y = ((sim[b] / 4) | 0) + 1;
          parts.push('(' + x + ',' + y + ')向' + dNames[d]);
          var np = movedPos(sim, b, d);
          if (np) sim = np;
        }
        if (!parts.length) return '圣印石已就位。';
        return (hasReset ? '先点 ↻ 重置石阵，再' : '') + '依次点选左上角坐标为（列,行，从1起）的石块、各滑 1 格：' + parts.join(' → ');
      },
      render: function (pz) {
        var sel = (pz.sel !== undefined && pz.sel !== null && !isNaN(pz.sel) && pz.sel >= 0 && pz.sel < PIECES.length) ? pz.sel : defaultSelFor(pz.pos);
        var o = '', S = 62, X0 = 78, Y0 = 46;
        o += '<rect x="4" y="4" width="712" height="416" rx="12" fill="' + STONE + '" stroke="#6d5732" stroke-width="3"/>';
        o += '<rect x="' + (X0 - 14) + '" y="' + (Y0 - 14) + '" width="' + (4 * S + 28) + '" height="' + (5 * S + 28) + '" rx="10" fill="#2c3833" stroke="' + BRASS + '" stroke-width="3.5"/>';
        for (var r = 0; r < 5; r++) for (var c = 0; c < 4; c++) {
          o += '<rect x="' + (X0 + c * S + 2) + '" y="' + (Y0 + r * S + 2) + '" width="' + (S - 4) + '" height="' + (S - 4) + '" fill="#18221f" stroke="#23302b" stroke-width="1"/>';
        }
        o += '<line x1="' + (X0 + S) + '" y1="' + (Y0 + 3 * S) + '" x2="' + (X0 + S) + '" y2="' + (Y0 + 5 * S + 20) + '" stroke="' + BRASS_L + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';
        o += '<line x1="' + (X0 + 3 * S) + '" y1="' + (Y0 + 3 * S) + '" x2="' + (X0 + 3 * S) + '" y2="' + (Y0 + 5 * S + 20) + '" stroke="' + BRASS_L + '" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';
        // 石块本体：点击选中（data-act=sel）
        for (var b = 0; b < PIECES.length; b++) {
          var p = PIECES[b], x = pz.pos[b] % 4, y = (pz.pos[b] / 4) | 0, bx = X0 + x * S + 3, by = Y0 + y * S + 3, bw = p[0] * S - 6, bh = p[1] * S - 6;
          o += '<g class="pz-tile" data-act="sel" data-idx="' + b + '">' + pieceArtInner(b, bx, by, bw, bh);
          if (b === sel) o += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="6" fill="none" stroke="#ffd966" stroke-width="4"/>';
          o += '</g>';
        }
        // 只为当前选中的石块画大号方向箭头（放在前方空格正中，38×38，绝不挤边缝、不重复 idx）
        (function () {
          var pp = PIECES[sel], xx = pz.pos[sel] % 4, yy = (pz.pos[sel] / 4) | 0;
          for (var d = 0; d < 4; d++) {
            if (!movedPos(pz.pos, sel, d)) continue;
            var ax = d === 0 ? X0 + (xx - 0.5) * S : (d === 1 ? X0 + (xx + pp[0] + 0.5) * S : X0 + (xx + pp[0] / 2) * S);
            var ay = d === 2 ? Y0 + (yy - 0.5) * S : (d === 3 ? Y0 + (yy + pp[1] + 0.5) * S : Y0 + (yy + pp[1] / 2) * S);
            o += '<g class="pz-tile" data-act="move" data-idx="' + (sel * 4 + d) + '">' +
              '<rect class="pz-bg" x="' + (ax - 19) + '" y="' + (ay - 19) + '" width="38" height="38" rx="9" fill="#f0cf7c" stroke="#1d1407" stroke-width="2.5"/>' +
              arrowPoly(ax, ay, d, 24, '#23190c') + '</g>';
          }
        })();
        // 底部发光出口拱门
        var gx0 = X0 + S, gw = 2 * S, gy0 = Y0 + 5 * S - 2;
        o += '<rect x="' + (gx0 - 8) + '" y="' + gy0 + '" width="' + (gw + 16) + '" height="52" rx="6" fill="' + BRASS_L + '" opacity=".2"/>';
        o += '<path d="M ' + (gx0 - 4) + ' ' + (gy0 + 48) + ' L ' + (gx0 - 4) + ' ' + (gy0 + 12) + ' A ' + (gw / 2 + 4) + ' 26 0 0 1 ' + (gx0 + gw + 4) + ' ' + (gy0 + 12) + ' L ' + (gx0 + gw + 4) + ' ' + (gy0 + 48) + '" fill="none" stroke="' + BRASS_L + '" stroke-width="5"/>';
        o += '<rect x="' + (gx0 - 2) + '" y="' + (gy0 + 16) + '" width="' + (gw + 4) + '" height="34" fill="#101815"/>';
        o += arrowPoly(X0 + 2 * S, gy0 + 31, 3, 26, BRASS_L);
        // 右侧说明与操控石板：左上当前选中石块预览 + 右上目标示意图 + 下方真按钮十字方向键
        o += '<rect x="374" y="40" width="330" height="344" rx="12" fill="#1d2623" stroke="#8c6b35" stroke-width="3"/>';
        o += '<rect x="390" y="58" width="112" height="130" rx="10" fill="#26322d" stroke="#4d635a" stroke-width="2"/>';
        (function () {
          var sp = PIECES[sel], mw = 30 * sp[0], mh = 30 * sp[1], px = 446 - mw / 2, py = 122 - mh / 2;
          o += pieceArtInner(sel, px, py, mw - 4, mh - 4);
          o += '<circle cx="489" cy="69" r="10" fill="url(#brassG)" stroke="#1d1409" stroke-width="2"/>' + Art.txt(489, 73.5, String(sel + 1), 12, '#23190c', 'font-weight="bold"');
        })();
        var ms = 22, mx0 = 566, my0 = 60;
        o += '<rect x="' + (mx0 - 6) + '" y="' + (my0 - 6) + '" width="' + (4 * ms + 12) + '" height="' + (5 * ms + 12) + '" rx="5" fill="#141d1a" stroke="' + BRASS + '" stroke-width="2.5"/>';
        o += '<rect x="' + (mx0 + ms + 2) + '" y="' + (my0 + 3 * ms + 2) + '" width="' + (2 * ms - 4) + '" height="' + (2 * ms - 4) + '" rx="3" fill="#4a3419" stroke="' + BRASS_L + '" stroke-width="2.5"/>';
        o += crossEmblem(mx0 + 2 * ms, my0 + 4 * ms, 22);
        o += '<rect x="' + (mx0 + ms) + '" y="' + (my0 + 5 * ms + 6) + '" width="' + (2 * ms) + '" height="14" rx="3" fill="' + BRASS_L + '"/>';
        o += '<line x1="' + (mx0 + 2 * ms) + '" y1="' + (my0 + 14) + '" x2="' + (mx0 + 2 * ms) + '" y2="' + (my0 + 3 * ms - 6) + '" stroke="' + BRASS_L + '" stroke-width="2.5" stroke-dasharray="4 4"/>';
        o += arrowPoly(mx0 + 2 * ms, my0 + 3 * ms - 12, 3, 16, BRASS_L);
        if (pz.pos[0] === 13) o += Art.vicon('check', 678, 168, 22);
        // 真按钮十字 D-pad：↑ 在上，← → 在中，↓ 在下，正中画小选中圆点（非按钮）
        var dpad = [[2, 539, 236], [0, 483, 292], [1, 595, 292], [3, 539, 348]];
        dpad.forEach(function (it) {
          var d = it[0], cx = it[1], cy = it[2], legal = !!movedPos(pz.pos, sel, d);
          o += '<g class="pz-tile" data-act="dir" data-idx="' + d + '">' +
            '<rect class="pz-bg" x="' + (cx - 24) + '" y="' + (cy - 24) + '" width="48" height="48" rx="10" fill="' + (legal ? '#3d4c3e' : '#202825') + '" stroke="' + (legal ? BRASS_L : '#46574f') + '" stroke-width="2.5"/>' +
            arrowPoly(cx, cy, d, 28, legal ? '#ffd966' : '#5d6f66') + '</g>';
        });
        o += '<circle cx="539" cy="292" r="9" fill="#f0cf7c" stroke="#1d1407" stroke-width="2.5"/>';
        var st = Art.vicon('check', 230, 22, 26);
        if (pz.pos[0] !== 13) {
          st = arrowPoly(208, 22, 1, 24, BRASS_L) + Art.txt(248, 30, String(pz.moves || 0), 22, BRASS_L, 'font-weight="bold"');
        }
        return Art.svgWrap('0 0 720 424', o, '', 'pz-svg') + Art.iconStatusBar(Art.statusSvg(st)) + Art.pzBottomIcons(resetBtnHtml(), false);
      }
    });
  })();

  // ======================================================================
  // 6. au_rule：线段总数归纳锁（开放折线与分离线混合 → 数线段根数而非弯数）
  // ======================================================================
  U.makeRuleLock('au_rule', {
    title: '折痕锁',
    examples: [
      { // 2 segments (1 bend) -> 2
        spec: { type: 'lines', segs: [[-34, 26, -4, -24], [-4, -24, 30, 20]] },
        val: 2
      },
      { // 3 segments (2 bends) -> 3
        spec: { type: 'lines', segs: [[-38, 24, -14, -24], [-14, -24, 12, 24], [12, 24, 36, -24]] },
        val: 3
      },
      { // 3-seg polyline + 1 separate stick = 4 segments (only 2 bends) -> 4
        spec: { type: 'lines', segs: [[-46, 26, -28, -24], [-28, -24, -10, 26], [-10, 26, 8, -24], [26, 22, 44, -24]] },
        val: 4
      }
    ],
    targets: [
      { // 2-seg bend + 1 stick = 3
        spec: { type: 'lines', segs: [[-40, 24, -22, -22], [-22, -22, -4, 24], [18, -22, 36, 24]] },
        val: 3
      },
      { // 3-seg polyline + 2 sticks = 5
        spec: { type: 'lines', segs: [[-52, 26, -36, -24], [-36, -24, -20, 26], [-20, 26, -4, -24], [12, -26, 12, 26], [32, -24, 50, 24]] },
        val: 5
      },
      { // two 2-seg chevrons = 4 (2 pieces, 2 bends)
        spec: { type: 'lines', segs: [[-52, -16, -34, 22], [-34, 22, -16, -16], [12, -16, 30, 22], [30, 22, 48, -16]] },
        val: 4
      },
      { // three 2-seg chevrons = 6 (3 pieces, 3 bends)
        spec: { type: 'lines', segs: [[-56, -32, -44, 0], [-44, 0, -32, -32], [32, -32, 44, 0], [44, 0, 56, -32], [-12, 8, 0, 40], [0, 40, 12, 8]] },
        val: 6
      }
    ],
    h1: '观察上面三张示例卡：左边线形图案与右边金点数的对应关系。',
    h2: '注意第三张示例：把连在一起的线和单独断开的线分开看，到底在数哪一种东西？'
  });
  (function () {
    var ruleDef = Plib.get('au_rule'), baseHint = ruleDef.hint;
    ruleDef.hint = function (s, tier) {
      if (tier !== 3) return baseHint(s, tier);
      Plib.init('au_rule', s);
      var pz = s.pz.au_rule, vals = [3, 5, 4, 6], parts = [];
      for (var i = 0; i < vals.length; i++) {
        var c = (vals[i] - pz.d[i] + 10) % 10;
        if (c > 0) parts.push('第 ' + (i + 1) + ' 个拨轮点 ↑ ' + c + ' 次调到 ' + vals[i]);
      }
      return (parts.length ? parts.join('，') : '四个数字已正确') + '，最后点右侧金钥匙开锁（对应线段数依次为 3、5、4、6）。';
    };
  })();
})(typeof window !== 'undefined' ? window : globalThis);
