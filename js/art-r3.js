/* 秋相场景美术 R3：星象抄经室 script（4）与水下墓穴金骨堂 crypt（4） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, H = G.H;
  Art.SCENES = Art.SCENES || {};
  var BR = '#c99a4b', BRL = '#f0cf7c', GOLD = '#e6b94c', TEAL = '#4d857e', BONE = '#efe2c0';

  function armillary(cx, cy, r, aligned, withPage) {
    var tilt = aligned ? 0 : 32;
    var o = '<ellipse cx="' + cx + '" cy="' + (cy + r + 72) + '" rx="76" ry="10" fill="#000" opacity=".35"/>' +
      '<polygon points="' + (cx - 16) + ',' + (cy + 30) + ' ' + (cx + 16) + ',' + (cy + 30) + ' ' + (cx + 24) + ',' + (cy + r + 64) + ' ' + (cx - 24) + ',' + (cy + r + 64) + '" fill="#4d3a24" stroke="#1b120a" stroke-width="3"/>' +
      '<rect x="' + (cx - 50) + '" y="' + (cy + r + 62) + '" width="100" height="16" rx="3" fill="#5d4630" stroke="#1b120a" stroke-width="3"/>';
    o += '<g transform="rotate(' + (aligned ? -18 : -42) + ' ' + cx + ' ' + cy + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.34) + '" fill="none" stroke="' + BR + '" stroke-width="7"/></g>';
    o += '<g transform="rotate(' + (aligned ? 62 : (62 + tilt)) + ' ' + cx + ' ' + cy + ')"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.86) + '" ry="' + (r * 0.28) + '" fill="none" stroke="#4d857e" stroke-width="6"/></g>';
    o += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.66) + '" ry="' + (r * 0.66) + '" fill="none" stroke="' + (aligned ? GOLD : '#b38a42') + '" stroke-width="5"/>';
    o += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.26) + '" fill="none" stroke="' + BRL + '" stroke-width="4"/>';
    o += '<line x1="' + cx + '" y1="' + (cy - r - 10) + '" x2="' + cx + '" y2="' + (cy + r + 40) + '" stroke="#3a2a18" stroke-width="5"/><circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + (aligned ? GOLD : BR) + '" stroke="#1b120a" stroke-width="3"/>';
    if (aligned) o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 14) + '" fill="url(#lensGlow)" opacity=".8"/>';
    if (withPage) o += '<g transform="rotate(-10 ' + (cx + 50) + ' ' + (cy + 54) + ')"><rect x="' + (cx + 28) + '" y="' + (cy + 32) + '" width="46" height="44" rx="2" fill="#f4e7c2" stroke="#5e4622" stroke-width="2.5"/><path d="M ' + (cx + 35) + ' ' + (cy + 44) + ' H ' + (cx + 66) + ' M ' + (cx + 35) + ' ' + (cy + 54) + ' H ' + (cx + 64) + '" stroke="#8a6b34" stroke-width="2.5"/></g><circle cx="' + (cx + 50) + '" cy="' + (cy + 52) + '" r="36" fill="' + GOLD + '" opacity=".2"/>';
    return o;
  }

  function skullRow(cx, y, n, gap) {
    var o = '';
    for (var i = 0; i < n; i++) {
      var x = cx + (i - (n - 1) / 2) * (gap || 40);
      o += '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#d8ceb2" stroke="#1e1912" stroke-width="2.5"/><rect x="' + (x - 8) + '" y="' + (y + 8) + '" width="16" height="9" rx="2" fill="#cfc4a8" stroke="#1e1912" stroke-width="2"/><circle cx="' + (x - 5) + '" cy="' + y + '" r="3.4" fill="#1b1610"/><circle cx="' + (x + 5) + '" cy="' + y + '" r="3.4" fill="#1b1610"/><path d="M ' + (x - 4) + ' ' + (y + 12) + ' V ' + (y + 16) + ' M ' + x + ' ' + (y + 12) + ' V ' + (y + 16) + ' M ' + (x + 4) + ' ' + (y + 12) + ' V ' + (y + 16) + '" stroke="#3a3226" stroke-width="1.5"/>';
    }
    return o;
  }

  // ================= 星象抄经室 script =================
  Art.SCENES.script_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(501, s, { waterY: 602, dryFloor: true });
    o += SP.web(1194, 64, 82, true) + SP.rug(662, 606, 176, 22, '#254d49');
    o += G.deco('A', 'pillar') + G.deco('F', 'shelf', 71) + G.deco('G', 'alcove');
    o += H('sc_books', 'B', SP.shelf(300, 122, 192, 'low', 61) + '<rect x="322" y="104" width="52" height="14" rx="2" fill="#6e2c22" stroke="#1b120a" stroke-width="2"/><rect x="328" y="92" width="44" height="12" rx="2" fill="#3f5b4c" stroke="#1b120a" stroke-width="2"/>' + SP.candles(452, 122, 1, true, 0.62));
    o += H('sc_armillary', 'C', armillary(396, 430, 70, !!s.flags.starsAligned, !!(s.flags.starsAligned && !root.RL.hasPage(s, 4))));
    o += H('pz_au_orbit', 'D', G.stand('au_orbit', TEAL, s.flags.pzDone_au_orbit));
    o += H('sc_window', 'E', SP.window(914, { w: 150, glass: '#2d4752', top: 100, sill: 246, view: 'moon', bars: true }) + '<path d="M 886 134 L 910 150 L 936 128" fill="none" stroke="' + BRL + '" stroke-width="2" opacity=".7"/>');
    var ast = '<circle cx="662" cy="165" r="67" fill="#7d5e2c" stroke="' + BR + '" stroke-width="5"/><circle cx="662" cy="165" r="54" fill="#263b36" stroke="' + BRL + '" stroke-width="2.5"/><circle cx="662" cy="165" r="34" fill="none" stroke="' + BR + '" stroke-width="2.5"/>';
    for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12; ast += '<line x1="' + (662 + Math.cos(a) * 56).toFixed(1) + '" y1="' + (165 + Math.sin(a) * 56).toFixed(1) + '" x2="' + (662 + Math.cos(a) * 63).toFixed(1) + '" y2="' + (165 + Math.sin(a) * 63).toFixed(1) + '" stroke="' + BRL + '" stroke-width="2"/>'; }
    ast += '<line x1="614" y1="198" x2="710" y2="132" stroke="' + GOLD + '" stroke-width="5" stroke-linecap="round"/><circle cx="662" cy="165" r="7" fill="' + BRL + '" stroke="#1d140a" stroke-width="2"/>';
    o += H('sc_astrolabe', 'H', ast);
    if (s.lensOn) o += G.lensBand(914, 176, 'VII · XV');
    return o;
  };

  Art.SCENES.script_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(502, s, { waterY: 602, dryFloor: true });
    o += SP.rug(662, 606, 150, 18, '#274f4a') + G.deco('A', 'pillar') + G.deco('D', 'pillar') + G.deco('G', 'alcove');
    // 星图挂毯（s_shelf 线索：star、eye、sun）
    var tap = '<rect x="302" y="92" width="188" height="170" rx="4" fill="#1d3438" stroke="' + BR + '" stroke-width="4"/>';
    for (var i = 0; i < 10; i++) tap += '<polygon points="' + (308 + i * 18) + ',262 ' + (317 + i * 18) + ',276 ' + (326 + i * 18) + ',262" fill="' + BR + '" stroke="#1d140a" stroke-width="1"/>';
    tap += '<path d="M 316 196 Q 360 116 476 176" fill="none" stroke="#c99a4b" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/><circle cx="344" cy="176" r="32" fill="#132528" stroke="' + BR + '" stroke-width="2"/><circle cx="396" cy="176" r="32" fill="#132528" stroke="' + BR + '" stroke-width="2"/><circle cx="448" cy="176" r="32" fill="#132528" stroke="' + BR + '" stroke-width="2"/>' +
      G.rune('star', 344, 176, 48) + G.rune('eye', 396, 176, 48) + G.rune('sun', 448, 176, 48) +
      '<path d="M 378 176 L 372 171 M 378 176 L 372 181 M 430 176 L 424 171 M 430 176 L 424 181" stroke="' + BRL + '" stroke-width="2.5" fill="none"/>';
    o += H('sc_tapestry', 'B', tap);
    var desk = SP.table(300, 192, 456, { col: '#4b3622', topCol: '#6b4e33' }) +
      '<polygon points="330,454 390,446 390,484 330,490" fill="#e8dcbc" stroke="#2b2114" stroke-width="2.5"/><polygon points="390,446 450,454 450,490 390,484" fill="#dfd0a8" stroke="#2b2114" stroke-width="2.5"/><path d="M 338 462 L 382 458 M 398 458 L 442 462" stroke="#7d5a2c" stroke-width="2"/>' +
      SP.candles(346, 448, 2, true, 0.9) + '<circle cx="432" cy="438" r="16" fill="#3c4f5c" stroke="#1b120a" stroke-width="2.5"/>';
    o += H('sc_desk', 'C', desk);
    o += H('sc_window_e', 'E', SP.window(914, { w: 150, glass: '#3b5e5b', top: 100, sill: 246, view: 'lake', bars: true }) + '<polygon points="914,124 936,164 914,204 892,164" fill="' + GOLD + '" opacity=".4"/>');
    var sh = SP.shelf(842, 344, 150, 'tall', 51) + '<rect x="856" y="456" width="126" height="124" rx="4" fill="' + (s.flags.sl_shelf_open ? '#0d1613' : '#5a412b') + '" stroke="' + (s.flags.sl_shelf_open ? BR : '#1b120a') + '" stroke-width="3.5"/>';
    if (s.flags.sl_shelf_open) sh += '<rect x="864" y="464" width="110" height="108" fill="#14201c" stroke="#3a2d1b" stroke-width="2"/>';
    else sh += '<circle cx="919" cy="518" r="24" fill="#22332e" stroke="' + BR + '" stroke-width="3"/><path d="M 919 504 L 925 516 L 919 530 L 913 516 Z" fill="' + BRL + '"/>';
    o += H('sc_shelf', 'F', sh);
    var plq = '<rect x="546" y="96" width="232" height="134" rx="6" fill="#2a3d37" stroke="' + BR + '" stroke-width="4"/><ellipse cx="662" cy="164" rx="92" ry="34" fill="none" stroke="' + BR + '" stroke-width="3"/><ellipse cx="662" cy="164" rx="58" ry="50" fill="none" stroke="#7fc7bd" stroke-width="3" transform="rotate(24 662 164)"/><circle cx="742" cy="150" r="8" fill="' + GOLD + '"/><circle cx="626" cy="124" r="7" fill="#7fc7bd"/><circle cx="662" cy="164" r="10" fill="' + BRL + '"/>';
    o += H('sc_orbit_plaque', 'H', plq);
    if (s.lensOn) o += G.lensBand(396, 120, '');
    return o;
  };

  Art.SCENES.script_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(503, s, { waterY: 602, dryFloor: true });
    o += SP.rug(662, 604, 170, 22, '#2b4f4a') + G.deco('D', 'pillar') + G.deco('E', 'pic', 1) + G.deco('G', 'shelf', 81) + G.deco('H', 'pic', 4);
    o += H('sc_gate_cl', 'A', G.arch(172, 'A', { w: 130, h: 330, openGlow: '#58b8b0' }));
    var chart = '<rect x="298" y="94" width="196" height="176" rx="4" fill="#1c2d3b" stroke="' + BR + '" stroke-width="5"/><line x1="288" y1="94" x2="504" y2="94" stroke="#8a642c" stroke-width="6"/>';
    for (var i = 0; i < 14; i++) { var sx = 314 + (i * 37) % 164, sy = 110 + (i * 53) % 144; chart += '<circle cx="' + sx + '" cy="' + sy + '" r="' + (i % 3 === 0 ? 3.2 : 2) + '" fill="' + BRL + '"/>'; }
    chart += '<path d="M 344 210 L 368 144 L 424 144 L 448 210 M 368 144 L 396 118 L 424 144" fill="none" stroke="' + GOLD + '" stroke-width="2.5" opacity=".85"/><circle cx="396" cy="118" r="6" fill="' + GOLD + '"/>';
    o += H('sc_star_chart', 'B', chart);
    var ds = SP.table(300, 192, 452, { col: '#473320', topCol: '#63482f' }) +
      '<rect x="324" y="434" width="96" height="18" rx="2" fill="#6e2c22" stroke="#1b120a" stroke-width="2.5"/><rect x="330" y="416" width="88" height="18" rx="2" fill="#3c4f63" stroke="#1b120a" stroke-width="2.5"/><path d="M 434 452 L 458 394 L 464 398 L 446 452 Z" fill="#e8dcbc" stroke="#2b2114" stroke-width="2"/><rect x="430" y="436" width="20" height="16" rx="2" fill="#1f2d29" stroke="#111" stroke-width="2"/>' + SP.candles(372, 416, 1, true, 0.55);
    o += H('sc_desk_s', 'C', ds);
    var cs = SP.pillar(900, 472, 38, 586, '#4d574f') + SP.candles(919, 472, 3, !!s.flags.scriptCandlesLit, 1.25);
    o += H('sc_candle_stand', 'F', cs);
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  Art.SCENES.script_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(504, s, { waterY: 602, dryFloor: true });
    o += SP.rug(662, 606, 150, 18, '#284d48') + G.deco('A', 'shelf', 91) + G.deco('B', 'shelf', 92) + G.deco('D', 'pillar') + G.deco('H', 'pic', 2);
    var lec = '<polygon points="342,440 340,580 366,580 372,440" fill="#4a3522" stroke="#17110b" stroke-width="3"/><polygon points="452,440 454,580 428,580 422,440" fill="#4a3522" stroke="#17110b" stroke-width="3"/><polygon points="312,392 480,392 460,446 332,446" fill="#5d432b" stroke="#17110b" stroke-width="3.5"/><polygon points="328,396 464,396 450,438 342,438" fill="#efe2c0" stroke="#3a2c1b" stroke-width="2.5"/>' +
      G.bell(396, 402, 34, { clapper: false }) + '<path d="M 358 428 Q 396 420 434 428" fill="none" stroke="#7d5a2c" stroke-width="2.5"/><rect x="316" y="564" width="160" height="20" rx="3" fill="#4a3522" stroke="#17110b" stroke-width="3"/>';
    o += H('sc_lectern', 'C', lec);
    o += H('sc_gold_picture', 'E', SP.picture(914, 176, 168, 152, 'cube', '#4d857e') + '<circle cx="914" cy="176" r="48" fill="' + GOLD + '" opacity=".12"/>');
    o += H('sc_quill_pot', 'F', SP.table(842, 152, 486, { col: '#473320', topCol: '#63482f' }) + SP.bottles(858, 486, ['#1f3b36', '#5e2d24', '#6e5424']) + '<g stroke="#e8dcbc" stroke-width="3" fill="none"><path d="M 872 446 L 856 378 M 898 446 L 904 370 M 924 446 L 942 384"/></g><rect x="860" y="440" width="76" height="46" rx="3" fill="#3b2c1e" stroke="#17110b" stroke-width="3"/>');
    o += H('sc_gate_nx', 'G', G.arch(1120, 'G', { w: 124, h: 330, grate: !s.flags.rustGateOpen, rust: true, open: s.flags.rustGateOpen, openGlow: s.flags.rustGateOpen ? GOLD : undefined }));
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  // ================= 水下墓穴与金骨堂 crypt =================
  Art.SCENES.crypt_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(601, s, { waterY: s.flags.waterLowered ? 600 : 556, waterLowered: s.flags.waterLowered });
    o += '<g opacity=".2" fill="' + GOLD + '"><circle cx="120" cy="120" r="3"/><circle cx="180" cy="150" r="2"/><circle cx="1090" cy="130" r="3"/><circle cx="1160" cy="170" r="2"/></g>';
    o += G.deco('E', 'niche', 3) + G.deco('G', 'alcove') + G.deco('H', 'niche', 4);
    o += H('cr_gate_ci', 'A', G.arch(172, 'A', { w: 130, h: 330, openGlow: '#58b8b0' }));
    o += H('cr_bone_niche', 'B', '<path d="M 312 278 V 152 Q 396 82 480 152 V 278 Z" fill="#1b2622" stroke="#5d6961" stroke-width="7"/>' + skullRow(396, 166, 3, 48) + skullRow(396, 212, 3, 44) + SP.candles(396, 266, 2, true, 0.75));
    o += H('cr_coffin_slide', 'C', G.coffin(298, 436, 196, 146, !!s.flags.cryptDoorOpen));
    o += H('pz_au_slide', 'D', G.stand('au_slide', GOLD, s.flags.pzDone_au_slide));
    // 秘印石座
    var pd = '<ellipse cx="919" cy="580" rx="78" ry="9" fill="#000" opacity=".4"/><polygon points="866,480 972,480 982,580 856,580" fill="#59645d" stroke="#181f1b" stroke-width="3.5"/><polygon points="858,458 980,458 972,480 866,480" fill="#707c73" stroke="#181f1b" stroke-width="3"/>';
    pd += '<rect x="884" y="500" width="70" height="62" rx="4" fill="#25332d" stroke="' + BR + '" stroke-width="2.5"/>';
    if (s.flags.sigilSet || s.flags.ancientSealActive) {
      pd += '<circle cx="919" cy="531" r="21" fill="' + BR + '" stroke="#1d140a" stroke-width="3"/><circle cx="919" cy="531" r="14" fill="#2c4a44" stroke="' + BRL + '" stroke-width="2"/><path d="M 912 535 C 912 528 926 528 926 535 L 929 538 H 909 Z" fill="' + GOLD + '"/>';
      if (s.flags.ancientSealActive || s.lensOn) pd += '<circle cx="919" cy="531" r="48" fill="url(#lampGlow)"/><g stroke="' + GOLD + '" stroke-width="2.5" fill="none"><circle cx="919" cy="531" r="34" opacity=".7"/><path d="M 919 487 V 497 M 919 565 V 575 M 875 531 H 885 M 953 531 H 963"/></g>';
    } else pd += '<circle cx="919" cy="531" r="16" fill="none" stroke="' + BR + '" stroke-width="2.5" stroke-dasharray="4 4" opacity=".6"/>';
    o += H('cr_seal_pedestal', 'F', pd);
    if (s.lensOn) o += G.lensBand(914, 168, '');
    return o;
  };

  Art.SCENES.crypt_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(602, s, { waterY: s.flags.waterLowered ? 598 : 562 });
    o += G.deco('A', 'pillar') + G.deco('D', 'pillar') + G.deco('G', 'niche', 2) + SP.web(86, 64, 76, false);
    // 秋相密符铜牌 935 + 9/3/5 点阵
    var plate = '<rect x="298" y="94" width="196" height="176" rx="8" fill="url(#brassG)" stroke="#24180b" stroke-width="4"/><rect x="310" y="106" width="172" height="152" rx="5" fill="#f0cf7c" stroke="#6e4d20" stroke-width="2.5"/>' +
      '<text x="396" y="176" text-anchor="middle" font-size="60" font-weight="bold" fill="#2b1e0d" font-family="Georgia,serif" letter-spacing="4">935</text>' +
      G.dots(9, 338, 218, '#3a2812', 3, 3, 10) + G.dots(3, 396, 218, '#3a2812', 3.2, 3, 11) + G.dots(5, 454, 218, '#3a2812', 3.1, 3, 10);
    o += H('cr_code_plate', 'B', plate);
    var cc = '<path d="M 308 584 V 382 Q 396 300 484 382 V 584 Z" fill="#1d2b26" stroke="#5d6961" stroke-width="7"/><rect x="304" y="506" width="184" height="16" rx="2" fill="#59645d" stroke="#19201c" stroke-width="3"/>' + SP.candles(396, 506, 5, !!s.flags.cryptCandlesLit, 1.3);
    if (!s.flags.cryptCandlesLit) cc += '<rect x="312" y="522" width="168" height="62" fill="#2f7d78" opacity=".6"/><line x1="312" y1="522" x2="480" y2="522" stroke="#9fe8dc" stroke-width="2.5" opacity=".8"/>';
    else cc += '<circle cx="396" cy="430" r="88" fill="url(#lampGlow)"/>';
    o += H('cr_candles', 'C', cc);
    o += H('cr_skull_shelf', 'E', '<rect x="826" y="98" width="176" height="158" rx="4" fill="#27342e" stroke="#4d5951" stroke-width="4"/>' + skullRow(914, 132, 3, 44) + skullRow(914, 176, 3, 44) + skullRow(914, 220, 2, 52));
    o += H('cr_niche_lock', 'F', SP.cabinet(846, 344, 146, 242, { rows: 3, cols: 1, col: '#3e3528', top: '#5c4e38', openRow: s.flags.dl_crypt_open ? 0 : undefined }) +
      (s.flags.dl_crypt_open ? '' : '<rect x="886" y="404" width="66" height="54" rx="5" fill="#1c2521" stroke="' + BR + '" stroke-width="3"/><g fill="#0d1311" stroke="' + BRL + '" stroke-width="1.8"><rect x="893" y="420" width="14" height="22" rx="2"/><rect x="912" y="420" width="14" height="22" rx="2"/><rect x="931" y="420" width="14" height="22" rx="2"/></g>'));
    // 灵视隐形点阵：6、2、8（与 d_crypt answer 一致）
    var lc = '<rect x="542" y="94" width="240" height="144" rx="6" fill="#3d4841" stroke="#252e29" stroke-width="3"/><path d="M 560 110 V 224 M 768 106 V 228 M 646 104 V 230" stroke="#2d3832" stroke-width="5" opacity=".5"/>';
    var groups = [[6, 588], [2, 662], [8, 736]];
    groups.forEach(function (g) {
      var n = g[0], gx = g[1];
      lc += '<rect x="' + (gx - 26) + '" y="114" width="52" height="98" rx="5" fill="none" stroke="#d8e2d0" stroke-width="1.5" stroke-dasharray="3 6" opacity="' + (s.lensOn ? '0' : '.22') + '"/>';
      if (s.lensOn) {
        lc += '<circle cx="' + gx + '" cy="163" r="38" fill="' + GOLD + '" opacity=".18"/><rect x="' + (gx - 26) + '" y="114" width="52" height="98" rx="5" fill="#152b27" opacity=".82" stroke="#9ef0dc" stroke-width="1.8"/>' +
          G.dots(n, gx, 163, n === 2 ? '#9ef0dc' : '#ffe08a', 5.4, 2, 20) +
          '<path d="M ' + (gx - 8) + ' 106 C ' + (gx - 8) + ' 99 ' + (gx + 8) + ' 99 ' + (gx + 8) + ' 106 L ' + (gx + 11) + ' 110 H ' + (gx - 11) + ' Z" fill="' + GOLD + '"/>';
      }
    });
    o += H('cr_lens_clue', 'H', lc);
    if (s.lensOn) o += '<g pointer-events="none"><circle cx="396" cy="180" r="80" fill="url(#lensGlow)"/><path d="M 334 250 Q 396 236 458 250" fill="none" stroke="#9ef0dc" stroke-width="2" opacity=".6"/></g>';
    return o;
  };

  Art.SCENES.crypt_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(603, s, { waterY: s.flags.waterLowered ? 600 : 552 });
    o += G.deco('A', 'pillar') + G.deco('D', 'pillar') + G.deco('G', 'niche', 5) + G.deco('H', 'pipes');
    var mur = '<rect x="298" y="96" width="196" height="172" rx="5" fill="#6e7a6d" stroke="#262f29" stroke-width="5" filter="url(#rough2)"/><rect x="310" y="108" width="172" height="148" fill="#8d957f" opacity=".7"/><path d="M 356 192 C 356 154 436 154 436 192 L 448 214 H 344 Z" fill="#3f5e55" opacity=".75"/><path d="M 316 224 Q 340 212 364 224 T 412 224 T 470 224 M 316 242 Q 340 230 364 242 T 412 242 T 470 242" fill="none" stroke="#2f6b64" stroke-width="4"/><circle cx="430" cy="134" r="16" fill="' + GOLD + '" opacity=".45"/>';
    o += H('cr_mural_wave', 'B', mur);
    o += H('cr_sarcophagus_a', 'C', G.coffin(298, 442, 196, 140, false) + '<path d="M 312 432 L 480 432" stroke="#a8cfc4" stroke-width="2" opacity=".4"/>');
    o += H('cr_grate_crypt', 'E', '<rect x="830" y="102" width="168" height="154" rx="8" fill="#18241f" stroke="#59645d" stroke-width="6"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<line x1="' + (846 + i * 27) + '" y1="106" x2="' + (846 + i * 27) + '" y2="252" stroke="#3d4842" stroke-width="7"/>'; }).join('') + '<rect x="834" y="196" width="160" height="54" fill="#2f8d88" opacity="' + (s.flags.waterLowered ? '.2' : '.7') + '"/>');
    o += H('cr_sarcophagus_b', 'F', G.coffin(842, 448, 154, 134, false) + (!s.flags.waterLowered ? '<rect x="842" y="530" width="154" height="52" fill="#2f8d88" opacity=".45"/>' : ''));
    if (s.lensOn) o += G.lensBand(914, 176, '');
    return o;
  };

  Art.SCENES.crypt_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(604, s, { waterY: s.flags.waterLowered ? 602 : 564 });
    // 金骨圣坛背景半圆金饰穹顶与马赛克拱
    o += '<path d="M 522 588 V 380 C 522 250 802 250 802 380 V 588 Z" fill="#263a33" stroke="' + BR + '" stroke-width="5" opacity=".85"/>';
    o += '<path d="M 540 588 V 384 C 540 270 784 270 784 384 V 588" fill="none" stroke="' + GOLD + '" stroke-width="2.5" stroke-dasharray="6 5" opacity=".6"/>';
    o += '<g fill="' + GOLD + '" opacity=".32">';
    for (var i = 0; i < 18; i++) { var a = Math.PI + (i / 17) * Math.PI; o += '<circle cx="' + (662 + Math.cos(a) * 128).toFixed(1) + '" cy="' + (384 + Math.sin(a) * 128).toFixed(1) + '" r="4.5"/>'; }
    o += '</g>';
    o += G.deco('B', 'niche', 6) + G.deco('F', 'statue') + G.deco('G', 'pillar') + G.deco('H', 'pic', 2);
    var bars = '<path d="M 104 584 V 330 Q 172 250 240 330 V 584 Z" fill="#0f2422" stroke="#5d6961" stroke-width="8"/><ellipse cx="172" cy="520" rx="52" ry="8" fill="none" stroke="#6fc7bd" stroke-width="2" opacity=".45"/>';
    [124, 148, 172, 196, 220].forEach(function (bx) { bars += '<line x1="' + bx + '" y1="308" x2="' + bx + '" y2="584" stroke="#2a332f" stroke-width="8"/><line x1="' + (bx - 1) + '" y1="308" x2="' + (bx - 1) + '" y2="584" stroke="#5d6961" stroke-width="2.5"/>'; });
    bars += '<rect x="108" y="418" width="128" height="10" fill="#2a332f" stroke="#141917" stroke-width="2"/>';
    o += H('cr_iron_bars', 'A', bars);
    o += H('cr_altar_candles', 'C', '<rect x="304" y="508" width="184" height="76" fill="#525d56" stroke="#181f1b" stroke-width="3"/>' + SP.candles(396, 508, 5, true, 1.25) + (s.flags.relicPlaced ? '<circle cx="396" cy="440" r="90" fill="url(#lampGlow)"/>' : ''));
    o += H('cr_reliquary', 'D', G.reliquary(662, 584, !!(s.flags.ancientSealActive || s.flags.relicPlaced), !!s.flags.relicPlaced));
    var frz = '<rect x="826" y="98" width="176" height="158" rx="6" fill="#2b3d36" stroke="' + BR + '" stroke-width="4"/>' + Art.cubeSVG(914, 162, 32, GOLD, true) +
      Art.cubeSVG(866, 222, 18, '#eef4f2', false) + Art.cubeSVG(914, 226, 18, '#46404f', false) + Art.cubeSVG(962, 222, 18, '#3b8fe8', false);
    o += H('cr_gold_frieze', 'E', frz);
    if (s.lensOn) o += G.lensBand(914, 176, 'IX · III · V');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
