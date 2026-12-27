/* 秋相终章与标题美术：titleBG、双结局四帧构图、结局字幕、玩法说明 */
(function (root) {
  'use strict';
  var Art = root.Art;
  var GOLD = '#e6b94c', BR = '#c99a4b', BRL = '#f0cf7c', TEAL = '#4d857e', WAT = '#7fd6cf', BONE = '#efe2c0';

  function defsExtra(p) {
    return '<linearGradient id="sky' + p + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (p === 'dawn' ? '#234a45' : '#0a1717') + '"/><stop offset=".55" stop-color="' + (p === 'dawn' ? '#6c9c84' : '#1f3f3a') + '"/><stop offset="1" stop-color="' + (p === 'dawn' ? '#e8c878' : '#3b6559') + '"/></linearGradient>' +
      '<linearGradient id="sea' + p + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (p === 'dawn' ? '#6fae99' : '#285952') + '"/><stop offset=".45" stop-color="#173d39"/><stop offset="1" stop-color="#081a19"/></linearGradient>' +
      '<linearGradient id="bBody' + p + '" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stop-color="#6e4e22"/><stop offset=".28" stop-color="#e0b45c"/><stop offset=".52" stop-color="#c99a4b"/><stop offset=".8" stop-color="#8b622b"/><stop offset="1" stop-color="#4e3618"/></linearGradient>' +
      '<linearGradient id="beam' + p + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8a0" stop-opacity=".42"/><stop offset="1" stop-color="#ffe8a0" stop-opacity="0"/></linearGradient>';
  }
  function bellBig(cx, cy, k, rot, opt) {
    opt = opt || {};
    var o = '<g transform="translate(' + cx + ',' + cy + ') rotate(' + (rot || 0) + ') scale(' + k + ')">';
    o += '<path d="M -18 -78 C -18 -98 18 -98 18 -78" fill="none" stroke="#8a642c" stroke-width="9"/>';
    o += '<path d="M -30 -72 C -56 -58 -58 12 -86 66 L 86 66 C 58 12 56 -58 30 -72 Z" fill="url(#bBodyx)" stroke="#1d1308" stroke-width="4.5" stroke-linejoin="round"/>';
    o += '<path d="M -44 -62 C -52 -30 -54 18 -72 60 L -52 60 C -38 18 -36 -32 -28 -62 Z" fill="' + TEAL + '" opacity=".34"/>';
    o += '<path d="M 24 -66 C 40 -30 42 18 64 62" fill="none" stroke="#fff0b8" stroke-width="5" opacity=".38" stroke-linecap="round"/>';
    o += '<path d="M -68 28 H 68 M -73 38 H 73" stroke="#5e3f18" stroke-width="3.5"/><rect x="-92" y="62" width="184" height="16" rx="5" fill="#b8893d" stroke="#1d1308" stroke-width="4"/>';
    o += '<ellipse cx="0" cy="78" rx="82" ry="9" fill="#18120b"/>';
    if (opt.clapper !== false) o += '<line x1="0" y1="66" x2="0" y2="96" stroke="#2b1e0d" stroke-width="7"/><circle cx="0" cy="99" r="14" fill="url(#brassG)" stroke="#1d1308" stroke-width="3.5"/>';
    for (var i = -4; i <= 4; i++) {
      o += '<circle cx="' + (i * 15) + '" cy="33" r="3" fill="#4b3214"/><path d="M ' + (i * 15 - 3) + ' 48 L ' + (i * 15) + ' 43 L ' + (i * 15 + 3) + ' 48" fill="none" stroke="#4b3214" stroke-width="2"/>';
    }
    return o + '</g>';
  }
  // bellBig 内部引用的渐变统一换成各 SVG 的 bBodyx -> 由调用处 defs 提供 id="bBodyx"？svgWrap 前缀替换一致，直接用固定 id bBodyBell 即可
  function bb(cx, cy, k, rot, opt, p) {
    return bellBig(cx, cy, k, rot, opt).split('url(#bBodyx)').join('url(#bBodyBell)');
  }
  function defsBell() {
    return '<linearGradient id="bBodyBell" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0" stop-color="#5f431c"/><stop offset=".26" stop-color="#f0c66e"/><stop offset=".48" stop-color="#c99a4b"/><stop offset=".76" stop-color="#875d27"/><stop offset="1" stop-color="#473011"/></linearGradient>';
  }

  // 修道院建筑群剪影（cx, baseY, scale）
  function abbey(cx, baseY, s, winCol, litRatio) {
    var o = '<g transform="translate(' + cx + ',' + baseY + ') scale(' + s + ')">';
    var st = '#121f1d', st2 = '#1a2e2b';
    o += '<polygon points="-250,0 250,0 270,34 -270,34" fill="#101c1a"/>';
    // 飞扶壁与中殿
    o += '<rect x="-118" y="-132" width="236" height="132" fill="' + st + '" stroke="#0b1412" stroke-width="2"/><polygon points="-128,-132 0,-196 128,-132" fill="' + st2 + '" stroke="#0b1412" stroke-width="2"/>';
    [-130, 130].forEach(function (bx) { o += '<path d="M ' + bx + ' 0 V -96 Q ' + (bx * 1.38) + ' -130 ' + (bx * 1.42) + ' -40 L ' + (bx * 1.52) + ' -40 V 0 Z" fill="' + st + '" stroke="#0b1412" stroke-width="2"/>'; });
    // 侧礼拜堂尖塔
    [-176, 176].forEach(function (tx) {
      o += '<rect x="' + (tx - 30) + '" y="-128" width="60" height="128" fill="' + st + '" stroke="#0b1412" stroke-width="2"/><polygon points="' + (tx - 36) + ',-128 ' + tx + ',-208 ' + (tx + 36) + ',-128" fill="' + st2 + '" stroke="#0b1412" stroke-width="2"/>';
      o += '<line x1="' + tx + '" y1="-208" x2="' + tx + '" y2="-226" stroke="' + BR + '" stroke-width="2.5"/>';
    });
    // 主钟楼与尖顶
    o += '<rect x="-44" y="-284" width="88" height="168" fill="' + st2 + '" stroke="#0b1412" stroke-width="2.5"/><polygon points="-52,-284 0,-372 52,-284" fill="' + st + '" stroke="#0b1412" stroke-width="2.5"/>';
    o += '<line x1="0" y1="-372" x2="0" y2="-396" stroke="' + GOLD + '" stroke-width="3"/><line x1="-9" y1="-387" x2="9" y2="-387" stroke="' + GOLD + '" stroke-width="3"/>';
    [-22, 22].forEach(function (wx) { o += '<path d="M ' + (wx - 10) + ' -236 V -262 Q ' + wx + ' -276 ' + (wx + 10) + ' -262 V -236 Z" fill="' + (litRatio > 0.3 ? '#f3cf78' : '#1f3532') + '" stroke="#0b1412" stroke-width="2"/>'; });
    // 玫瑰窗与尖拱长窗
    o += '<circle cx="0" cy="-112" r="24" fill="#172b28" stroke="' + BR + '" stroke-width="3"/>';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; o += '<line x1="0" y1="-112" x2="' + (Math.cos(a) * 21).toFixed(1) + '" y2="' + (-112 + Math.sin(a) * 21).toFixed(1) + '" stroke="' + BR + '" stroke-width="1.6"/>'; }
    o += '<circle cx="0" cy="-112" r="8" fill="' + (winCol || GOLD) + '" opacity="' + (0.4 + litRatio * 0.6) + '"/>';
    for (var k = -3; k <= 3; k++) {
      if (k === 0) continue;
      var on = Math.abs(k) % 2 === 1 ? litRatio > 0.2 : litRatio > 0.6;
      var lx = k * 30;
      o += '<path d="M ' + (lx - 8) + ' -26 V -64 Q ' + lx + ' -80 ' + (lx + 8) + ' -64 V -26 Z" fill="' + (on ? '#f0cf7c' : '#152724') + '" opacity="' + (on ? .88 : 1) + '" stroke="#0b1412" stroke-width="2"/>';
    }
    [-176, 176].forEach(function (tx) { o += '<path d="M ' + (tx - 9) + ' -34 V -80 Q ' + tx + ' -94 ' + (tx + 9) + ' -80 V -34 Z" fill="' + (litRatio > 0.5 ? '#f3cf78' : '#1c312d') + '" stroke="#0b1412" stroke-width="2"/>'; });
    return o + '</g>';
  }

  function waterSurface(y0, y1, gid, seed, glowX, glowW, glowCol) {
    var o = '<rect x="0" y="' + y0 + '" width="1280" height="' + (y1 - y0) + '" fill="url(#' + gid + ')"/>';
    var r = Art.rng(seed || 5);
    for (var i = 0; i < 34; i++) {
      var y = y0 + 6 + (i / 34) * (y1 - y0 - 12), w = 30 + r() * 140, x = r() * 1280;
      o += '<path d="M ' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q ' + (w * .5).toFixed(0) + ' -3 ' + w.toFixed(0) + ' 0" stroke="#a8e8dc" stroke-width="' + (1 + (y - y0) / 90).toFixed(1) + '" fill="none" opacity="' + (0.08 + r() * 0.18).toFixed(2) + '"/>';
    }
    if (glowX !== undefined) {
      o += '<ellipse cx="' + glowX + '" cy="' + (y0 + (y1 - y0) * .45) + '" rx="' + glowW + '" ry="' + ((y1 - y0) * .48) + '" fill="' + glowCol + '" opacity=".16" filter="url(#blur14)"/>';
      for (var k = 0; k < 18; k++) {
        var yy = y0 + 8 + k * ((y1 - y0 - 16) / 18), ww = glowW * (0.3 + 0.6 * Math.sin(k * 1.7 + 1)) * (1 - k / 26);
        o += '<rect x="' + (glowX - Math.abs(ww) / 2).toFixed(1) + '" y="' + yy.toFixed(1) + '" width="' + Math.max(8, Math.abs(ww)).toFixed(1) + '" height="3.5" rx="1.8" fill="' + glowCol + '" opacity="' + (0.34 - k * 0.012).toFixed(3) + '"/>';
      }
    }
    return o;
  }
  function rainLines(n, seed, w, h, col, op) {
    var r = Art.rng(seed), o = '<g stroke="' + col + '" stroke-width="1.4" opacity="' + op + '" stroke-linecap="round">';
    for (var i = 0; i < n; i++) { var x = r() * w, y = r() * h, l = 16 + r() * 26; o += '<line x1="' + x.toFixed(0) + '" y1="' + y.toFixed(0) + '" x2="' + (x - l * 0.24).toFixed(0) + '" y2="' + (y + l).toFixed(0) + '"/>'; }
    return o + '</g>';
  }
  function motes(n, seed, cx, cy, spread, col) {
    var r = Art.rng(seed), o = '';
    for (var i = 0; i < n; i++) { var x = cx + (r() - .5) * spread, y = cy + (r() - .5) * spread * .7, rr = 1.5 + r() * 3.2; o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rr.toFixed(1) + '" fill="' + col + '" opacity="' + (0.35 + r() * 0.55).toFixed(2) + '"/>'; }
    return o;
  }
  function cineFrame(inner, gid, extraD, p) {
    var d = defsBell() + '<linearGradient id="sea' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f847b"/><stop offset=".4" stop-color="#1b4a45"/><stop offset="1" stop-color="#071a18"/></linearGradient>' + (extraD || '');
    var end = '<rect width="960" height="540" filter="url(#grainF)" opacity=".11" style="mix-blend-mode:overlay"/><rect width="960" height="540" fill="url(#vig)"/>';
    return Art.svgWrap('0 0 960 540', inner + end, d, '');
  }
  function monkSil(x, y, k) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')"><ellipse cx="0" cy="2" rx="48" ry="8" fill="#000" opacity=".45"/><path d="M -30 0 C -32 -50 -28 -120 -16 -164 H 16 C 28 -120 32 -50 30 0 Z" fill="#101615" stroke="#060a09" stroke-width="3"/><path d="M -18 -162 C -18 -196 18 -196 18 -162 L 11 -152 H -11 Z" fill="#18211e" stroke="#060a09" stroke-width="3"/><circle cx="44" cy="-92" r="36" fill="url(#lampGlow)"/><rect x="37" y="-104" width="14" height="24" rx="2" fill="#f3cf78" stroke="#2b1e0d" stroke-width="2.5"/></g>';
  }

  // ---------------- 标题主视觉 ----------------
  Art.titleBG = function () {
    var inner = '<rect width="1280" height="720" fill="url(#skyT)"/>' +
      '<circle cx="640" cy="248" r="268" fill="' + GOLD + '" opacity=".1" filter="url(#blur14)"/><circle cx="640" cy="248" r="188" fill="#1c3833" stroke="' + GOLD + '" stroke-width="4" opacity=".8"/><circle cx="640" cy="248" r="196" fill="none" stroke="' + BRL + '" stroke-width="1.6" opacity=".45"/>' +
      '<path d="M 0 486 L 150 432 L 290 470 L 430 446 L 640 478 L 880 438 L 1060 468 L 1280 426 L 1280 540 L 0 540 Z" fill="#1c3733" opacity=".85"/>';
    inner += abbey(640, 494, 1.18, GOLD, 0.85);
    // 雾带压在修道院下半部
    inner += '<ellipse cx="640" cy="492" rx="620" ry="42" fill="#8fc7ba" opacity=".16" filter="url(#blur14)"/>';
    inner += waterSurface(492, 720, 'seaT', 77, 640, 210, GOLD);
    // 水中倒影的尖塔暗影
    inner += '<g opacity=".18" transform="translate(0,988) scale(1,-1)">' + abbey(640, 494, 1.18, GOLD, 0.6) + '</g>';
    // 左右两尊巨钟框景
    inner += '<g stroke="#2d2116" stroke-width="14"><line x1="108" y1="60" x2="108" y2="560"/><line x1="356" y1="60" x2="356" y2="560"/><line x1="80" y1="96" x2="384" y2="96"/></g>';
    inner += bb(232, 292, 2.05, -5, { clapper: true });
    inner += '<path d="M 232 456 C 238 500 224 534 232 566" stroke="#a8864f" stroke-width="5" fill="none" stroke-dasharray="10 4"/>';
    inner += '<g stroke="#2d2116" stroke-width="14"><line x1="920" y1="60" x2="920" y2="560"/><line x1="1176" y1="60" x2="1176" y2="560"/><line x1="892" y1="96" x2="1204" y2="96"/></g>';
    inner += bb(1048, 278, 1.9, 6, { clapper: true });
    // 涟漪环与悬浮金方块、浮灯
    for (var i = 0; i < 5; i++) inner += '<ellipse cx="' + (232 + i * 202) + '" cy="' + (606 + (i % 2) * 28) + '" rx="' + (70 + i * 12) + '" ry="' + (10 + i) + '" fill="none" stroke="' + WAT + '" stroke-width="2" opacity=".3"/>';
    inner += '<circle cx="1048" cy="140" r="70" fill="' + GOLD + '" opacity=".16" filter="url(#blur14)"/>' + Art.cubeSVG(1048, 138, 38, GOLD, true);
    [[412, 638], [836, 626], [548, 676], [978, 668]].forEach(function (p) {
      inner += '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 8) + '" rx="22" ry="4" fill="' + GOLD + '" opacity=".28"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12" ry="4" fill="#3a2c18" stroke="' + BR + '" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + (p[1] - 5) + '" r="4" fill="#ffe38a"/><circle cx="' + p[0] + '" cy="' + (p[1] - 5) + '" r="24" fill="url(#lampGlow)"/>';
    });
    inner += rainLines(130, 93, 1280, 700, '#b8e8dc', .22) + '<ellipse cx="420" cy="590" rx="360" ry="26" fill="#9fd8cc" opacity=".1" filter="url(#blur14)"/>';
    inner += '<rect width="1280" height="720" filter="url(#grainF)" opacity=".12" style="mix-blend-mode:overlay"/><rect width="1280" height="720" fill="url(#vig)"/>';
    return Art.svgWrap('0 0 1280 720', inner, defsBell() + '<linearGradient id="skyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081414"/><stop offset=".48" stop-color="#1e3f3a"/><stop offset="1" stop-color="#3b6559"/></linearGradient><linearGradient id="seaT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5c54"/><stop offset="1" stop-color="#071615"/></linearGradient>', 'title-svg');
  };

  Art.ENDING_LINES = {
    normal: ['金骨落进石槽，钟声沉了下去。', '修士提起风灯，不再数后来的人。', '湖水退了一寸，留下满地铜绿。', '你带走金方块，身后雾合拢了。'],
    true: ['五页钟谱成环，古印在水下睁开。', '沉钟第一次向上响，湖心让开了路。', '水退回湖床，台阶一级级亮起来。', '金方块飞向白夜塔，蓝火正等它。']
  };

  // ---------------- 普通结局 4 帧（独立构图） ----------------
  function normal0() {
    var o = '<rect width="960" height="540" fill="#15231f"/>';
    // 哥特拱顶透视内景
    for (var i = 0; i < 4; i++) {
      var x0 = 90 + i * 58, x1 = 870 - i * 58, yt = 30 + i * 26;
      o += '<path d="M ' + x0 + ' 540 V 200 Q ' + x0 + ' ' + (yt + 40) + ' 480 ' + yt + ' Q ' + x1 + ' ' + (yt + 40) + ' ' + x1 + ' 200 V 540" fill="none" stroke="#2e3f38" stroke-width="' + (14 - i * 2) + '" opacity=".9"/>';
    }
    o += '<polygon points="430,40 530,40 640,520 320,520" fill="url(#beamN)" opacity=".85"/><circle cx="480" cy="78" r="42" fill="url(#lampGlow)"/>';
    o += '<rect x="0" y="446" width="960" height="94" fill="#1d332e"/>';
    // 金骨圣坛与落槽圣物
    o += '<g transform="translate(480,452) scale(1.28)">' + root.Art.G.reliquary(0, 0, true, true) + '</g>';
    o += '<path d="M 470 196 H 490 V 214 H 508 V 232 H 490 V 258 H 470 V 232 H 452 V 214 H 470 Z" fill="' + GOLD + '" stroke="#2b1e0d" stroke-width="3"/><circle cx="480" cy="226" r="46" fill="url(#lampGlow)"/>';
    o += monkSil(186, 486, 1.42);
    for (var c = 0; c < 8; c++) { var cx = 260 + c * 64; o += '<ellipse cx="' + cx + '" cy="512" rx="26" ry="5" fill="' + GOLD + '" opacity=".18"/>'; }
    return cineFrame(o, 'N0', '<linearGradient id="beamN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8a0" stop-opacity=".4"/><stop offset="1" stop-color="#ffe8a0" stop-opacity="0"/></linearGradient>');
  }
  function normal1() {
    var o = '<rect width="960" height="540" fill="#0a2625"/><rect width="960" height="540" fill="url(#uwN)"/>';
    for (var i = 0; i < 7; i++) { var x = 120 + i * 120; o += '<polygon points="' + x + ',0 ' + (x + 46) + ',0 ' + (x + 180) + ',540 ' + (x + 60) + ',540" fill="#7fd6cf" opacity=".07"/>'; }
    o += '<rect x="0" y="0" width="960" height="46" fill="#a8f0e4" opacity=".28"/>';
    o += bb(480, 236, 2.5, -12, { clapper: true });
    // 气泡与水底石柱残骸
    var r = Art.rng(31);
    for (var b = 0; b < 44; b++) { var bx = 320 + r() * 340, by = 40 + r() * 400, br = 2 + r() * 6; o += '<circle cx="' + bx.toFixed(0) + '" cy="' + by.toFixed(0) + '" r="' + br.toFixed(1) + '" fill="none" stroke="#b8f5ea" stroke-width="1.8" opacity=".55"/>'; }
    o += '<g fill="#163632" stroke="#0b2321" stroke-width="3"><rect x="80" y="360" width="54" height="180"/><rect x="148" y="416" width="44" height="124"/><rect x="792" y="340" width="58" height="200"/><polygon points="760,520 860,470 890,540"/></g>';
    o += '<path d="M 0 500 Q 240 474 480 504 T 960 496 L 960 540 L 0 540 Z" fill="#0d2623"/>' + motes(50, 12, 480, 260, 640, '#e6b94c');
    for (var f = 0; f < 6; f++) { var fx = 120 + f * 140, fy = 130 + (f % 3) * 60; o += '<path d="M ' + fx + ' ' + fy + ' q 12 -7 24 0 q -12 7 -24 0 l -8 -6 v 12 Z" fill="#7fc7bd" opacity=".35"/>'; }
    return cineFrame(o, 'N1', '<linearGradient id="uwN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b7c75" stop-opacity=".65"/><stop offset=".5" stop-color="#0e3b38" stop-opacity=".5"/><stop offset="1" stop-color="#051817" stop-opacity=".8"/></linearGradient>');
  }
  function normal2() {
    var o = '<rect width="960" height="540" fill="url(#skyN2)"/><circle cx="730" cy="104" r="36" fill="#e8eef0" opacity=".85"/><circle cx="744" cy="96" r="34" fill="#223d3b"/>';
    o += '<path d="M 0 330 L 180 280 L 340 320 L 560 290 L 780 326 L 960 286 L 960 370 L 0 370 Z" fill="#27443f"/>';
    o += abbey(430, 352, 0.92, GOLD, 0.08);
    o += '<ellipse cx="430" cy="356" rx="520" ry="28" fill="#b8dcd4" opacity=".2" filter="url(#blur14)"/>';
    o += '<rect x="0" y="352" width="960" height="188" fill="url(#seaN2)"/>';
    o += '<g opacity=".14" transform="translate(0,704) scale(1,-1)">' + abbey(430, 352, 0.92, GOLD, 0.05) + '</g>';
    for (var i = 0; i < 20; i++) o += '<line x1="' + (40 + i * 46) + '" y1="' + (380 + (i % 5) * 24) + '" x2="' + (110 + i * 46) + '" y2="' + (380 + (i % 5) * 24) + '" stroke="#9fd8cc" stroke-width="1.5" opacity=".18"/>';
    // 前景废弃石码头
    o += '<polygon points="0,540 0,462 300,438 360,540" fill="#1b2825" stroke="#0d1513" stroke-width="3"/><line x1="56" y1="456" x2="56" y2="368" stroke="#26211a" stroke-width="9"/><path d="M 56 380 H 92" stroke="#26211a" stroke-width="6"/><rect x="84" y="380" width="16" height="26" fill="#3d3526" stroke="#14110b" stroke-width="2"/>';
    o += '<ellipse cx="500" cy="382" rx="460" ry="24" fill="#c8ebe2" opacity=".16" filter="url(#blur14)"/>';
    return cineFrame(o, 'N2', '<linearGradient id="skyN2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182c2c"/><stop offset=".7" stop-color="#395d56"/><stop offset="1" stop-color="#5d7f72"/></linearGradient><linearGradient id="seaN2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5750"/><stop offset="1" stop-color="#0b1f1d"/></linearGradient>');
  }
  function normal3() {
    var o = '<rect width="960" height="540" fill="url(#skyN3)"/>';
    // 门洞外湖光与远山
    o += '<path d="M 620 470 L 620 210 Q 620 100 748 84 Q 876 100 876 210 L 876 470 Z" fill="#7fa99c"/>';
    o += '<path d="M 620 330 L 688 284 L 754 316 L 822 270 L 876 302 V 470 H 620 Z" fill="#567f74"/><rect x="620" y="336" width="256" height="134" fill="#46756c"/>';
    // 湿石板路与石门框
    o += '<rect x="0" y="430" width="960" height="110" fill="#1c2e2a"/><polygon points="540,540 620,430 876,430 960,540" fill="#2c4c45"/>';
    o += '<path d="M 560 540 V 204 C 560 52 936 52 936 204 V 540" fill="none" stroke="#22332e" stroke-width="76"/><path d="M 592 540 V 208 C 592 92 904 92 904 208 V 540" fill="none" stroke="#4c6259" stroke-width="10"/>';
    // 拱门左侧石柱与苔痕
    o += '<rect x="0" y="0" width="548" height="540" fill="#172622" opacity=".88"/><g stroke="#2c423b" stroke-width="3"><line x1="0" y1="120" x2="548" y2="120"/><line x1="0" y1="250" x2="548" y2="250"/><line x1="0" y1="380" x2="548" y2="380"/></g>';
    // 旅人背影提灯托金方块
    o += '<ellipse cx="452" cy="486" rx="66" ry="10" fill="#000" opacity=".45"/><path d="M 414 484 C 412 414 420 350 434 328 H 470 C 484 350 492 414 490 484 Z" fill="#16211e" stroke="#090e0c" stroke-width="3.5"/><circle cx="452" cy="310" r="22" fill="#1c2925" stroke="#090e0c" stroke-width="3"/><path d="M 432 302 Q 452 278 472 302" fill="#24352f"/>';
    o += '<path d="M 486 372 L 524 356" stroke="#16211e" stroke-width="14" stroke-linecap="round"/>' + Art.cubeSVG(540, 348, 26, GOLD, true) + '<circle cx="540" cy="348" r="80" fill="url(#lampGlow)"/>';
    o += '<path d="M 418 380 L 392 398" stroke="#16211e" stroke-width="12" stroke-linecap="round"/><rect x="378" y="396" width="20" height="30" rx="2" fill="#f3cf78" stroke="#2b1e0d" stroke-width="3"/><circle cx="388" cy="410" r="48" fill="url(#lampGlow)"/>';
    o += '<ellipse cx="540" cy="492" rx="46" ry="7" fill="' + GOLD + '" opacity=".28"/><ellipse cx="388" cy="498" rx="34" ry="5" fill="' + GOLD + '" opacity=".2"/>';
    return cineFrame(o, 'N3', '<linearGradient id="skyN3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc4b6"/><stop offset="1" stop-color="#e8d8a4"/></linearGradient>');
  }

  // ---------------- 真结局 4 帧（独立构图） ----------------
  function true0() {
    var o = '<rect width="960" height="540" fill="#1b2016"/><circle cx="480" cy="236" r="250" fill="' + GOLD + '" opacity=".18" filter="url(#blur14)"/>';
    // 古钟秘印大圆阵
    o += '<g stroke="' + GOLD + '" fill="none"><circle cx="480" cy="236" r="168" stroke-width="5"/><circle cx="480" cy="236" r="146" stroke-width="2"/><circle cx="480" cy="236" r="104" stroke-width="3" stroke-dasharray="8 6"/><polygon points="480,74 620,318 340,318" stroke-width="3"/><polygon points="480,398 620,154 340,154" stroke-width="3"/></g>';
    for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12; o += '<line x1="' + (480 + Math.cos(a) * 148).toFixed(1) + '" y1="' + (236 + Math.sin(a) * 148).toFixed(1) + '" x2="' + (480 + Math.cos(a) * 164).toFixed(1) + '" y2="' + (236 + Math.sin(a) * 164).toFixed(1) + '" stroke="' + BRL + '" stroke-width="3"/>'; }
    o += bb(480, 224, 1.05, 0, { clapper: false });
    // 五页残页环绕成弧
    for (var p = 0; p < 5; p++) {
      var a2 = Math.PI * (1.08 + p * 0.21), px = 480 + Math.cos(a2) * 250, py = 250 + Math.sin(a2) * 190;
      o += '<g transform="translate(' + px.toFixed(1) + ',' + py.toFixed(1) + ') rotate(' + (p * 14 - 28) + ')"><circle r="56" fill="' + GOLD + '" opacity=".22"/><rect x="-28" y="-38" width="56" height="76" rx="4" fill="#f6e8c2" stroke="' + GOLD + '" stroke-width="4"/><path d="M -14 -18 C -14 -28 14 -28 14 -18 L 20 -4 H -20 Z" fill="' + BR + '"/><path d="M -16 10 Q -8 4 0 10 T 16 10 M -16 20 Q -8 14 0 20 T 16 20" fill="none" stroke="#3c8c83" stroke-width="3"/><circle cx="' + (-14 + p * 7) + '" cy="30" r="3.5" fill="#2b1e0d"/></g>';
    }
    o += '<rect x="0" y="466" width="960" height="74" fill="#243329"/><polygon points="480,466 260,540 700,540" fill="' + GOLD + '" opacity=".1"/>';
    // 跪伏修士剪影
    o += '<g transform="translate(480,500)"><ellipse cx="0" cy="12" rx="76" ry="10" fill="#000" opacity=".4"/><path d="M -54 12 C -52 -24 -22 -56 12 -60 L 44 -38 L 54 12 Z" fill="#101715" stroke="#060a09" stroke-width="3"/><circle cx="34" cy="-56" r="20" fill="#18211e" stroke="#060a09" stroke-width="3"/></g>';
    o += motes(60, 44, 480, 250, 760, BRL);
    return cineFrame(o, 'T0');
  }
  function true1() {
    var o = '<rect width="960" height="540" fill="url(#skyT1)"/>';
    // 天空金色声浪同心环
    for (var i = 0; i < 6; i++) o += '<ellipse cx="480" cy="200" rx="' + (110 + i * 74) + '" ry="' + (46 + i * 32) + '" fill="none" stroke="' + GOLD + '" stroke-width="' + (5 - i * 0.6) + '" opacity="' + (0.7 - i * 0.1) + '"/>';
    // 湖水喷涌水冠
    o += '<path d="M 0 420 Q 120 350 210 398 Q 260 290 320 380 Q 390 260 480 360 Q 570 250 646 380 Q 712 294 762 400 Q 860 350 960 418 L 960 540 L 0 540 Z" fill="#4bb0a5" opacity=".85"/>';
    o += bb(480, 158, 2.35, 14, { clapper: true });
    o += Art.cubeSVG(494, 340, 30, GOLD, true);
    o += '<rect x="0" y="434" width="960" height="106" fill="url(#seaT1)"/>';
    for (var b = 0; b < 36; b++) { var r = Art.rng(b + 9), bx = 220 + r() * 520, by = 420 + r() * 110; o += '<circle cx="' + bx.toFixed(0) + '" cy="' + by.toFixed(0) + '" r="' + (2 + r() * 5).toFixed(1) + '" fill="#d8fff6" opacity=".5"/>'; }
    o += motes(70, 88, 480, 220, 900, BRL);
    return cineFrame(o, 'T1', '<linearGradient id="skyT1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#163835"/><stop offset=".6" stop-color="#527f6c"/><stop offset="1" stop-color="#e2bd66"/></linearGradient><linearGradient id="seaT1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b9c92"/><stop offset="1" stop-color="#0e3430"/></linearGradient>');
  }
  function true2() {
    var o = '<rect width="960" height="540" fill="url(#skyT2)"/><circle cx="480" cy="120" r="64" fill="#fff1c4" opacity=".9"/><circle cx="480" cy="120" r="150" fill="' + GOLD + '" opacity=".2" filter="url(#blur14)"/>';
    // 六道金色光柱落在六座塔顶
    [220, 330, 480, 630, 740, 480].forEach(function (x, i) { var ty = i === 5 ? 210 : 268 + (i % 2) * 26; o += '<polygon points="' + (x - 14) + ',40 ' + (x + 14) + ',40 ' + (x + 46) + ',' + (ty + 120) + ' ' + (x - 46) + ',' + (ty + 120) + '" fill="' + GOLD + '" opacity=".16"/>'; });
    o += '<path d="M 0 340 L 160 290 L 320 330 L 640 326 L 820 286 L 960 336 V 540 H 0 Z" fill="#6b8d78"/>';
    o += abbey(480, 384, 1.32, GOLD, 1);
    // 退水露出的层层白石台基与大阶梯
    o += '<g fill="#b8bfa8" stroke="#5e6c5e" stroke-width="2.5"><rect x="190" y="384" width="580" height="22"/><rect x="150" y="406" width="660" height="22"/><rect x="110" y="428" width="740" height="22"/><rect x="70" y="450" width="820" height="22"/><rect x="30" y="472" width="900" height="22"/></g>';
    for (var s = 0; s < 6; s++) o += '<rect x="' + (430 - s * 26) + '" y="' + (384 + s * 19) + '" width="' + (100 + s * 52) + '" height="18" fill="#d8d9bd" stroke="#6b7562" stroke-width="2"/>';
    o += '<rect x="0" y="500" width="960" height="40" fill="#4f9c90"/>';
    o += '<path d="M 40 92 Q 150 58 260 88 M 700 86 Q 820 54 930 92" fill="none" stroke="#fff6d8" stroke-width="12" stroke-linecap="round" opacity=".5"/>';
    for (var f = 0; f < 9; f++) { var fx = 220 + f * 64, fy = 74 + Math.abs(f - 4) * 11; o += '<path d="M ' + (fx - 10) + ' ' + fy + ' Q ' + fx + ' ' + (fy - 8) + ' ' + (fx + 10) + ' ' + fy + '" fill="none" stroke="#2b463e" stroke-width="2.2"/>'; }
    return cineFrame(o, 'T2', '<linearGradient id="skyT2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6b66"/><stop offset=".55" stop-color="#8ec2a2"/><stop offset="1" stop-color="#f4dc92"/></linearGradient>');
  }
  function true3() {
    var o = '<rect width="960" height="540" fill="url(#skyT3)"/>';
    // 左侧金色暮光，右侧极地蓝光与极光
    o += '<path d="M 560 0 Q 520 140 600 260 T 580 540 L 960 540 L 960 0 Z" fill="#14324a" opacity=".65"/><path d="M 600 80 Q 760 10 920 96 M 640 120 Q 790 60 940 132" fill="none" stroke="#5ab8f5" stroke-width="16" opacity=".22" filter="url(#blur6)"/>';
    // 远处白夜塔剪影与蓝火
    o += '<g transform="translate(780,330)"><polygon points="-58,0 58,0 44,-250 -44,-250" fill="#101c28" stroke="#070e16" stroke-width="3"/><polygon points="-52,-250 0,-356 52,-250" fill="#13283a" stroke="#070e16" stroke-width="3"/><rect x="-64" y="-270" width="128" height="24" fill="#1a3448"/><path d="M -16 -350 C -26 -382 -6 -394 0 -414 C 12 -392 28 -376 16 -350 Z" fill="#3b8fe8" stroke="#9ed4ff" stroke-width="2.5"/><circle cx="0" cy="-382" r="90" fill="#3b8fe8" opacity=".28" filter="url(#blur14)"/><g fill="#3b8fe8" opacity=".7"><rect x="-22" y="-210" width="12" height="34" rx="6"/><rect x="10" y="-210" width="12" height="34" rx="6"/><rect x="-6" y="-140" width="12" height="34" rx="6"/></g></g>';
    o += '<path d="M 0 338 L 160 310 L 320 334 L 520 322 L 660 338 L 960 334 V 540 H 0 Z" fill="#1b3537"/>';
    o += '<rect x="0" y="338" width="960" height="202" fill="url(#seaT3)"/>';
    // 左侧金方块门座与横跨湖面的金色光桥
    o += '<polygon points="0,540 0,392 220,372 286,540" fill="#2a2c24" stroke="#171812" stroke-width="3"/><rect x="62" y="318" width="110" height="64" fill="#4d574e" stroke="#1a211d" stroke-width="3"/>' + Art.cubeSVG(117, 292, 44, GOLD, true);
    o += '<path d="M 170 336 Q 470 180 780 212" fill="none" stroke="' + GOLD + '" stroke-width="34" opacity=".2" filter="url(#blur14)"/><path d="M 170 336 Q 470 180 780 212" fill="none" stroke="' + BRL + '" stroke-width="7" opacity=".9"/><path d="M 170 352 Q 470 198 780 226" fill="none" stroke="' + GOLD + '" stroke-width="3" opacity=".65"/>';
    for (var i = 0; i < 22; i++) { var t = i / 22, x = (1 - t) * (1 - t) * 170 + 2 * (1 - t) * t * 470 + t * t * 780, y = (1 - t) * (1 - t) * 336 + 2 * (1 - t) * t * 180 + t * t * 212; o += '<circle cx="' + x.toFixed(1) + '" cy="' + (y - 8 - (i % 4) * 9).toFixed(1) + '" r="3.2" fill="' + BRL + '"/>'; }
    o += '<ellipse cx="780" cy="370" rx="90" ry="28" fill="#3b8fe8" opacity=".24" filter="url(#blur14)"/><ellipse cx="160" cy="380" rx="120" ry="30" fill="' + GOLD + '" opacity=".2" filter="url(#blur14)"/>';
    return cineFrame(o, 'T3', '<linearGradient id="skyT3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2d574c"/><stop offset=".45" stop-color="#6c8d72"/><stop offset=".62" stop-color="#2f627a"/><stop offset="1" stop-color="#102a44"/></linearGradient><linearGradient id="seaT3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#355e4e"/><stop offset=".5" stop-color="#285952"/><stop offset="1" stop-color="#102c42"/></linearGradient>');
  }
  var SLIDES = { normal: [normal0, normal1, normal2, normal3], true: [true0, true1, true2, true3] };
  Art.endingSlide = function (which, idx) {
    var arr = SLIDES[which] || SLIDES.normal, fn = arr[idx] || arr[0];
    return fn();
  };

  Art.helpHTML = function (s) {
    var lensState = s && (s.flags.lensUnlocked || (s.inventory || []).indexOf('aqua_prism') >= 0)
      ? '已持有圣水棱镜：点右上角「灵视」切换显影，能照出骨堂东墙湿石上的隐形点阵并唤醒古钟秘印。'
      : '棱镜尚未制成：空瓶在受洗石盆打水，滤布配炭芯成滤筒滤出澄水，再与星图符锁暗格的三棱铜框合成圣水棱镜。';
    var html = '<div class="doc-paper" style="text-align:left;line-height:1.8">' +
      '<h3 style="margin-top:0">沉钟院特写版 · 玩法</h3>' +
      '<p><b>两房四面与罗盘</b>：全篇只有「前庭钟廊」（暖灰石墙苔绿裙）与「水下骨堂」（青黑釉砖水波光）两间房，各四面墙；点两侧 ‹ › 或按 ← → 只在当前房里转身，左上角小罗盘亮金格与右上角色点标出所在房与朝向。</p>' +
      '<p><b>唯一互通门</b>：两房之间只有一扇永远通行的门——前庭东墙铜牌写「骨堂」的水波石门通水下骨堂（落在西墙），骨堂西墙铜牌写「前庭」的火把石门通前庭钟廊（落在东墙）。</p>' +
      '<p><b>柜子特写 · 长按拉开</b>：空手点带抽屉把手的柜子或木箱，镜头会拉近到整屏只剩这只柜子。把鼠标放在抽屉面板上<b>按住左键约 0.65 秒</b>（也可按住往下拖），进度环转满抽屉拉开；再亲手点里面带 ▼ 的物件图标才收进背包。有的抽屉是空的。</p>' +
      '<p><b>不自动退出与挂锁柜</b>：拉开抽屉、拿完东西<b>不会自动回房间</b>，点屏幕下方正中的金色<b>向下箭头 ↓</b>（或按 Esc / ↓ 键）才回到刚才那面墙。挂锁柜（如挂锁铜柜）进特写后，先在右侧背包点钥匙选中，再点柜顶挂锁；也可在房间里选钥匙直接点柜子开锁并顺势拉近。</p>' +
      '<p><b>右侧竖背包与折叠</b>：背包竖贴屏幕最右，<b>每列 6 格</b>；超过 6 件分出第二列。右下角的<b>向左箭头 ←</b>按钮负责折叠：物品多于 6 件时点一下只留第一列、按钮显示 <b>+N</b> 角标（再点展开）；物品不超过 6 件时点它会把整条背包收起。</p>' +
      '<p><b>组合与圣水棱镜 · 灵视</b>：背包里两件道具互点可组合（滤布+炭芯、浊水+滤筒、澄水+铜框、麻绳+铁钩、火石+干绒）。' + lensState + '</p>' +
      '<p><b>双结局 · 必须先沉钟再归相</b>：骨堂北墙金骨圣坛通往「沉钟」（普通）与「归相」（真结局）。面板上方标签可切换两套带名条件清单，按钮亮绿表示可开、灰暗表示条件未齐（点灰钮只给提示、不触发结局，面板也不跳动）。<b>「归相」无法直通</b>：必须先完成一次<b>沉钟</b>，在结算卡点<b>「回到门前」</b>，再做封后仪式——骨堂北墙金骨圣坛前阶点 ▼ 收<b>沉钟铜鳞</b> → 穿门回前庭北墙受洗石盆，用铜鳞泡成<b>鸣金圣露</b>并点 ▼ 收走 → 到前庭南墙<b>大主钟</b>浇圣露唤醒钟鸣 → 回骨堂圣坛开启「归相」（同时需五张残页齐全、古钟秘印已嵌座并用灵视唤醒）。</p>' +
      '<p><b>提示与自动收纳</b>：右上「提示」给三级方向提示，机关里的 ? 给分级提示；火油、抓钩、点完两处烛台的火绒盒等一次性工具用完会自动收走。进度自动保存。</p>' +
      '</div><div class="modal-btns"><button class="btn btn-primary" data-close-modal="1">合上</button></div>';
    return { title: '玩法说明', sub: '秋相 · 沉钟院特写版', html: html };
  };
  Art.titleFootText = function (meta) {
    meta = meta || {};
    var keys = ['spring', 'summer', 'autumn', 'winter'], n = 0;
    keys.forEach(function (k) { if (meta[k] && (meta[k].normal || meta[k].true)) n++; });
    return '湖之四相 第三相 · 2 房 8 面 · 长按开柜 · 双结局 · 星图进度 ' + n + '/4';
  };
})(typeof window !== 'undefined' ? window : globalThis);
