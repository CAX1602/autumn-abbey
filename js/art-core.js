/* 秋相核心美术：道具图标、徽标落点、Art.G 秋相专属组件库与 8 黄金槽位 */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP;
  var GOLD = '#e6b94c', BR = '#c99a4b', BRL = '#f0cf7c', TEAL = '#4d857e', WAT = '#58b8b0', BONE = '#efe2c0', DK = '#19130c';

  Art.ITEM_ICONS = {
    _default: function () { return '<circle cx="32" cy="32" r="20" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3"/>'; },
    empty_bottle: function () { return '<rect x="26" y="7" width="12" height="8" rx="2" fill="#7a5634" stroke="' + DK + '" stroke-width="2.5"/><path d="M 25 15 H 39 V 23 L 47 32 V 53 Q 47 56 43 56 H 21 Q 17 56 17 53 V 32 L 25 23 Z" fill="rgba(180,225,215,.24)" stroke="#24332f" stroke-width="2.8"/><line x1="23" y1="31" x2="23" y2="50" stroke="#eef8f2" stroke-width="3" opacity=".7"/>'; },
    murky_water: function () { return '<rect x="26" y="7" width="12" height="8" rx="2" fill="#6e4c2c" stroke="' + DK + '" stroke-width="2.5"/><path d="M 25 15 H 39 V 23 L 47 32 V 53 Q 47 56 43 56 H 21 Q 17 56 17 53 V 32 L 25 23 Z" fill="rgba(150,180,160,.2)" stroke="#24332f" stroke-width="2.8"/><path d="M 19 34 Q 26 31 32 34 T 45 34 L 45 52 H 19 Z" fill="#687a4c" stroke="#34402a" stroke-width="2"/><circle cx="27" cy="44" r="2" fill="#b8c48a"/><circle cx="37" cy="40" r="2.4" fill="#4a5536"/>'; },
    pure_water: function () { return '<rect x="26" y="7" width="12" height="8" rx="2" fill="' + BR + '" stroke="' + DK + '" stroke-width="2.5"/><path d="M 25 15 H 39 V 23 L 47 32 V 53 Q 47 56 43 56 H 21 Q 17 56 17 53 V 32 L 25 23 Z" fill="rgba(170,240,235,.35)" stroke="#1f4f4c" stroke-width="2.8"/><path d="M 19 32 Q 26 29 32 32 T 45 32 L 45 52 H 19 Z" fill="#4fd2d8" opacity=".88"/><path d="M 38 24 L 40 29 L 45 31 L 40 33 L 38 38 L 36 33 L 31 31 L 36 29 Z" fill="#fff6c8"/>'; },
    filter_cloth: function () { return '<path d="M 11 22 L 46 14 L 54 42 L 18 52 Z" fill="#e8dcbe" stroke="' + DK + '" stroke-width="3" stroke-linejoin="round"/><path d="M 11 22 L 34 30 L 54 42 M 34 30 L 28 52" fill="none" stroke="#9a8760" stroke-width="2.4"/><g stroke="#b8a378" stroke-width="1.4"><line x1="20" y1="20" x2="26" y2="46"/><line x1="28" y1="18" x2="34" y2="44"/><line x1="36" y1="17" x2="42" y2="42"/></g>'; },
    charcoal: function () { return '<g stroke="' + DK + '" stroke-width="3" stroke-linejoin="round"><polygon points="12,44 22,18 34,22 26,50" fill="#2c302e"/><polygon points="28,50 38,14 50,20 40,54" fill="#1e2220"/><polygon points="10,30 20,14 30,20 22,34" fill="#3c4340"/></g><path d="M 20 26 L 27 29 M 35 30 L 44 33 M 32 40 L 40 43" stroke="#7d8a84" stroke-width="2"/>'; },
    filter_tube: function () { return '<g transform="rotate(-18 32 32)"><rect x="21" y="8" width="22" height="48" rx="6" fill="#d8cba8" stroke="' + DK + '" stroke-width="3"/><rect x="19" y="10" width="26" height="9" rx="3" fill="#3a3e3c" stroke="' + DK + '" stroke-width="2.5"/><rect x="19" y="45" width="26" height="9" rx="3" fill="#3a3e3c" stroke="' + DK + '" stroke-width="2.5"/><rect x="19" y="27" width="26" height="10" fill="' + BR + '" stroke="' + DK + '" stroke-width="2.2"/><line x1="27" y1="20" x2="27" y2="44" stroke="#a8966c" stroke-width="2"/></g>'; },
    prism_frame: function () { return '<polygon points="32,8 56,50 8,50" fill="none" stroke="' + DK + '" stroke-width="11" stroke-linejoin="round"/><polygon points="32,8 56,50 8,50" fill="none" stroke="' + BR + '" stroke-width="7" stroke-linejoin="round"/><circle cx="32" cy="8" r="4" fill="' + BRL + '" stroke="' + DK + '" stroke-width="2"/><circle cx="56" cy="50" r="4" fill="' + BRL + '" stroke="' + DK + '" stroke-width="2"/><circle cx="8" cy="50" r="4" fill="' + BRL + '" stroke="' + DK + '" stroke-width="2"/>'; },
    aqua_prism: function () { return '<polygon points="32,8 56,50 8,50" fill="rgba(110,235,225,.55)" stroke="' + DK + '" stroke-width="3" stroke-linejoin="round"/><polygon points="32,8 56,50 32,42" fill="#b8fff4" opacity=".65"/><path d="M 32 8 L 32 42 L 8 50 M 32 42 L 56 50" fill="none" stroke="#2d7d76" stroke-width="1.8"/><path d="M 4 38 L 32 32 L 60 22 M 32 32 L 60 34" stroke="' + GOLD + '" stroke-width="2.2" fill="none" opacity=".85"/>'; },
    rope: function () { return '<g fill="none" stroke="#c7a166" stroke-width="6"><ellipse cx="32" cy="34" rx="21" ry="17"/><ellipse cx="32" cy="34" rx="13" ry="10"/><ellipse cx="32" cy="34" rx="5" ry="4"/></g><g fill="none" stroke="' + DK + '" stroke-width="1.6" opacity=".6"><ellipse cx="32" cy="34" rx="21" ry="17"/><ellipse cx="32" cy="34" rx="13" ry="10"/></g><rect x="27" y="12" width="10" height="44" rx="2" transform="rotate(24 32 34)" fill="#8d6b3d" stroke="' + DK + '" stroke-width="2.4"/>'; },
    iron_hook: function () { return '<path d="M 22 10 A 8 8 0 1 1 38 10 A 8 8 0 0 1 22 10 Z M 30 18 L 30 40 C 30 52 46 52 46 38 L 46 32" fill="none" stroke="' + DK + '" stroke-width="9" stroke-linecap="round"/><path d="M 22 10 A 8 8 0 1 1 38 10 A 8 8 0 0 1 22 10 Z M 30 18 L 30 40 C 30 52 46 52 46 38 L 46 32" fill="none" stroke="#6d797c" stroke-width="5" stroke-linecap="round"/><polygon points="46,23 40,34 52,34" fill="#9aa5a6" stroke="' + DK + '" stroke-width="2"/>'; },
    grapnel: function () { return '<line x1="32" y1="14" x2="32" y2="50" stroke="' + DK + '" stroke-width="9" stroke-linecap="round"/><line x1="32" y1="14" x2="32" y2="50" stroke="#7d888a" stroke-width="5"/><circle cx="32" cy="10" r="6" fill="none" stroke="#b8a46a" stroke-width="4"/><path d="M 32 44 C 16 46 12 34 14 26 M 32 44 C 48 46 52 34 50 26 M 32 44 L 32 28" fill="none" stroke="' + DK + '" stroke-width="8" stroke-linecap="round"/><path d="M 32 44 C 16 46 12 34 14 26 M 32 44 C 48 46 52 34 50 26" fill="none" stroke="#8d989a" stroke-width="4.5" stroke-linecap="round"/>'; },
    brass_key: function () { return '<g transform="rotate(-32 32 32)"><circle cx="18" cy="32" r="10" fill="none" stroke="' + DK + '" stroke-width="9"/><circle cx="18" cy="32" r="10" fill="none" stroke="' + BRL + '" stroke-width="5"/><path d="M 28 32 H 55 M 45 32 V 42 M 52 32 V 40" stroke="' + DK + '" stroke-width="8" stroke-linecap="round"/><path d="M 28 32 H 55 M 45 32 V 42 M 52 32 V 40" stroke="' + BR + '" stroke-width="4.5" stroke-linecap="round"/></g>'; },
    flint: function () { return '<polygon points="10,42 20,18 44,14 54,32 38,52 16,50" fill="#6e7472" stroke="' + DK + '" stroke-width="3" stroke-linejoin="round"/><polygon points="20,18 44,14 36,30" fill="#9aa29f" opacity=".8"/><g stroke="#ffd76a" stroke-width="2.6" stroke-linecap="round"><line x1="46" y1="8" x2="50" y2="3"/><line x1="53" y1="14" x2="59" y2="12"/><line x1="14" y1="12" x2="10" y2="7"/></g>'; },
    tinder: function () { return '<g fill="none" stroke-linecap="round"><path d="M 12 38 C 8 20 28 14 42 20 C 56 26 54 46 36 50 C 20 54 10 48 12 38 Z" stroke="#a88752" stroke-width="5"/><path d="M 16 32 C 24 20 40 22 46 34 M 18 44 C 30 34 38 44 48 38 M 22 24 C 30 34 26 42 20 46" stroke="#e2c68e" stroke-width="3"/></g><rect x="24" y="28" width="16" height="9" rx="2" fill="#6e3b2a" stroke="' + DK + '" stroke-width="2"/>'; },
    tinderbox: function () { return '<rect x="12" y="30" width="40" height="24" rx="4" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3"/><polygon points="12,30 46,18 52,26 18,34" fill="' + BRL + '" stroke="' + DK + '" stroke-width="2.5"/><circle cx="32" cy="42" r="4" fill="' + DK + '"/><path d="M 34 22 C 40 14 34 8 36 4 C 44 12 44 20 38 24 Z" fill="#ffcc55" stroke="#d86a1e" stroke-width="2"/>'; },
    clapper_core: function () { return '<circle cx="32" cy="12" r="6" fill="none" stroke="' + BR + '" stroke-width="4"/><rect x="28" y="16" width="8" height="26" rx="3" fill="url(#brassG)" stroke="' + DK + '" stroke-width="2.5"/><circle cx="32" cy="45" r="13" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3"/><circle cx="27" cy="40" r="3.5" fill="#fff2c4" opacity=".7"/>'; },
    bell_sigil: function () { return '<circle cx="32" cy="32" r="23" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3.2"/><circle cx="32" cy="32" r="17" fill="#2c4a44" stroke="' + BRL + '" stroke-width="2"/><path d="M 25 36 C 25 29 27 26 32 26 C 37 26 39 29 39 36 L 42 39 H 22 Z" fill="' + GOLD + '" stroke="' + DK + '" stroke-width="2"/><circle cx="32" cy="21" r="2.4" fill="' + BRL + '"/><circle cx="32" cy="44" r="2.4" fill="' + BRL + '"/>'; },
    gold_relic: function () { return '<circle cx="32" cy="32" r="26" fill="' + GOLD + '" opacity=".2"/><path d="M 26 10 H 38 V 24 H 52 V 36 H 38 V 54 H 26 V 36 H 12 V 24 H 26 Z" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="30" r="5" fill="#fff3c4" stroke="#7a5420" stroke-width="2"/>'; },
    oil_flask: function () { return '<path d="M 20 26 H 42 L 48 50 Q 48 56 40 56 H 22 Q 14 56 16 50 Z" fill="url(#brassG)" stroke="' + DK + '" stroke-width="3"/><path d="M 24 26 L 38 10 L 46 12 L 34 26" fill="' + BR + '" stroke="' + DK + '" stroke-width="2.8" stroke-linejoin="round"/><path d="M 42 30 C 52 24 56 36 46 42" fill="none" stroke="' + DK + '" stroke-width="4"/><path d="M 48 8 C 52 14 52 18 48 18 C 44 18 44 14 48 8 Z" fill="#c98b2e"/>'; }
  };

  // ---- 8 槽位黄金网格 ----
  var S = Art.G = Art.G || {};
  S.S = { A: [80, 234, 184, 354], B: [286, 86, 220, 196], C: [286, 304, 220, 282], D: [534, 270, 256, 316], E: [816, 86, 196, 180], F: [834, 286, 170, 300], G: [1034, 230, 172, 358], H: [534, 86, 256, 158] };
  S.H = function (id, slot, inner) { return Art.hs(id, inner, S.S[slot]); };
  S.c = function (slot) { var r = S.S[slot]; return [r[0] + r[2] / 2, r[1] + r[3] / 2, r[1] + r[3]]; };

  // 密符与点阵：n 个点排列整齐（perRow 每行个数）
  S.dots = function (n, cx, cy, col, r, perRow, gap) {
    r = r || 6; perRow = perRow || 5; gap = gap || r * 2.7;
    var rows = Math.ceil(n / perRow), o = '';
    for (var i = 0; i < n; i++) {
      var row = Math.floor(i / perRow), inRow = Math.min(perRow, n - row * perRow), colI = i % perRow;
      var x = cx + (colI - (inRow - 1) / 2) * gap, y = cy + (row - (rows - 1) / 2) * gap;
      o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + (col || BRL) + '" stroke="#18120b" stroke-width="2"/>';
    }
    return o;
  };
  S.rune = function (sym, cx, cy, size, col) {
    var s = (size || 56) / 64, g = '<g transform="translate(' + cx + ',' + cy + ') scale(' + s.toFixed(3) + ')">';
    var C = col || '#f0cf7c', st = 'stroke="#17120b" stroke-width="3"';
    if (sym === 'sun') return g + '<circle cx="0" cy="0" r="14" fill="' + C + '" ' + st + '/><g stroke="' + C + '" stroke-width="4.5" stroke-linecap="round"><line x1="0" y1="-25" x2="0" y2="-19"/><line x1="0" y1="19" x2="0" y2="25"/><line x1="-25" y1="0" x2="-19" y2="0"/><line x1="19" y1="0" x2="25" y2="0"/><line x1="-18" y1="-18" x2="-14" y2="-14"/><line x1="14" y1="14" x2="18" y2="18"/><line x1="18" y1="-18" x2="14" y2="-14"/><line x1="-14" y1="14" x2="-18" y2="18"/></g></g>';
    if (sym === 'moon') return g + '<path d="M 12 -24 A 25 25 0 1 0 12 24 A 19 19 0 1 1 12 -24 Z" fill="#e8dbb0" ' + st + '/></g>';
    if (sym === 'wave') return g + '<path d="M -24 -8 Q -12 -22 0 -8 T 24 -8 M -24 10 Q -12 -4 0 10 T 24 10" fill="none" stroke="#8fd0dc" stroke-width="5.5" stroke-linecap="round"/></g>';
    if (sym === 'star') return g + '<polygon points="0,-26 7,-7 26,0 7,7 0,26 -7,7 -26,0 -7,-7" fill="' + C + '" ' + st + '/></g>';
    if (sym === 'eye') return g + '<ellipse cx="0" cy="0" rx="25" ry="15" fill="#efe5cb" ' + st + '/><circle cx="0" cy="0" r="8" fill="#14110d"/></g>';
    if (sym === 'tri') return g + '<polygon points="0,-24 24,20 -24,20" fill="#c9a24e" ' + st + '/></g>';
    if (sym === 'cross') return g + '<path d="M -7 -24 L 7 -24 L 7 -7 L 24 -7 L 24 7 L 7 7 L 7 24 L -7 24 L -7 7 L -24 7 L -24 -7 L -7 -7 Z" fill="#d8d2c2" ' + st + '/></g>';
    return g + '<polygon points="0,-24 20,0 0,24 -20,0" fill="' + C + '" ' + st + '/></g>';
  };

  // 青铜钟：cx 顶部中心 topY，总高 h（含木梁），缩放精确
  S.bell = function (cx, topY, h, opt) {
    opt = opt || {}; var k = h / 132, c1 = opt.col || '#c99a4b', pat = opt.patina || '#4d857e';
    var o = '<g transform="translate(' + cx + ',' + topY + ') scale(' + k.toFixed(3) + ')">';
    o += '<ellipse cx="0" cy="128" rx="58" ry="7" fill="#0d1412" opacity=".35"/>';
    o += '<rect x="-56" y="0" width="112" height="15" rx="3" fill="#4a3522" stroke="#1b120a" stroke-width="3"/><rect x="-40" y="0" width="8" height="15" fill="#2c3433"/><rect x="32" y="0" width="8" height="15" fill="#2c3433"/>';
    o += '<path d="M -8 22 C -8 12 8 12 8 22" fill="none" stroke="#8a642c" stroke-width="5"/>';
    o += '<path d="M -15 22 C -28 28 -31 62 -45 96 L 45 96 C 31 62 28 28 15 22 Z" fill="url(#brassG)" stroke="#24180b" stroke-width="3" stroke-linejoin="round"/>';
    o += '<path d="M -22 27 C -28 42 -28 68 -38 93 L -26 93 C -20 68 -19 42 -14 27 Z" fill="' + pat + '" opacity=".38"/>';
    o += '<path d="M -38 70 H 38 M -40 76 H 40" stroke="#6e4b1e" stroke-width="2.4"/><rect x="-49" y="93" width="98" height="10" rx="3" fill="' + c1 + '" stroke="#24180b" stroke-width="2.8"/>';
    o += '<ellipse cx="0" cy="103" rx="44" ry="5" fill="#1d1710"/>';
    if (opt.clapper !== false) o += '<line x1="0" y1="96" x2="0" y2="114" stroke="#3a2a18" stroke-width="4"/><circle cx="0" cy="116" r="8" fill="' + BR + '" stroke="#1d140a" stroke-width="2.5"/>';
    else o += '<circle cx="0" cy="104" r="4" fill="#2b241c"/>';
    for (var i = -3; i <= 3; i++) o += '<circle cx="' + (i * 11) + '" cy="73" r="2" fill="#5e3f18"/>';
    if (opt.ring) o += '<g fill="none" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M -62 40 Q -74 66 -62 92 M -72 32 Q -88 66 -72 100"/><path d="M 62 40 Q 74 66 62 92 M 72 32 Q 88 66 72 100"/></g>';
    return o + '</g>';
  };

  // 石拱门包装：cx, slot('A'/'G' 等), 模式与状态
  S.arch = function (cx, slot, opt) {
    opt = opt || {}; var w = opt.w || 124, h = opt.h || 330, top = 588 - h, x = cx - w / 2;
    var o = SP.archDoor(cx, { w: w, h: h, stone: opt.stone || '#4d5750', inner: opt.inner || '#101a17', glow: opt.glow || '#28524b', keyhole: false });
    o += '<path d="M ' + (x - 12) + ' ' + (top + 48) + ' L ' + cx + ' ' + (top - 14) + ' L ' + (x + w + 12) + ' ' + (top + 48) + '" fill="none" stroke="#68736b" stroke-width="5" opacity=".65"/>';
    if (opt.grate) {
      var bars = opt.open ? [[x + 6, x + 14], [x + w - 14, x + w - 6]] : [0.12, 0.28, 0.44, 0.6, 0.76, 0.9].map(function (p) { return [x + w * p]; });
      bars.forEach(function (b) { var bx = b[0]; o += '<line x1="' + bx + '" y1="' + (top + 52) + '" x2="' + bx + '" y2="586" stroke="#2d2520" stroke-width="7"/><line x1="' + (bx - 1) + '" y1="' + (top + 52) + '" x2="' + (bx - 1) + '" y2="586" stroke="' + (opt.rust ? '#8a4b2a' : '#6c5a3a') + '" stroke-width="3"/>'; });
      for (var gy = top + 80; gy < 580; gy += 64) o += '<rect x="' + (x + 4) + '" y="' + gy + '" width="' + (w - 8) + '" height="8" fill="' + (opt.rust ? '#7c4326' : '#4d4436') + '" stroke="#17120c" stroke-width="2"/>';
    }
    if (opt.wood && !opt.open) {
      o += '<path d="M ' + (x + 3) + ' 586 L ' + (x + 3) + ' ' + (top + 58) + ' Q ' + cx + ' ' + (top - 2) + ' ' + (x + w - 3) + ' ' + (top + 58) + ' L ' + (x + w - 3) + ' 586 Z" fill="#3c2c1e" stroke="#17100a" stroke-width="3"/>';
      for (var px = x + 16; px < x + w - 6; px += 20) o += '<line x1="' + px + '" y1="' + (top + 48) + '" x2="' + px + '" y2="586" stroke="#22180f" stroke-width="2.5"/>';
      o += '<rect x="' + (x + 2) + '" y="' + (top + 120) + '" width="' + (w - 4) + '" height="14" fill="#333b38" stroke="#141817" stroke-width="2"/><circle cx="' + (cx + 32) + '" cy="' + (top + 190) + '" r="9" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/>';
    }
    if (opt.flooded) {
      o += '<rect x="' + (x + 3) + '" y="' + (top + 72) + '" width="' + (w - 6) + '" height="' + (588 - top - 74) + '" fill="#1d5959" opacity=".72"/>';
      for (var wy = top + 78; wy < 582; wy += 26) o += '<path d="M ' + (x + 6) + ' ' + wy + ' Q ' + (x + 28) + ' ' + (wy - 7) + ' ' + (x + 50) + ' ' + wy + ' T ' + (x + w - 6) + ' ' + wy + '" fill="none" stroke="#7fd6cf" stroke-width="2.2" opacity=".7"/>';
    }
    if (opt.syms) opt.syms.forEach(function (sm, i) {
      var yy = top + 112 + i * 62;
      o += '<circle cx="' + cx + '" cy="' + yy + '" r="24" fill="#202c28" stroke="' + (opt.unlocked ? GOLD : BR) + '" stroke-width="3"/>' + S.rune(sm, cx, yy, 32, opt.unlocked ? BRL : undefined);
    });
    if (opt.openGlow) o += '<path d="M ' + (x + 8) + ' 586 L ' + (x + 8) + ' ' + (top + 60) + ' Q ' + cx + ' ' + (top + 4) + ' ' + (x + w - 8) + ' ' + (top + 60) + ' L ' + (x + w - 8) + ' 586 Z" fill="' + opt.openGlow + '" opacity=".32"/>';
    return o;
  };

  // 石盆/水池（C 槽内 cx, botY, w, h）
  S.basin = function (cx, botY, w, h, opt) {
    opt = opt || {}; var x = cx - w / 2, y = botY - h;
    var o = '<ellipse cx="' + cx + '" cy="' + (botY - 2) + '" rx="' + (w * .56) + '" ry="8" fill="#000" opacity=".35"/>';
    o += '<polygon points="' + (x + 14) + ',' + (y + 34) + ' ' + (x + w - 14) + ',' + (y + 34) + ' ' + (x + w - 24) + ',' + (botY - 10) + ' ' + (x + 24) + ',' + (botY - 10) + '" fill="#58635c" stroke="#1a211d" stroke-width="3"/>';
    o += '<polygon points="' + (x + 14) + ',' + (y + 34) + ' ' + (cx - 10) + ',' + (y + 34) + ' ' + (cx - 18) + ',' + (botY - 10) + ' ' + (x + 24) + ',' + (botY - 10) + '" fill="#6c7870" opacity=".5"/>';
    o += '<ellipse cx="' + cx + '" cy="' + (y + 28) + '" rx="' + (w / 2) + '" ry="22" fill="#6d7871" stroke="#1a211d" stroke-width="3.2"/>';
    o += '<ellipse cx="' + cx + '" cy="' + (y + 29) + '" rx="' + (w / 2 - 13) + '" ry="15" fill="' + (opt.water || '#3f8d86') + '" stroke="#233d39" stroke-width="2"/>';
    o += '<path d="M ' + (cx - 44) + ' ' + (y + 28) + ' Q ' + (cx - 20) + ' ' + (y + 21) + ' ' + (cx + 4) + ' ' + (y + 28) + ' T ' + (cx + 46) + ' ' + (y + 28) + '" fill="none" stroke="#b7efe4" stroke-width="2" opacity=".7"/>';
    o += '<rect x="' + (x + 28) + '" y="' + (botY - 12) + '" width="' + (w - 56) + '" height="12" rx="2" fill="#4b554f" stroke="#1a211d" stroke-width="2.5"/>';
    if (opt.glow) o += '<ellipse cx="' + cx + '" cy="' + (y + 28) + '" rx="' + (w * .42) + '" ry="14" fill="' + GOLD + '" opacity=".35"/>';
    if (opt.cross) o += '<path d="M ' + cx + ' ' + (y + 72) + ' V ' + (y + 118) + ' M ' + (cx - 14) + ' ' + (y + 86) + ' H ' + (cx + 14) + '" stroke="#2c3530" stroke-width="6" stroke-linecap="round"/>';
    return o;
  };

  // 石棺（盒子 [x,y,w,h]，open 滑盖露金）
  S.coffin = function (x, y, w, h, open) {
    var lidY = y + h * 0.24, o = '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + h - 2) + '" rx="' + (w * .54) + '" ry="8" fill="#000" opacity=".38"/>';
    o += '<rect x="' + (x + 4) + '" y="' + lidY + '" width="' + (w - 8) + '" height="' + (h - (lidY - y) - 4) + '" rx="4" fill="#535e57" stroke="#181f1b" stroke-width="3"/>';
    o += '<path d="M ' + (x + 12) + ' ' + (lidY + 34) + ' H ' + (x + w - 12) + ' M ' + (x + 12) + ' ' + (lidY + h * .3) + ' H ' + (x + w - 12) + '" stroke="#2b3430" stroke-width="2.5"/>';
    o += '<rect x="' + (x + w * .43) + '" y="' + (lidY + 44) + '" width="' + (w * .14) + '" height="' + (h * .32) + '" fill="#38423c"/>';
    if (open) {
      var ch = Math.max(54, lidY - y + 30);
      o += '<rect x="' + (x + 8) + '" y="' + (y + 6) + '" width="' + (w - 16) + '" height="' + ch + '" rx="4" fill="#101915" stroke="#181f1b" stroke-width="3"/>';
      o += '<ellipse cx="' + (x + w / 2) + '" cy="' + (y + 6 + ch * .5) + '" rx="' + (w * .4) + '" ry="' + (ch * .42) + '" fill="' + GOLD + '" opacity=".28"/>';
      o += '<path d="M ' + (x + w * .3) + ' ' + (y + ch * .72) + ' L ' + (x + w * .7) + ' ' + (y + ch * .42) + ' M ' + (x + w * .32) + ' ' + (y + ch * .42) + ' L ' + (x + w * .68) + ' ' + (y + ch * .72) + '" stroke="' + BONE + '" stroke-width="7" stroke-linecap="round"/><circle cx="' + (x + w / 2) + '" cy="' + (y + ch * .52) + '" r="10" fill="' + BONE + '" stroke="#2b2114" stroke-width="2"/>';
      o += '<rect x="' + (x + 22) + '" y="' + (y - 14) + '" width="' + (w - 28) + '" height="' + (lidY - y + 4) + '" rx="4" transform="rotate(-9 ' + (x + w * .68) + ' ' + lidY + ')" fill="#6f7c72" stroke="#181f1b" stroke-width="3"/>';
    } else {
      o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (lidY - y + 8) + '" rx="5" fill="#6a756d" stroke="#181f1b" stroke-width="3"/>';
      o += '<path d="M ' + (x + w / 2) + ' ' + (y + 8) + ' V ' + (lidY - 2) + ' M ' + (x + w * .34) + ' ' + (y + 17) + ' H ' + (x + w * .66) + '" stroke="#3a443e" stroke-width="5" stroke-linecap="round"/>';
    }
    return o;
  };

  // 6 机关控制台：D 槽位专属徽标
  S.stand = function (key, accent, solved) {
    var o = SP.puzzleStand(662, 316, 236, 270, accent || BR, solved);
    o += Art.brassPlate(662, 278, 176, 26, '', 14);
    o += '<rect x="586" y="404" width="152" height="126" rx="10" fill="#1c2925" stroke="' + (solved ? '#8ef0a0' : accent || BR) + '" stroke-width="3"/>';
    var cx = 662, cy = 467;
    if (key === 'au_rule') o += '<polyline points="608,500 634,446 660,490 688,436 716,484" fill="none" stroke="' + GOLD + '" stroke-width="5" stroke-linejoin="round"/>' + S.dots(3, 614, 424, WAT, 3.5, 3, 10);
    else if (key === 'au_pend') o += S.bell(612, 428, 54, { ring: solved }) + S.bell(662, 434, 47, { ring: solved }) + S.bell(712, 440, 40, { ring: solved });
    else if (key === 'au_water') {
      for (var i = 0; i < 3; i++) { var lv = solved ? [18, 48, 32][i] : [44, 22, 36][i]; o += '<rect x="' + (606 + i * 40) + '" y="428" width="28" height="76" rx="3" fill="#13201d" stroke="' + BR + '" stroke-width="2.5"/><rect x="' + (610 + i * 40) + '" y="' + (500 - lv) + '" width="20" height="' + lv + '" fill="#58b8b0"/>'; }
    } else if (key === 'au_hamil') {
      o += '<polyline points="614,492 640,440 686,436 712,476 668,506 614,492" fill="none" stroke="' + GOLD + '" stroke-width="3.5"/>';
      [[614, 492], [640, 440], [686, 436], [712, 476], [668, 506]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="' + (solved ? GOLD : BR) + '" stroke="#141c18" stroke-width="2.5"/>'; });
    } else if (key === 'au_orbit') o += '<ellipse cx="662" cy="467" rx="62" ry="26" fill="none" stroke="' + BR + '" stroke-width="4" transform="rotate(-18 662 467)"/><ellipse cx="662" cy="467" rx="42" ry="56" fill="none" stroke="' + (solved ? GOLD : TEAL) + '" stroke-width="4" transform="rotate(24 662 467)"/><circle cx="662" cy="467" r="11" fill="' + GOLD + '" stroke="#1a1207" stroke-width="2"/>';
    else if (key === 'au_slide') {
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        if (r === 2 && c === 3) continue;
        var red = r === 1 && c === 1;
        o += '<rect x="' + (600 + c * 32) + '" y="' + (426 + r * 30) + '" width="27" height="25" rx="3" fill="' + (red ? '#d8a83e' : '#6d7d72') + '" stroke="#141c18" stroke-width="2.5"/>';
      }
    }
    return o;
  };

  S.monk = function (cx, floorY) {
    return '<ellipse cx="' + cx + '" cy="' + (floorY - 2) + '" rx="72" ry="12" fill="none" stroke="#7fd6cf" stroke-width="2.5" opacity=".65"/><ellipse cx="' + cx + '" cy="' + (floorY - 2) + '" rx="50" ry="8" fill="none" stroke="#b8efe4" stroke-width="2" opacity=".5"/>' +
      '<g transform="translate(' + cx + ',' + floorY + ')"><path d="M -44 0 C -46 -80 -40 -190 -24 -252 L 24 -252 C 40 -190 46 -80 44 0 Z" fill="#1b211f" stroke="#090c0b" stroke-width="3.5"/><path d="M -30 -248 C -34 -292 34 -292 30 -248 L 20 -236 H -20 Z" fill="#232b28" stroke="#090c0b" stroke-width="3"/><path d="M -16 -268 C -10 -280 12 -280 16 -266 L 12 -248 H -12 Z" fill="#0b0e0d"/><ellipse cx="-4" cy="-261" rx="2.5" ry="3" fill="#e6b94c" opacity=".7"/><ellipse cx="7" cy="-261" rx="2.5" ry="3" fill="#e6b94c" opacity=".7"/><path d="M -38 -210 C -58 -180 -64 -150 -62 -134 L -48 -130 L -32 -180 Z" fill="#202825" stroke="#0b0e0d" stroke-width="3"/><circle cx="66" cy="-122" r="48" fill="url(#lampGlow)"/><line x1="62" y1="-158" x2="62" y2="-138" stroke="#8a642c" stroke-width="3"/><path d="M 50 -138 H 74 L 78 -104 H 46 Z" fill="#f3cf78" stroke="#3a2812" stroke-width="3"/><line x1="54" y1="-138" x2="54" y2="-104" stroke="#3a2812" stroke-width="2.5"/><line x1="70" y1="-138" x2="70" y2="-104" stroke="#3a2812" stroke-width="2.5"/></g>';
  };

  S.reliquary = function (cx, botY, active, relicIn) {
    var x = cx - 100, o = '<ellipse cx="' + cx + '" cy="' + botY + '" rx="118" ry="12" fill="' + GOLD + '" opacity="' + (relicIn ? .26 : .1) + '" filter="url(#blur6)"/>';
    o += '<polygon points="' + (x - 10) + ',' + (botY - 14) + ' ' + (x + 210) + ',' + (botY - 14) + ' ' + (x + 222) + ',' + botY + ' ' + (x - 22) + ',' + botY + '" fill="#4d5750" stroke="#161d19" stroke-width="3"/>';
    o += '<rect x="' + x + '" y="' + (botY - 48) + '" width="200" height="34" rx="3" fill="#66726a" stroke="#161d19" stroke-width="3"/><path d="M ' + (cx - 24) + ' ' + (botY - 44) + ' H ' + (cx + 24) + ' M ' + cx + ' ' + (botY - 48) + ' V ' + (botY - 18) + '" stroke="#c99a4b" stroke-width="3"/>';
    o += '<rect x="' + (cx - 74) + '" y="' + (botY - 236) + '" width="148" height="188" rx="6" fill="#1b2a26" stroke="#c99a4b" stroke-width="5"/>';
    o += '<rect x="' + (cx - 64) + '" y="' + (botY - 226) + '" width="128" height="168" rx="4" fill="' + (relicIn ? '#4b3b18' : '#233c36') + '" opacity=".8"/>';
    o += '<path d="M ' + (x - 10) + ' ' + (botY - 232) + ' L ' + cx + ' ' + (botY - 304) + ' L ' + (x + 210) + ' ' + (botY - 232) + ' Z" fill="#3d4a43" stroke="#181f1b" stroke-width="3.5"/>';
    o += '<path d="M ' + (cx - 64) + ' ' + (botY - 238) + ' L ' + cx + ' ' + (botY - 294) + ' L ' + (cx + 64) + ' ' + (botY - 238) + '" fill="none" stroke="' + GOLD + '" stroke-width="4"/>';
    o += Art.cubeSVG(cx, botY - 262, 16, GOLD, relicIn);
    if (relicIn) {
      o += '<circle cx="' + cx + '" cy="' + (botY - 150) + '" r="76" fill="url(#lampGlow)"/>' +
        '<path d="M ' + (cx - 12) + ' ' + (botY - 198) + ' H ' + (cx + 12) + ' V ' + (botY - 172) + ' H ' + (cx + 36) + ' V ' + (botY - 150) + ' H ' + (cx + 12) + ' V ' + (botY - 112) + ' H ' + (cx - 12) + ' V ' + (botY - 150) + ' H ' + (cx - 36) + ' V ' + (botY - 172) + ' H ' + (cx - 12) + ' Z" fill="' + GOLD + '" stroke="#2b1e0d" stroke-width="3"/>';
    } else {
      o += '<path d="M ' + (cx - 20) + ' ' + (botY - 146) + ' H ' + (cx + 20) + ' M ' + cx + ' ' + (botY - 166) + ' V ' + (botY - 126) + '" stroke="' + BR + '" stroke-width="4" stroke-dasharray="5 4" opacity=".6"/>';
    }
    for (var i = -2; i <= 2; i++) o += SP.candles(cx + i * 44, botY - 48, 1, true, 0.62);
    if (active) o += '<g stroke="' + GOLD + '" stroke-width="2" opacity=".35"><line x1="' + (cx - 70) + '" y1="' + (botY - 290) + '" x2="' + (cx - 150) + '" y2="' + (botY - 320) + '"/><line x1="' + (cx + 70) + '" y1="' + (botY - 290) + '" x2="' + (cx + 150) + '" y2="' + (botY - 320) + '"/></g>';
    return o;
  };

  // 非热点槽位纯装饰（画在热点之前，绝不抢点击）
  S.deco = function (slot, kind, seed) {
    var r = S.S[slot], x = r[0], y = r[1], w = r[2], h = r[3], cx = x + w / 2, bot = y + h, o = '', i;
    if (kind === 'pillar') return SP.pillar(cx - 22, y + 16, 44, bot, '#59635c');
    if (kind === 'window') return SP.window(cx, { w: Math.min(156, w - 44), glass: '#345852', top: y + 14, sill: y + h - 24, view: 'lake', bars: true });
    if (kind === 'shelf') {
      var tall = h >= 250, sh = tall ? 230 : 112, sw = Math.min(w - 14, tall ? 160 : w - 16), sy = bot - sh - 4;
      return SP.shelf(cx - sw / 2, sy, sw, tall ? 'tall' : 'low', seed || 17);
    }
    if (kind === 'statue') {
      var sb = bot - 8, st = y + Math.max(12, h * 0.12);
      return '<rect x="' + (cx - 42) + '" y="' + (sb - 32) + '" width="84" height="32" fill="#4e5851" stroke="#181f1b" stroke-width="3"/><path d="M ' + (cx - 32) + ' ' + (sb - 32) + ' C ' + (cx - 28) + ' ' + (st + 90) + ' ' + (cx - 18) + ' ' + (st + 50) + ' ' + (cx - 12) + ' ' + (st + 44) + ' H ' + (cx + 12) + ' C ' + (cx + 18) + ' ' + (st + 50) + ' ' + (cx + 28) + ' ' + (st + 90) + ' ' + (cx + 32) + ' ' + (sb - 32) + ' Z" fill="#6c7770" stroke="#1a211d" stroke-width="3"/><circle cx="' + cx + '" cy="' + (st + 26) + '" r="20" fill="#758079" stroke="#1a211d" stroke-width="3"/><path d="M ' + (cx - 10) + ' ' + (st + 120) + ' V ' + (st + 160) + ' M ' + (cx - 18) + ' ' + (st + 134) + ' H ' + (cx + 18) + '" stroke="#4a554e" stroke-width="4"/>';
    }
    if (kind === 'barrels') {
      var bw = Math.min(66, w * 0.4), bh = Math.min(92, h * 0.55), bx = x + 10;
      o += SP.barrel(bx, bot - 6 - bh, bw, bh);
      var cw = Math.min(76, w - bw - 34), ch = Math.min(72, h * 0.45);
      o += SP.crate(x + w - cw - 10, bot - 6 - ch, cw, ch);
      return o;
    }
    if (kind === 'pipes') {
      o += SP.pipes([[x + 28, y + 12], [x + 28, y + h * 0.56], [x + w - 28, y + h * 0.56], [x + w - 28, y + h - 16]], '#6f7f74', 12);
      o += SP.valve(cx, y + h * 0.56, Math.min(24, h * 0.18), '#b3653b');
      return o;
    }
    if (kind === 'pic') {
      var motifs = ['eye', 'spiral', 'cube', 'moth', 'skull'];
      return SP.picture(cx, y + h / 2, Math.min(w - 36, 172), Math.min(h - 36, 150), motifs[(seed || 0) % 5], '#5a4228');
    }
    if (kind === 'gears') {
      for (i = 0; i < 3; i++) {
        var gx = cx + (i - 1) * Math.min(46, w * 0.26), gy = y + h * (i % 2 ? 0.38 : 0.58), gr = Math.min(32, w * 0.19, h * 0.22);
        o += '<circle cx="' + gx + '" cy="' + gy + '" r="' + gr + '" fill="none" stroke="' + BR + '" stroke-width="9" stroke-dasharray="7 4"/><circle cx="' + gx + '" cy="' + gy + '" r="' + (gr * 0.62) + '" fill="#5e4926" stroke="#24180b" stroke-width="2.5"/><circle cx="' + gx + '" cy="' + gy + '" r="5" fill="#1d140a"/>';
      }
      return o;
    }
    // 默认 alcove / niche：盲拱壁龛（不通路）或骨龛
    var isBone = kind === 'niche', aw = Math.min(w - 24, 132), ax = cx - aw / 2, at = y + 18;
    o += '<path d="M ' + ax + ' ' + bot + ' L ' + ax + ' ' + (at + 42) + ' Q ' + cx + ' ' + (at - 12) + ' ' + (ax + aw) + ' ' + (at + 42) + ' L ' + (ax + aw) + ' ' + bot + ' Z" fill="#27322e" stroke="#4d5951" stroke-width="7"/>';
    o += '<path d="M ' + ax + ' ' + bot + ' L ' + ax + ' ' + (at + 42) + ' Q ' + cx + ' ' + (at - 12) + ' ' + (ax + aw) + ' ' + (at + 42) + ' L ' + (ax + aw) + ' ' + bot + ' Z" fill="none" stroke="#1b231f" stroke-width="2.5"/>';
    if (isBone) {
      for (i = 0; i < 3; i++) {
        var sy = bot - 24 - i * Math.min(38, (h - 70) / 3);
        if (sy < at + 44) break;
        o += '<circle cx="' + (cx - 20) + '" cy="' + sy + '" r="12" fill="#cfc5ab" stroke="#1d1a14" stroke-width="2"/><circle cx="' + (cx + 18) + '" cy="' + (sy - 2) + '" r="11" fill="#bfb498" stroke="#1d1a14" stroke-width="2"/><circle cx="' + (cx - 23) + '" cy="' + sy + '" r="3" fill="#1a1610"/><circle cx="' + (cx - 16) + '" cy="' + sy + '" r="3" fill="#1a1610"/><circle cx="' + (cx + 15) + '" cy="' + (sy - 2) + '" r="3" fill="#1a1610"/><circle cx="' + (cx + 21) + '" cy="' + (sy - 2) + '" r="3" fill="#1a1610"/>';
      }
    } else o += SP.candles(cx, bot - 10, 2, true, 0.72);
    return o;
  };

  // 石砌修道院基底：湿石壳 + 拱肋 + 水垢痕 + 历史潮位线 + 地面积水反光
  S.shell = function (seed, s, opt) {
    opt = opt || {};
    var o = Art.shell({ kind: 'stone', wall1: '#565e58', wall2: '#444c47', mortar: '#2d342f', floorCol: '#242e2b', seed: seed || 11 });
    o += '<path d="M 0 96 Q 220 10 640 66 Q 1060 10 1280 96" fill="none" stroke="#2f3833" stroke-width="12" opacity=".55"/><path d="M 0 90 Q 220 8 640 62 Q 1060 8 1280 90" fill="none" stroke="#657069" stroke-width="2.5" opacity=".4"/>';
    var rng = Art.rng(seed || 7);
    o += '<g opacity=".22" fill="#1e2b27">';
    for (var i = 0; i < 12; i++) {
      var sx = 76 + rng() * 1120, sy = 64 + rng() * 120, sl = 60 + rng() * 210, sw = 8 + rng() * 20;
      if (sx > 528 && sx < 790 && sy < 110) continue;
      o += '<path d="M ' + sx.toFixed(0) + ' ' + sy.toFixed(0) + ' q ' + sw + ' ' + (sl * .4) + ' 2 ' + sl + ' l ' + (-sw * .8).toFixed(0) + ' 0 q -6 ' + (-sl * .5) + ' -2 ' + (-sl) + ' Z"/>';
    }
    o += '</g><g opacity=".14" fill="' + TEAL + '">';
    for (var j = 0; j < 8; j++) { var px = 90 + rng() * 1080, py = 80 + rng() * 380; o += '<ellipse cx="' + px.toFixed(0) + '" cy="' + py.toFixed(0) + '" rx="' + (18 + rng() * 26).toFixed(0) + '" ry="' + (10 + rng() * 16).toFixed(0) + '"/>'; }
    o += '</g>';
    // 历史最高潮位线与当前地面积水
    o += '<line x1="0" y1="472" x2="1280" y2="472" stroke="#a8cfc4" stroke-width="2.5" stroke-dasharray="12 7" opacity=".28"/>';
    var wy = s && s.flags && s.flags.waterLowered ? (opt.lowY || 598) : (opt.waterY || 568);
    if (opt.dryFloor) wy = 610;
    o += '<g pointer-events="none"><rect x="0" y="' + wy + '" width="1280" height="' + (660 - wy) + '" fill="#1d4d4b" opacity=".42"/>' +
      '<line x1="0" y1="' + wy + '" x2="1280" y2="' + wy + '" stroke="#8fe0d4" stroke-width="2.5" opacity=".55"/>';
    for (var k = 0; k < 9; k++) {
      var rx2 = 100 + k * 134, ry2 = wy + 10 + (k % 3) * 11;
      o += '<ellipse cx="' + rx2 + '" cy="' + ry2 + '" rx="' + (34 + (k % 3) * 14) + '" ry="3.5" fill="#b8f2e6" opacity=".16"/>';
      o += '<ellipse cx="' + (rx2 + 30) + '" cy="' + (wy + 16 + (k % 2) * 8) + '" rx="16" ry="4" fill="' + GOLD + '" opacity=".18"/>';
    }
    o += '</g>';
    return o;
  };

  // 透镜显影符文带（pointer-events:none，安全叠加）
  S.lensBand = function (cx, cy, labelDots) {
    var o = '<g pointer-events="none"><circle cx="' + cx + '" cy="' + cy + '" r="92" fill="url(#lensGlow)"/>';
    for (var i = 0; i < 5; i++) {
      var x = cx - 80 + i * 40, y = cy - 18 + (i % 2) * 12;
      o += '<g stroke="#9ef0dc" stroke-width="2.5" fill="none" opacity=".9"><line x1="' + x + '" y1="' + (y - 16) + '" x2="' + x + '" y2="' + (y + 16) + '"/><circle cx="' + x + '" cy="' + (y - (i % 3) * 6) + '" r="5"/><line x1="' + (x - 8) + '" y1="' + (y + 8) + '" x2="' + (x + 8) + '" y2="' + (y - 4) + '"/></g>';
    }
    if (labelDots) o += '<text x="' + cx + '" y="' + (cy + 44) + '" text-anchor="middle" font-size="22" fill="#f4d882" font-family="Georgia,serif" letter-spacing="6">' + labelDots + '</text>';
    return o + '</g>';
  };

  // LOOT_SPOTS 自动按热点所在槽位生成，圆心严格落在 rect 内
  Art.LOOT_SPOTS = Art.LOOT_SPOTS || {};
  var lootSlot = {
    nx_ledge: 'B', pz_au_rule: 'D', nx_rope_hang: 'H',
    bf_brazier: 'C', pz_au_pend: 'D', bf_cabinet: 'F',
    pz_au_water: 'D', ci_pool: 'C', pz_au_hamil: 'D',
    ci_cabinet: 'F', pz_au_orbit: 'D', sc_shelf: 'F', pz_au_slide: 'D'
  };
  Object.keys(lootSlot).forEach(function (id) {
    var r = S.S[lootSlot[id]];
    Art.LOOT_SPOTS[id] = [r[0] + r[2] / 2, r[1] + r[3] - 46, 0.72, 34];
  });
})(typeof window !== 'undefined' ? window : globalThis);
