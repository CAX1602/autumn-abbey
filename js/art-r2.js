/* 秋相场景美术 R2：圣水蓄池 cistern（4）与回廊庭院 cloister（4） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, H = G.H;
  Art.SCENES = Art.SCENES || {};
  var BR = '#c99a4b', BRL = '#f0cf7c', GOLD = '#e6b94c', TEAL = '#4d857e', COPPER = '#a96838';

  function pointedArch(cx, bot, w, h, fill, stroke) {
    var x = cx - w / 2, t = bot - h, sh = t + w * 0.52;
    return '<path d="M ' + x + ' ' + bot + ' L ' + x + ' ' + sh + ' Q ' + (x + w * 0.12) + ' ' + (t + 14) + ' ' + cx + ' ' + t + ' Q ' + (x + w * 0.88) + ' ' + (t + 14) + ' ' + (x + w) + ' ' + sh + ' L ' + (x + w) + ' ' + bot + ' Z" fill="' + fill + '" stroke="' + (stroke || '#1b231f') + '" stroke-width="3"/>';
  }
  function arcadePanel(cx, r) {
    var o = pointedArch(cx, r[1] + r[3] - 4, r[2] - 30, r[3] - 24, '#3c615b', '#232d28');
    var x = cx - (r[2] - 30) / 2, bot = r[1] + r[3] - 4;
    o += '<rect x="' + (x + 6) + '" y="' + (bot - 62) + '" width="' + (r[2] - 42) + '" height="62" fill="#28524e" opacity=".7"/><path d="M ' + (x + 4) + ' ' + (bot - 64) + ' L ' + (x + 40) + ' ' + (bot - 92) + ' L ' + (x + 78) + ' ' + (bot - 70) + ' L ' + (x + 118) + ' ' + (bot - 100) + ' L ' + (x + r[2] - 34) + ' ' + (bot - 64) + ' Z" fill="#2c4642" opacity=".8"/>';
    o += '<circle cx="' + (cx + 22) + '" cy="' + (r[1] + 58) + '" r="16" fill="#e8eef0" opacity=".38"/>';
    o += SP.pillar(x - 12, r[1] + 46, 22, bot, '#5d6961') + SP.pillar(x + r[2] - 40, r[1] + 46, 22, bot, '#5d6961');
    return o;
  }

  // ================= 圣水蓄池 cistern =================
  Art.SCENES.cistern_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(301, s, { waterY: s.flags.waterLowered ? 600 : 552 });
    o += SP.pipes([[80, 72], [1200, 72]], '#6d7f73', 16) + SP.pipes([[96, 72], [96, 210]], COPPER, 14);
    o += G.deco('F', 'barrels') + G.deco('G', 'alcove');
    o += H('ci_gate_bf', 'A', G.arch(172, 'A', { w: 130, h: 330, openGlow: GOLD }));
    o += H('ci_pipe_gauge', 'B', SP.pipes([[318, 100], [318, 246], [474, 246], [474, 104]], COPPER, 14) +
      '<rect x="340" y="124" width="112" height="92" rx="6" fill="#1e2d29" stroke="' + BR + '" stroke-width="4"/><rect x="356" y="138" width="18" height="64" fill="#58b8b0" opacity=".85"/><g stroke="#e8dcbc" stroke-width="2"><line x1="384" y1="144" x2="436" y2="144"/><line x1="384" y1="158" x2="426" y2="158"/><line x1="384" y1="172" x2="436" y2="172"/><line x1="384" y1="186" x2="426" y2="186"/></g>');
    // 巨型蓄水池（剖面水位随 waterLowered 改变）
    var low = !!s.flags.waterLowered, wy = low ? 506 : 392;
    var pool = '<ellipse cx="396" cy="582" rx="112" ry="8" fill="#000" opacity=".4"/><rect x="292" y="366" width="208" height="18" rx="4" fill="#6d7870" stroke="#1a211d" stroke-width="3"/><rect x="292" y="382" width="18" height="202" fill="#5d6860" stroke="#1a211d" stroke-width="3"/><rect x="482" y="382" width="18" height="202" fill="#4b554e" stroke="#1a211d" stroke-width="3"/><rect x="292" y="570" width="208" height="14" fill="#4b554e" stroke="#1a211d" stroke-width="3"/>' +
      '<rect x="310" y="' + wy + '" width="172" height="' + (570 - wy) + '" fill="#2f8d88" opacity=".78"/><ellipse cx="396" cy="' + wy + '" rx="86" ry="7" fill="#7fe0d4" opacity=".85"/>' +
      '<g stroke="' + BR + '" stroke-width="4"><line x1="454" y1="380" x2="454" y2="568"/><line x1="474" y1="380" x2="474" y2="568"/></g>' +
      (low ? '<g stroke="' + BR + '" stroke-width="3"><line x1="454" y1="516" x2="474" y2="516"/><line x1="454" y1="538" x2="474" y2="538"/><line x1="454" y1="560" x2="474" y2="560"/></g>' : '<g fill="#b7efe4" opacity=".45"><circle cx="360" cy="480" r="4"/><circle cx="378" cy="520" r="3"/><circle cx="340" cy="440" r="5"/></g>');
    if (!s.flags.cisternSalvaged) pool += '<rect x="374" y="546" width="34" height="20" rx="3" fill="' + BR + '" stroke="#1d140a" stroke-width="2.5"/><circle cx="391" cy="556" r="4" fill="#2b1e0d"/>';
    o += H('ci_pool', 'C', pool);
    o += H('pz_au_water', 'D', G.stand('au_water', '#58b8b0', s.flags.pzDone_au_water));
    o += H('ci_window', 'E', SP.window(914, { w: 150, glass: '#4a7d74', top: 100, sill: 246, view: 'lake', bars: true }));
    var vr = SP.pipes([[576, 150], [748, 150]], COPPER, 18);
    [600, 662, 724].forEach(function (vx) { vr += SP.valve(vx, 150, 22, s.flags.waterLowered ? TEAL : '#b34b34'); });
    o += H('ci_valve_rack', 'H', vr + SP.pipes([[600, 190], [600, 228], [724, 228], [724, 190]], '#6f7f74', 10));
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  Art.SCENES.cistern_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(302, s, { waterY: 566 });
    o += SP.pipes([[70, 84], [1210, 84]], '#6d7f73', 14) + G.deco('A', 'pillar') + G.deco('D', 'pipes') + G.deco('G', 'alcove');
    // 三列铜珠算盘标尺（4、7、2）
    var g = '<rect x="298" y="96" width="196" height="174" rx="6" fill="#21322d" stroke="' + BR + '" stroke-width="4.5"/>';
    [342, 396, 450].forEach(function (gx) { g += '<line x1="' + gx + '" y1="112" x2="' + gx + '" y2="244" stroke="#7c6136" stroke-width="3"/>'; });
    g += G.dots(4, 342, 176, BRL, 6, 1, 23) + G.dots(7, 396, 176, BRL, 5.5, 1, 19) + G.dots(2, 450, 176, BRL, 6, 1, 26);
    g += '<g stroke="#7fc7bd" stroke-width="2" opacity=".7"><line x1="326" y1="254" x2="358" y2="254"/><line x1="380" y1="254" x2="412" y2="254"/><line x1="434" y1="254" x2="466" y2="254"/></g>';
    o += H('ci_gauge', 'B', g);
    o += H('ci_crate', 'C', '<ellipse cx="396" cy="580" rx="104" ry="8" fill="#000" opacity=".35"/>' + SP.crate(300, 470, 128, 110) + SP.barrel(432, 472, 64, 108) + '<path d="M 314 462 Q 352 440 398 464" fill="none" stroke="#8c6e42" stroke-width="6"/>');
    o += H('ci_pipe_window', 'E', '<circle cx="914" cy="176" r="72" fill="#3a4a45" stroke="#1b231f" stroke-width="6"/><circle cx="914" cy="176" r="56" fill="#2c6460" stroke="' + BR + '" stroke-width="4"/><path d="M 862 190 Q 888 178 914 190 T 966 190" fill="none" stroke="#9fe8dc" stroke-width="3" opacity=".7"/><line x1="914" y1="120" x2="914" y2="232" stroke="#3a2a18" stroke-width="5"/><line x1="858" y1="176" x2="970" y2="176" stroke="#3a2a18" stroke-width="5"/>');
    o += H('ci_cabinet', 'F', SP.cabinet(846, 344, 146, 242, { rows: 3, cols: 1, col: '#4c3d28', top: '#6a5437', openRow: s.flags.dl_cistern_open ? 1 : undefined }) +
      (s.flags.dl_cistern_open ? '' : '<rect x="892" y="414" width="54" height="48" rx="5" fill="#1e2824" stroke="' + BR + '" stroke-width="3"/><circle cx="919" cy="438" r="14" fill="' + BR + '" stroke="#1d140a" stroke-width="2.5"/><line x1="919" y1="426" x2="919" y2="436" stroke="#1d140a" stroke-width="3"/>'));
    o += H('ci_siphon', 'H', '<path d="M 584 236 V 152 C 584 102 740 102 740 152 V 236" fill="none" stroke="#151b18" stroke-width="28" stroke-linecap="round"/><path d="M 584 236 V 152 C 584 102 740 102 740 152 V 236" fill="none" stroke="' + COPPER + '" stroke-width="20" stroke-linecap="round"/><circle cx="662" cy="124" r="24" fill="#e8dcbc" stroke="#24180b" stroke-width="4"/><line x1="662" cy="124" x2="676" y2="110" stroke="#a83224" stroke-width="3.5"/>');
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  Art.SCENES.cistern_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(303, s, { waterY: s.flags.waterLowered ? 598 : 548 });
    o += SP.pipes([[80, 74], [1210, 74]], '#5f7267', 16) + G.deco('A', 'pillar') + G.deco('D', 'pipes') + G.deco('F', 'barrels') + G.deco('H', 'pipes');
    o += H('ci_chain_wheel', 'B', '<line x1="396" y1="92" x2="396" y2="122" stroke="#333b37" stroke-width="8"/><circle cx="396" cy="168" r="44" fill="none" stroke="#3c4440" stroke-width="10"/><circle cx="396" cy="168" r="44" fill="none" stroke="#7a8680" stroke-width="4" stroke-dasharray="5 6"/><circle cx="396" cy="168" r="12" fill="' + BR + '" stroke="#1d140a" stroke-width="3"/><line x1="396" y1="212" x2="396" y2="266" stroke="#3c4440" stroke-width="6" stroke-dasharray="6 4"/>');
    var sluice = '<rect x="296" y="356" width="200" height="228" rx="6" fill="#4a554e" stroke="#19201c" stroke-width="3.5"/><rect x="316" y="376" width="160" height="192" fill="#172c29" stroke="#1a211d" stroke-width="3"/>';
    if (!s.flags.waterLowered) sluice += '<rect x="318" y="424" width="156" height="144" fill="#2f8d88" opacity=".8"/><path d="M 322 432 Q 350 422 380 432 T 470 432" fill="none" stroke="#b7efe4" stroke-width="3"/>';
    else sluice += '<g fill="#65726a" stroke="#242c28" stroke-width="2"><rect x="324" y="530" width="144" height="38"/><rect x="324" y="492" width="144" height="36"/></g><path d="M 334 506 L 456 506" stroke="#a8cfc4" stroke-width="2" opacity=".5"/>';
    for (var i = 0; i < 5; i++) sluice += '<rect x="' + (330 + i * 30) + '" y="' + (s.flags.waterLowered ? 384 : 366) + '" width="10" height="' + (s.flags.waterLowered ? 110 : 56) + '" fill="#454f4a" stroke="#151b18" stroke-width="2"/>';
    o += H('ci_sluice_gate', 'C', sluice);
    o += H('ci_lantern', 'E', '<path d="M 880 104 H 948 L 914 132" fill="none" stroke="#2b332f" stroke-width="6"/>' + SP.lamp(914, 178, true) + '<circle cx="914" cy="178" r="58" fill="url(#lampGlow)"/>');
    var steps = s.flags.waterLowered ? '<g fill="#4f5c54" stroke="#1a221e" stroke-width="2.5"><polygon points="1066,560 1174,560 1180,586 1060,586"/><polygon points="1074,536 1166,536 1174,560 1066,560"/><polygon points="1082,514 1158,514 1166,536 1074,536"/></g>' : '';
    o += H('ci_gate_cr', 'G', G.arch(1120, 'G', { w: 124, h: 330, flooded: !s.flags.waterLowered, openGlow: s.flags.waterLowered ? '#58b8b0' : undefined }) + steps);
    if (s.lensOn) o += G.lensBand(914, 176, '');
    return o;
  };

  Art.SCENES.cistern_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(304, s, { waterY: 566 });
    o += G.deco('A', 'pillar') + G.deco('D', 'pillar') + G.deco('E', 'window') + SP.web(86, 64, 80, false);
    o += H('ci_water_mark', 'B', Art.brassPlate(396, 118, 180, 124, '', 14) + '<g stroke="#2b1e0d" stroke-width="3"><line x1="326" y1="138" x2="466" y2="138"/><line x1="326" y1="158" x2="436" y2="158"/><line x1="326" y1="178" x2="466" y2="178"/><line x1="326" y1="198" x2="436" y2="198"/><line x1="326" y1="218" x2="466" y2="218"/></g><rect x="320" y="132" width="12" height="92" fill="' + TEAL + '" opacity=".55"/>');
    o += H('ci_alcove', 'C', pointedArch(396, 584, 186, 266, '#263630', '#5d6961') + '<ellipse cx="396" cy="520" rx="76" ry="9" fill="none" stroke="#c8d8c8" stroke-width="2" opacity=".4"/><rect x="342" y="532" width="108" height="50" fill="#3d4943" stroke="#1a211d" stroke-width="3"/>' + SP.candles(396, 532, 2, false, 0.9));
    o += H('ci_bucket', 'F', '<path d="M 856 458 H 982 L 970 580 H 868 Z" fill="#5d442b" stroke="#1b120a" stroke-width="3.5"/><ellipse cx="919" cy="458" rx="63" ry="13" fill="#3b2c1c" stroke="#1b120a" stroke-width="3"/><path d="M 852 486 H 978 M 858 554 H 972" stroke="#353b39" stroke-width="6"/><path d="M 868 456 C 868 410 970 410 970 456" fill="none" stroke="#5b6460" stroke-width="5"/><ellipse cx="919" cy="582" rx="64" ry="6" fill="#2f8d88" opacity=".5"/>');
    o += H('ci_gate_nx', 'G', G.arch(1120, 'G', { w: 124, h: 330, openGlow: GOLD }));
    o += H('ci_pipe_h', 'H', SP.pipes([[546, 158], [778, 158]], '#6f8275', 24) + '<rect x="596" y="134" width="14" height="48" rx="2" fill="' + COPPER + '" stroke="#1b120a" stroke-width="2.5"/><rect x="714" y="134" width="14" height="48" rx="2" fill="' + COPPER + '" stroke="#1b120a" stroke-width="2.5"/>' + SP.valve(662, 204, 22, COPPER));
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  // ================= 回廊庭院 cloister =================
  Art.SCENES.cloister_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(401, s, { waterY: 574 });
    o += SP.web(86, 64, 78, false) + SP.rug(662, 606, 176, 20, '#2d5b51');
    o += G.deco('A', 'pillar') + G.deco('E', 'window') + G.deco('G', 'alcove');
    o += H('cl_arcade', 'B', arcadePanel(396, G.S.B));
    var well = '<ellipse cx="396" cy="580" rx="106" ry="10" fill="#000" opacity=".38"/><path d="M 304 462 L 488 462 L 478 578 L 314 578 Z" fill="#5b665f" stroke="#19201c" stroke-width="3.5"/><ellipse cx="396" cy="462" rx="92" ry="26" fill="#707c73" stroke="#19201c" stroke-width="3.5"/><ellipse cx="396" cy="462" rx="68" ry="16" fill="#102b28" stroke="#243832" stroke-width="3"/><ellipse cx="396" cy="464" rx="44" ry="9" fill="#3f8d86" opacity=".6"/>' +
      '<g stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"><path d="M 322 456 Q 350 420 368 430 T 420 424"/><path d="M 350 432 L 340 412 M 386 428 L 396 408"/></g>';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; well += '<circle cx="' + (396 + Math.cos(a) * 80).toFixed(1) + '" cy="' + (462 + Math.sin(a) * 20).toFixed(1) + '" r="4" fill="' + (s.flags.stationsLit ? GOLD : BR) + '" stroke="#1d140a" stroke-width="1.6"/>'; }
    o += H('cl_well_rim', 'C', well);
    o += H('pz_au_hamil', 'D', G.stand('au_hamil', GOLD, s.flags.pzDone_au_hamil));
    o += H('cl_lantern_post', 'F', SP.pillar(896, 304, 46, 586, '#5c6760') + '<path d="M 884 322 H 956 L 928 350" fill="none" stroke="#2b332f" stroke-width="5"/>' + SP.lamp(928, 388, false));
    var studs = '<rect x="546" y="96" width="232" height="132" rx="6" fill="#33453e" stroke="#1b241f" stroke-width="3"/>';
    var pts = [[576, 126], [632, 116], [694, 124], [748, 118], [758, 176], [700, 198], [636, 194], [580, 202], [610, 158], [668, 156], [720, 160]];
    o += H('cl_boss_studs', 'H', studs + '<polyline points="576,126 632,116 694,124 748,118 758,176 700,198 636,194 580,202 610,158 668,156 720,160" fill="none" stroke="' + (s.flags.stationsLit ? GOLD : '#6d8b80') + '" stroke-width="2" opacity=".7"/>' + pts.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + (s.flags.stationsLit ? GOLD : BR) + '" stroke="#18120b" stroke-width="2"/>'; }).join(''));
    if (s.lensOn) o += G.lensBand(914, 172, '');
    return o;
  };

  Art.SCENES.cloister_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(402, s, { waterY: 572 });
    o += SP.rug(662, 606, 150, 18, '#2b5349') + G.deco('B', 'window') + G.deco('D', 'pillar') + G.deco('E', 'window');
    var tree = '<path d="M 102 530 H 242 L 232 584 H 112 Z" fill="#5d6760" stroke="#19201c" stroke-width="3.5"/><ellipse cx="172" cy="530" rx="70" ry="12" fill="#2c3a34" stroke="#19201c" stroke-width="3"/>' +
      '<g fill="none" stroke="#3d3124" stroke-linecap="round"><path d="M 172 528 C 168 478 176 430 170 382 C 166 344 178 300 172 262" stroke-width="13"/><path d="M 171 418 C 144 392 120 356 108 320 M 128 366 L 102 350 M 120 342 L 132 308" stroke-width="7"/><path d="M 172 396 C 200 368 226 340 238 302 M 214 354 L 244 344 M 224 330 L 214 300" stroke-width="6.5"/><path d="M 170 338 C 154 314 150 288 142 268 M 174 318 C 190 296 194 276 202 256" stroke-width="5"/><path d="M 108 320 L 96 294 M 238 302 L 248 278" stroke-width="3.5"/></g>' +
      '<ellipse cx="172" cy="578" rx="66" ry="7" fill="none" stroke="#9fe8dc" stroke-width="2" opacity=".5"/>';
    o += H('cl_dead_tree', 'A', tree);
    var ctab = '<rect x="302" y="488" width="188" height="94" fill="#59645d" stroke="#19201c" stroke-width="3.5"/><path d="M 396 508 V 560 M 378 526 H 414" stroke="#39443d" stroke-width="5"/>';
    ctab += SP.candles(396, 488, 5, !!s.flags.candlesLit, 1.45);
    if (s.flags.candlesLit && !root.RL.hasPage(s, 3)) ctab += '<g transform="rotate(-8 456 480)"><rect x="434" y="464" width="44" height="30" rx="2" fill="#f2e5be" stroke="#5e4622" stroke-width="2.5"/><line x1="440" y1="474" x2="472" y2="474" stroke="#8a6b34" stroke-width="2"/><line x1="440" y1="482" x2="468" y2="482" stroke="#8a6b34" stroke-width="2"/></g><circle cx="456" cy="478" r="38" fill="' + GOLD + '" opacity=".2"/>';
    o += H('cl_candles', 'C', ctab);
    o += H('cl_hanging_chain', 'H', '<line x1="662" y1="88" x2="662" y2="194" stroke="#2f3733" stroke-width="8" stroke-dasharray="9 4"/><path d="M 644 190 H 680 L 672 218 H 652 Z" fill="' + BR + '" stroke="#1d140a" stroke-width="3"/>');
    o += H('cl_fountain_bowl', 'F', G.basin(919, 582, 156, 236, { water: s.flags.waterLowered ? '#3b4c44' : '#3f8d86' }));
    o += H('cl_gate_nx', 'G', G.arch(1120, 'G', { w: 124, h: 330, openGlow: GOLD }));
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  Art.SCENES.cloister_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(403, s, { waterY: 572 });
    o += SP.rug(662, 606, 158, 20, '#2e574d') + G.deco('A', 'pillar') + G.deco('D', 'pillar') + G.deco('E', 'window');
    o += H('cl_arcade_s', 'B', arcadePanel(396, G.S.B));
    var sb = '<ellipse cx="396" cy="580" rx="104" ry="8" fill="#000" opacity=".35"/><rect x="302" y="488" width="188" height="24" rx="4" fill="#6c7870" stroke="#1a211d" stroke-width="3"/><rect x="314" y="512" width="22" height="70" fill="#55605a" stroke="#1a211d" stroke-width="3"/><rect x="456" y="512" width="22" height="70" fill="#4b554f" stroke="#1a211d" stroke-width="3"/><rect x="308" y="448" width="176" height="38" rx="3" fill="#626e66" stroke="#1a211d" stroke-width="3"/><path d="M 314 456 Q 350 448 386 458 T 470 454" fill="none" stroke="#4d857e" stroke-width="5" opacity=".7"/>';
    o += H('cl_bench_s', 'C', sb);
    o += H('cl_birdbath', 'F', '<path d="M 906 470 H 932 L 940 580 H 898 Z" fill="#5b6660" stroke="#1a211d" stroke-width="3"/><ellipse cx="919" cy="462" rx="76" ry="22" fill="#6d7870" stroke="#1a211d" stroke-width="3.5"/><ellipse cx="919" cy="460" rx="60" ry="14" fill="#3f8d86"/><path d="M 906 460 Q 916 452 928 462" fill="none" stroke="#b7efe4" stroke-width="2"/><polygon points="902,456 912,452 910,462" fill="#7d8a3c"/><polygon points="934,462 944,458 942,468" fill="#8d6e2c"/>');
    o += H('cl_gate_sc', 'G', G.arch(1120, 'G', { w: 124, h: 330, wood: !s.flags.sl_gate_open, syms: s.flags.sl_gate_open ? null : ['moon', 'wave', 'star'], unlocked: s.flags.sl_gate_open, open: s.flags.sl_gate_open, openGlow: s.flags.sl_gate_open ? GOLD : undefined }));
    var lit = !!s.flags.candlesLit;
    o += H('cl_gate_clue', 'H', '<rect x="546" y="98" width="232" height="132" rx="6" fill="' + (lit ? '#3b4d3c' : '#2a3833') + '" stroke="' + (lit ? GOLD : BR) + '" stroke-width="4"/>' +
      [598, 662, 726].map(function (rx) { return '<circle cx="' + rx + '" cy="162" r="34" fill="#1c2824" stroke="' + (lit ? BRL : '#6f8c80') + '" stroke-width="2.5"/>'; }).join('') +
      G.rune('moon', 598, 162, 54) + G.rune('wave', 662, 162, 54) + G.rune('star', 726, 162, 54) +
      '<path d="M 634 162 L 624 156 M 634 162 L 624 168 M 698 162 L 688 156 M 698 162 L 688 168" stroke="' + BRL + '" stroke-width="2.5" fill="none"/>');
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };

  Art.SCENES.cloister_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(404, s, { waterY: 572 });
    o += SP.rug(662, 606, 150, 18, '#2c5248') + G.deco('D', 'pillar') + G.deco('E', 'window') + G.deco('G', 'alcove') + G.deco('H', 'pic', 1);
    var tr = '<g stroke="#9fe8dc" stroke-width="2" opacity=".45">';
    for (var i = 0; i < 9; i++) { var rx = 112 + i * 15; tr += '<line x1="' + rx + '" y1="240" x2="' + (rx - 6) + '" y2="398"/>'; }
    tr += '</g><rect x="98" y="446" width="148" height="16" rx="2" fill="#5d6860"/><rect x="112" y="462" width="18" height="120" fill="#4f5952" stroke="#1a211d" stroke-width="2.5"/><rect x="214" y="462" width="18" height="120" fill="#4f5952" stroke="#1a211d" stroke-width="2.5"/>';
    o += H('cl_rain_trough', 'A', tr + G.basin(172, 452, 148, 54, { water: '#4d9e94' }));
    o += H('cl_arch_w', 'B', arcadePanel(396, G.S.B));
    var st = '<rect x="320" y="552" width="152" height="32" fill="#4f5952" stroke="#1a211d" stroke-width="3"/><path d="M 338 552 C 342 470 354 404 372 384 H 420 C 438 404 450 470 454 552 Z" fill="#6f7b73" stroke="#1a211d" stroke-width="3"/><circle cx="396" cy="358" r="25" fill="#7c8880" stroke="#1a211d" stroke-width="3"/><path d="M 372 356 Q 396 320 420 356" fill="#5a665e"/><path d="M 360 446 L 388 464 M 432 446 L 404 464" stroke="#7c8880" stroke-width="14" stroke-linecap="round"/>' + G.bell(396, 456, 52, { clapper: true });
    o += H('cl_statue_bell', 'C', st);
    o += H('cl_pillar_w', 'F', SP.pillar(884, 304, 70, 586, '#5e6962') + '<g stroke="#2c3630" stroke-width="5" stroke-linecap="round"><line x1="902" y1="420" x2="902" y2="456"/><line x1="919" y1="420" x2="919" y2="456"/><line x1="936" y1="420" x2="936" y2="456"/></g><path d="M 896 482 Q 908 474 920 482 T 944 482" fill="none" stroke="#2c3630" stroke-width="4"/>');
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
