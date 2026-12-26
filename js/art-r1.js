/* 秋相场景美术 R1：积水前厅 narthex（4）与铜钟塔 belfry（4） */
(function (root) {
  'use strict';
  var Art = root.Art, SP = Art.SP, G = Art.G, S = G.S, H = G.H;
  Art.SCENES = Art.SCENES || {};
  var BR = '#c99a4b', BRL = '#f0cf7c', GOLD = '#e6b94c', TEAL = '#4d857e', BONE = '#efe2c0';

  function ic(id, cx, cy, k) { return '<g transform="translate(' + (cx - 32 * k).toFixed(1) + ',' + (cy - 32 * k).toFixed(1) + ') scale(' + k + ')">' + Art.itemInner(id) + '</g>'; }
  function st() { return Art.shell({ kind: 'stone', wall1: '#565e58', wall2: '#444c47', mortar: '#2d342f', floorCol: '#242e2b', seed: 11 }); }

  // ================= 积水前厅 narthex =================
  Art.SCENES.narthex_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(101, s, { waterY: 568 });
    o += SP.web(86, 64, 84, false) + SP.rug(662, 606, 168, 20, '#2c5851');
    o += G.deco('A', 'statue') + G.deco('E', 'window') + G.deco('F', 'shelf', 23);
    // 石搁板与空瓶
    var ledge = '<rect x="306" y="210" width="180" height="16" rx="3" fill="#6a756d" stroke="#1a211d" stroke-width="3"/><polygon points="324,226 340,226 332,250" fill="#4e5851" stroke="#1a211d" stroke-width="2.5"/><polygon points="452,226 468,226 460,250" fill="#4e5851" stroke="#1a211d" stroke-width="2.5"/>';
    if (!s.flags.looted_nx_ledge_empty_bottle) ledge += ic('empty_bottle', 368, 178, 1.05);
    ledge += '<rect x="414" y="196" width="52" height="14" rx="3" fill="#d8cba8" stroke="#2b2318" stroke-width="2"/><line x1="420" y1="203" x2="460" y2="203" stroke="#9a8760" stroke-width="1.8"/>';
    ledge += SP.candles(468, 210, 1, true, 0.6);
    o += H('nx_ledge', 'B', ledge);
    o += H('nx_font', 'C', G.basin(396, 582, 204, 236, { water: '#478d86', glow: s.flags.fontSanctified, cross: true }) +
      '<polygon points="396,484 416,504 396,524 376,504" fill="none" stroke="' + (s.flags.fontSanctified ? GOLD : '#2c3530') + '" stroke-width="4"/>');
    o += H('pz_au_rule', 'D', G.stand('au_rule', TEAL, s.flags.pzDone_au_rule));
    // 平面图浮雕铜版
    var map = '<rect x="546" y="96" width="232" height="134" rx="6" fill="#2c4640" stroke="' + BR + '" stroke-width="5"/><rect x="558" y="108" width="208" height="110" rx="3" fill="#20352f" stroke="#1a211d" stroke-width="2"/>' +
      '<g fill="none" stroke="' + BRL + '" stroke-width="2.5"><rect x="574" y="122" width="44" height="28"/><rect x="636" y="122" width="44" height="28"/><rect x="698" y="122" width="44" height="28"/><path d="M 618 136 H 636 M 680 136 H 698 M 596 150 V 188 H 720 V 150 M 658 188 V 150"/></g>' +
      '<circle cx="658" cy="168" r="6" fill="' + GOLD + '"/><path d="M 650 168 Q 658 158 666 168" fill="none" stroke="' + GOLD + '" stroke-width="2"/>';
    o += H('nx_map_relief', 'H', map);
    o += H('nx_gate_bf', 'G', G.arch(1120, 'G', { w: 124, h: 330, wood: true }) + Art.brassPlate(1120, 236, 120, 22, '', 12));
    if (s.lensOn) o += G.lensBand(172, 158, 'III');
    return o;
  };

  Art.SCENES.narthex_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(102, s, { waterY: 568 });
    o += SP.web(1194, 64, 80, true) + SP.rug(662, 604, 150, 18, '#315e55');
    o += G.deco('D', 'pillar') + G.deco('E', 'pic', 2) + G.deco('G', 'alcove');
    o += H('nx_rust_gate', 'A', G.arch(172, 'A', { w: 130, h: 330, grate: !s.flags.rustGateOpen, rust: true, open: s.flags.rustGateOpen, openGlow: s.flags.rustGateOpen ? '#e6b94c' : '#2c5750' }) +
      (s.flags.rustGateOpen ? '' : '<path d="M 128 350 L 158 368 M 196 470 L 222 454" stroke="#9c542c" stroke-width="6" stroke-linecap="round" opacity=".8"/>'));
    o += H('nx_glass', 'B', SP.window(396, { w: 164, glass: '#4d6b62', top: 104, sill: 256, view: 'lake', bars: true }) +
      '<circle cx="396" cy="164" r="28" fill="none" stroke="#88c9be" stroke-width="3" opacity=".6"/><circle cx="396" cy="164" r="12" fill="' + GOLD + '" opacity=".45"/>');
    var bench = '<ellipse cx="396" cy="582" rx="108" ry="8" fill="#000" opacity=".35"/><rect x="304" y="432" width="184" height="44" rx="4" fill="#3d2f21" stroke="#17110b" stroke-width="3"/><rect x="298" y="478" width="196" height="24" rx="3" fill="#52402d" stroke="#17110b" stroke-width="3"/><rect x="314" y="502" width="18" height="80" fill="#3d2f21" stroke="#17110b" stroke-width="2.5"/><rect x="460" y="502" width="18" height="80" fill="#3d2f21" stroke="#17110b" stroke-width="2.5"/>' +
      '<g stroke="#c99a4b" stroke-width="2" opacity=".7"><line x1="344" y1="454" x2="448" y2="454"/><line x1="360" y1="444" x2="360" y2="464"/><line x1="372" y1="444" x2="372" y2="464"/><line x1="384" y1="444" x2="384" y2="464"/></g>';
    o += H('nx_bench', 'C', bench);
    o += H('nx_wall_lamp', 'H', '<path d="M 632 104 H 692 L 662 140" fill="none" stroke="#2c332f" stroke-width="6"/>' + SP.lamp(662, 172, !!s.flags.lampLit) + '<rect x="626" y="96" width="72" height="10" rx="2" fill="' + BR + '" stroke="#1d140a" stroke-width="2"/>');
    o += H('nx_ossuary_box', 'F', SP.cabinet(846, 356, 146, 230, { rows: 2, cols: 2, col: '#4c3b28', top: '#654e35' }) +
      '<rect x="878" y="318" width="82" height="28" rx="3" fill="' + BR + '" stroke="#1d140a" stroke-width="2.5"/>' + G.dots(4, 898, 332, '#2b1e0d', 2.6, 2, 8) + G.dots(7, 920, 332, '#2b1e0d', 2.4, 4, 7) + G.dots(2, 948, 332, '#2b1e0d', 2.6, 2, 8));
    if (s.lensOn) o += G.lensBand(662, 182, 'IX · III · V');
    return o;
  };

  Art.SCENES.narthex_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(103, s, { waterY: 566 });
    o += SP.rug(662, 604, 176, 22, '#3a5a4f') + SP.web(86, 64, 78, false);
    o += G.deco('A', 'pillar') + G.deco('E', 'window');
    o += '<ellipse cx="662" cy="596" rx="130" ry="18" fill="none" stroke="' + BR + '" stroke-width="3" opacity=".45"/><ellipse cx="662" cy="596" rx="92" ry="11" fill="none" stroke="' + BR + '" stroke-width="2" opacity=".4"/>';
    // 湿壁画与残页一
    var fr = '<rect x="300" y="96" width="192" height="176" rx="4" fill="#5c4630" stroke="#1b130b" stroke-width="3.5"/><rect x="312" y="108" width="168" height="152" fill="#a99e83" stroke="#3b2e20" stroke-width="2"/>' +
      '<path d="M 376 156 C 376 132 416 132 416 156 L 426 178 H 366 Z" fill="#5a6e64" opacity=".65"/><path d="M 326 202 Q 346 192 366 202 T 406 202 T 446 202 T 472 202 M 326 222 Q 346 212 366 222 T 406 222 T 446 222 T 472 222" fill="none" stroke="#3e6b64" stroke-width="4" opacity=".7"/>';
    if (!root.RL.hasPage(s, 1)) fr += '<g transform="rotate(8 444 236)"><rect x="418" y="214" width="52" height="44" rx="2" fill="#f2e5be" stroke="#5e4622" stroke-width="2.5"/><path d="M 426 228 H 462 M 426 238 H 456 M 426 248 H 460" stroke="#8a6b34" stroke-width="2"/></g><circle cx="444" cy="236" r="42" fill="' + GOLD + '" opacity=".14"/>';
    o += H('nx_fresco', 'B', fr);
    var chest = '<ellipse cx="396" cy="580" rx="106" ry="9" fill="#000" opacity=".35"/><rect x="298" y="470" width="196" height="110" rx="5" fill="#2f3a36" stroke="#121815" stroke-width="3.5"/><path d="M 298 474 C 298 432 494 432 494 474 Z" fill="#3d4a45" stroke="#121815" stroke-width="3.5"/>' +
      '<rect x="324" y="444" width="14" height="136" fill="#5c4a30"/><rect x="454" y="444" width="14" height="136" fill="#5c4a30"/><rect x="380" y="472" width="32" height="38" rx="3" fill="' + BR + '" stroke="#1d140a" stroke-width="2.5"/><circle cx="396" cy="490" r="4" fill="#1d140a"/>';
    o += H('nx_chest', 'C', chest);
    o += H('nx_basin_dec', 'H', '<line x1="662" y1="88" x2="662" y2="138" stroke="#6d542d" stroke-width="4" stroke-dasharray="6 3"/><path d="M 636 168 C 636 146 688 146 688 168 Z" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><path d="M 632 168 H 692 L 684 192 C 674 200 650 200 640 192 Z" fill="url(#brassG)" stroke="#24180b" stroke-width="3"/><g fill="#1d140a"><circle cx="650" cy="176" r="2.5"/><circle cx="662" cy="180" r="2.5"/><circle cx="674" cy="176" r="2.5"/></g><path d="M 652 136 Q 644 122 654 112 M 672 136 Q 680 122 670 110" fill="none" stroke="#a8cfc4" stroke-width="2" opacity=".35"/>');
    o += H('nx_monk', 'F', G.monk(919, 584));
    o += H('nx_gate_ci', 'G', G.arch(1120, 'G', { w: 124, h: 330, openGlow: '#58b8b0' }));
    if (s.lensOn) o += G.lensBand(172, 160, '');
    return o;
  };

  Art.SCENES.narthex_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(104, s, { waterY: 568 });
    o += SP.rug(662, 604, 140, 18, '#2c554d') + G.deco('D', 'pillar') + G.deco('F', 'barrels') + G.deco('G', 'alcove');
    o += H('nx_gate_cl', 'A', G.arch(172, 'A', { w: 130, h: 330, openGlow: '#58b8b0' }));
    var icon = '<rect x="300" y="96" width="192" height="172" rx="4" fill="#5a4026" stroke="#1b120a" stroke-width="3.5"/><rect x="312" y="108" width="168" height="148" fill="#2b433c" stroke="' + BR + '" stroke-width="3"/><circle cx="396" cy="160" r="38" fill="' + GOLD + '" opacity=".22"/><circle cx="396" cy="158" r="22" fill="#d8caa6" stroke="#3a2c1c" stroke-width="2.5"/><path d="M 356 248 C 360 196 432 196 436 248 Z" fill="#4a3524" stroke="#1d140c" stroke-width="2.5"/><path d="M 380 218 L 392 224 M 412 218 L 400 224" stroke="#d8caa6" stroke-width="5" stroke-linecap="round"/>' + G.bell(396, 192, 34, { clapper: true });
    o += H('nx_prayer', 'B', icon);
    var niche = '<path d="M 316 584 V 398 Q 396 308 476 398 V 584 Z" fill="#27332e" stroke="#5c6860" stroke-width="8"/><path d="M 316 584 V 398 Q 396 308 476 398 V 584 Z" fill="none" stroke="#1b231f" stroke-width="2.5"/><rect x="306" y="522" width="180" height="18" rx="3" fill="#6a756d" stroke="#1a211d" stroke-width="3"/>' + SP.candles(396, 522, 3, !!s.flags.nxVotiveLit, 1.15);
    o += H('nx_candle_niche', 'C', niche);
    var rope = '<rect x="574" y="100" width="176" height="16" rx="3" fill="#4a3522" stroke="#17110b" stroke-width="3"/><circle cx="612" cy="124" r="6" fill="' + BR + '" stroke="#1d140a" stroke-width="2"/><circle cx="712" cy="124" r="6" fill="' + BR + '" stroke="#1d140a" stroke-width="2"/>';
    if (!s.flags.looted_nx_rope_hang_rope) {
      rope += '<g fill="none" stroke="#c7a166" stroke-width="7"><ellipse cx="656" cy="174" rx="48" ry="40"/><ellipse cx="656" cy="174" rx="34" ry="28"/><ellipse cx="656" cy="174" rx="20" ry="16"/></g><path d="M 696 196 C 712 214 704 226 696 232" fill="none" stroke="#c7a166" stroke-width="6" stroke-linecap="round"/><rect x="646" y="126" width="20" height="16" rx="2" fill="#7d5e34" stroke="#1d140a" stroke-width="2"/>';
    } else rope += '<path d="M 612 124 V 152" stroke="#9a7b4a" stroke-width="5"/>';
    o += H('nx_rope_hang', 'H', rope);
    o += H('nx_plaque_w', 'E', Art.brassPlate(914, 122, 162, 92, '', 14) + '<path d="M 848 188 Q 864 178 880 188 T 912 188 T 944 188 T 980 188" fill="none" stroke="#2b1e0d" stroke-width="3"/><g stroke="#2b1e0d" stroke-width="4" stroke-linecap="round"><line x1="882" y1="140" x2="882" y2="166"/><line x1="908" y1="140" x2="908" y2="166"/><line x1="934" y1="140" x2="934" y2="166"/></g>');
    if (s.lensOn) o += G.lensBand(396, 162, '');
    return o;
  };

  // ================= 铜钟塔 belfry =================
  Art.SCENES.belfry_n = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(201, s, { waterY: 576 });
    o += '<g stroke="#3b2a1b" stroke-width="18" opacity=".85"><line x1="64" y1="72" x2="380" y2="66"/><line x1="900" y1="66" x2="1216" y2="72"/></g>';
    o += G.deco('A', 'pillar') + G.deco('C', 'gears', 4) + G.deco('G', 'alcove');
    o += H('bf_bell_left', 'B', G.bell(396, 104, 156, { ring: !!s.flags.bellsRung }) + Art.brassPlate(396, 262, 48, 18, 'A', 12));
    o += H('pz_au_pend', 'D', G.stand('au_pend', GOLD, s.flags.pzDone_au_pend));
    var niche = '';
    if (!s.flags.bellsRung) {
      niche = '<rect x="850" y="100" width="128" height="160" rx="4" fill="#6c7268" stroke="#3b423b" stroke-width="3" filter="url(#rough2)"/><path d="M 866 128 L 918 176 L 904 238 M 918 176 L 962 154" fill="none" stroke="#4b5249" stroke-width="3"/>';
    } else {
      niche = '<path d="M 846 260 V 148 Q 914 86 982 148 V 260 Z" fill="#1a2420" stroke="#68736b" stroke-width="7"/>' +
        '<polygon points="842,262 868,248 884,264" fill="#8b8e80"/><polygon points="942,262 966,246 988,262" fill="#969a8b"/><polygon points="906,266 928,252 942,266" fill="#7d8275"/>';
      if (!root.RL.hasPage(s, 2)) niche += '<rect x="890" y="166" width="48" height="60" rx="3" fill="#f2e5be" stroke="#5e4622" stroke-width="2.5"/><path d="M 898 180 H 930 M 898 192 H 928 M 898 204 H 924" stroke="#8a6b34" stroke-width="2.5"/><circle cx="914" cy="196" r="44" fill="' + GOLD + '" opacity=".18"/>';
    }
    o += H('bf_niche', 'E', niche);
    o += H('bf_cabinet', 'F', SP.cabinet(846, 344, 146, 242, { rows: 2, cols: 2, col: '#4e3822', top: '#694d30', openRow: s.flags.brassCabOpen ? 0 : undefined, openCol: s.flags.brassCabOpen ? 0 : undefined }) +
      (s.flags.brassCabOpen ? '' : '<rect x="904" y="432" width="30" height="36" rx="4" fill="url(#brassG)" stroke="#1d140a" stroke-width="3"/><path d="M 910 432 V 420 A 9 9 0 0 1 928 420 V 432" fill="none" stroke="#1d140a" stroke-width="5"/><path d="M 910 432 V 420 A 9 9 0 0 1 928 420 V 432" fill="none" stroke="' + BRL + '" stroke-width="2.5"/>'));
    o += H('bf_great_bell', 'H', G.bell(662, 92, 144, { col: '#d8ab55', clapper: s.flags.bellRepaired !== false, ring: !!s.flags.bellsRung }));
    if (s.lensOn) o += G.lensBand(396, 176, '8 · 12 · 16');
    return o;
  };

  Art.SCENES.belfry_e = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(202, s, { waterY: 578 });
    o += SP.rug(662, 604, 146, 18, '#2f4d44') + G.deco('A', 'pillar') + G.deco('D', 'gears', 7) + G.deco('F', 'barrels');
    var frame = '<rect x="302" y="98" width="16" height="180" fill="#4a3522" stroke="#17110b" stroke-width="3"/><rect x="474" y="98" width="16" height="180" fill="#4a3522" stroke="#17110b" stroke-width="3"/><rect x="294" y="94" width="204" height="14" fill="#5a412b" stroke="#17110b" stroke-width="3"/>';
    o += H('bf_main_bell', 'B', frame + G.bell(396, 108, 152, { col: '#d8ab55', clapper: !!s.flags.bellRepaired, ring: !!(s.flags.bellRepaired || s.flags.bellsRung) }));
    var braz = '<g stroke="#1d211f" stroke-width="7" stroke-linecap="round"><line x1="356" y1="478" x2="336" y2="580"/><line x1="436" y1="478" x2="456" y2="580"/><line x1="396" y1="484" x2="396" y2="580"/></g><path d="M 322 452 H 470 L 448 488 C 424 498 368 498 344 488 Z" fill="#343b38" stroke="#111614" stroke-width="3.5"/><ellipse cx="396" cy="452" rx="74" ry="13" fill="#202623" stroke="#111614" stroke-width="3"/><g fill="#1a1e1c"><circle cx="372" cy="450" r="9"/><circle cx="394" cy="446" r="11"/><circle cx="418" cy="451" r="8"/></g>';
    if (!s.flags.looted_bf_brazier_tinder) braz += '<ellipse cx="462" cy="566" rx="26" ry="12" fill="#d8be86" stroke="#4a381e" stroke-width="2.5"/><path d="M 442 564 Q 462 552 482 566 M 448 572 Q 464 560 478 570" fill="none" stroke="#8d6e3c" stroke-width="2.5"/>';
    o += H('bf_brazier', 'C', braz);
    o += H('bf_gear_wall', 'E', G.deco('E', 'gears', 3) + Art.brassPlate(914, 238, 110, 22, '', 12));
    var ropes = '<circle cx="662" cy="116" r="22" fill="none" stroke="' + BR + '" stroke-width="6"/><circle cx="662" cy="116" r="5" fill="#1d140a"/>';
    [618, 706].forEach(function (rx) { ropes += '<line x1="' + rx + '" y1="112" x2="' + rx + '" y2="226" stroke="#c7a166" stroke-width="7"/><line x1="' + rx + '" y1="112" x2="' + rx + '" y2="226" stroke="#6e5430" stroke-width="2" stroke-dasharray="4 5"/>'; });
    o += H('bf_rope_coil', 'H', ropes + '<ellipse cx="618" cy="218" rx="22" ry="16" fill="none" stroke="#c7a166" stroke-width="6"/>');
    o += H('bf_gate_ci', 'G', G.arch(1120, 'G', { w: 124, h: 330, openGlow: '#58b8b0' }));
    if (s.lensOn) o += G.lensBand(914, 172, '');
    return o;
  };

  Art.SCENES.belfry_s = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(203, s, { waterY: 578 });
    o += SP.rug(662, 606, 170, 20, '#354f45') + G.deco('C', 'barrels') + G.deco('D', 'gears', 2) + G.deco('E', 'window') + G.deco('G', 'alcove');
    o += H('bf_gate_nx', 'A', G.arch(172, 'A', { w: 130, h: 330, openGlow: GOLD }));
    o += H('bf_bell_c', 'B', G.bell(396, 108, 150, { col: '#c9973f', ring: !!s.flags.bellsRung }) + Art.txt(396, 196, 'B', 20, '#3a2610', 'font-weight="bold"'));
    var smallStand = '<rect x="850" y="540" width="14" height="44" fill="#4a3522" stroke="#17110b" stroke-width="2.5"/><rect x="974" y="540" width="14" height="44" fill="#4a3522" stroke="#17110b" stroke-width="2.5"/><rect x="842" y="532" width="154" height="12" fill="#5a412b" stroke="#17110b" stroke-width="2.5"/>';
    o += H('bf_bell_small', 'F', G.bell(919, 376, 164, { col: '#d4a648', ring: !!s.flags.bellsRung }) + smallStand);
    var ropes = '<rect x="580" y="94" width="164" height="14" rx="3" fill="#4a3522" stroke="#17110b" stroke-width="2.5"/>';
    [612, 662, 712].forEach(function (rx, i) {
      ropes += '<circle cx="' + rx + '" cy="120" r="11" fill="' + BR + '" stroke="#1d140a" stroke-width="3"/><line x1="' + rx + '" y1="130" x2="' + rx + '" y2="216" stroke="#c7a166" stroke-width="5"/><path d="M ' + (rx - 8) + ' 216 L ' + (rx + 8) + ' 216 L ' + rx + ' 234 Z" fill="' + (i === 1 ? GOLD : '#9c3b2a') + '" stroke="#1d140a" stroke-width="2"/>';
    });
    o += H('bf_chime_rope', 'H', ropes);
    if (s.lensOn) o += G.lensBand(914, 170, '');
    return o;
  };

  Art.SCENES.belfry_w = function (s) {
    s = s || { flags: {} }; s.flags = s.flags || {};
    var o = G.shell(204, s, { waterY: 578 });
    o += SP.rug(662, 606, 146, 18, '#2c4a42') + G.deco('A', 'pillar') + G.deco('D', 'gears', 5) + G.deco('G', 'alcove') + G.deco('H', 'pipes');
    o += H('bf_window_w', 'B', SP.window(396, { w: 164, glass: '#426a65', top: 104, sill: 256, view: 'moon', bars: true }));
    var clk = '<rect x="300" y="316" width="192" height="264" rx="8" fill="#4b3521" stroke="#19110a" stroke-width="3.5"/><rect x="340" y="468" width="112" height="100" fill="#22180e" stroke="#19110a" stroke-width="3"/><line x1="396" y1="472" x2="396" y2="540" stroke="' + BR + '" stroke-width="4"/><circle cx="396" cy="544" r="12" fill="url(#brassG)" stroke="#1d140a" stroke-width="2"/>' + Art.clockFace(396, 396, 78, 11, 20);
    o += H('bf_clock_face', 'C', clk);
    var lad = '<g stroke="#2b1e12" stroke-width="4"><line x1="866" y1="296" x2="854" y2="582"/><line x1="964" y1="296" x2="976" y2="582"/></g><line x1="866" y1="296" x2="854" y2="582" stroke="#7a5a36" stroke-width="9"/><line x1="964" y1="296" x2="976" y2="582" stroke="#7a5a36" stroke-width="9"/>';
    for (var ry = 322; ry < 578; ry += 34) lad += '<line x1="' + (865 - (ry - 296) * 0.04) + '" y1="' + ry + '" x2="' + (965 + (ry - 296) * 0.04) + '" y2="' + ry + '" stroke="#8d6a40" stroke-width="8" stroke-linecap="round"/>';
    o += H('bf_ladder', 'F', lad);
    o += H('bf_mason_marks', 'E', '<rect x="830" y="100" width="168" height="152" rx="4" fill="#4d5750" stroke="#232a26" stroke-width="3"/><g font-family="Georgia,serif" font-size="24" fill="#d8cfb4" text-anchor="middle"><text x="870" y="140">VIII</text><text x="914" y="184">XII</text><text x="962" y="228">XVI</text></g><g stroke="#2b342f" stroke-width="2.5"><line x1="846" y1="146" x2="892" y2="146"/><line x1="890" y1="190" x2="938" y2="190"/><line x1="938" y1="234" x2="988" y2="234"/></g>');
    if (s.lensOn) o += G.lensBand(914, 174, '');
    return o;
  };
})(typeof window !== 'undefined' ? window : globalThis);
