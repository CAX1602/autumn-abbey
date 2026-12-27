/* 秋相特写版美术 R2：水下骨堂 crypt 四面（深水青黑釉砖 + 冷青水波光） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, G = Art.G, SP = Art.SP, S = G.S;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }
  function cab2(x, y, w, h, col, top) { return SP.cabinet(x, y, w, h, { rows: 2, col: col, top: top, openRow: -1 }); }

  // crypt_n：A 秘印石座、B 湿壁画、C 抄经木柜、D 金骨圣坛、E 935铭牌、F 金烛架
  Art.SCENES.crypt_n = function (s) {
    var o = G.baseRoomB(201);
    var ped = '';
    if (s.flags.ancientSealActive) ped += '<circle cx="172" cy="346" r="96" fill="url(#lampGlow)" opacity=".95"/>';
    ped += '<polygon points="118,358 226,358 234,568 110,568" fill="#56615a" stroke="#161d19" stroke-width="3.5"/>';
    ped += '<rect x="102" y="564" width="140" height="16" rx="2" fill="#48524b" stroke="#161d19" stroke-width="2.5"/>';
    ped += '<ellipse cx="172" cy="350" rx="80" ry="20" fill="#768078" stroke="#161d19" stroke-width="3.5"/><ellipse cx="172" cy="350" rx="56" ry="12" fill="#1d2823" stroke="#c99a4b" stroke-width="2.5"/>';
    if (s.flags.sigilSet) ped += '<g transform="translate(172,344) scale(0.86) translate(-32,-32)">' + Art.itemInner('bell_sigil') + '</g>';
    else ped += '<ellipse cx="172" cy="350" rx="28" ry="6" fill="none" stroke="#e6b94c" stroke-width="2" stroke-dasharray="4 3" opacity=".6"/>';
    if (s.flags.ancientSealActive) ped += '<ellipse cx="172" cy="350" rx="64" ry="14" fill="none" stroke="#ffd966" stroke-width="3" opacity=".85"/>';
    o += hs('cr_seal_pedestal', ped, 'A');

    var fr = '<rect x="298" y="98" width="186" height="156" rx="4" fill="#4d5b53" stroke="#1d2621" stroke-width="3.5"/><rect x="308" y="108" width="166" height="136" fill="#66786c" stroke="#2c3831" stroke-width="2"/>';
    fr += '<circle cx="391" cy="168" r="44" fill="none" stroke="#e6b94c" stroke-width="5" opacity=".65"/><path d="M 391 138 V 198 M 371 160 H 411" stroke="#efe2c0" stroke-width="9" stroke-linecap="round" opacity=".8"/>';
    fr += '<path d="M 316 116 L 338 146 L 330 176 M 464 128 L 444 162 L 456 206" fill="none" stroke="#2b3832" stroke-width="2" opacity=".7"/>';
    if (s.lensOn) fr += '<circle cx="391" cy="168" r="58" fill="none" stroke="#ffd966" stroke-width="2.5" opacity=".7"/>';
    o += hs('hs_relic_fresco', fr, 'B');

    o += hs('cab_script', cab2(300, 312, 182, 268, '#5f4a32', '#7a5f42') + Art.brassPlate(391, 328, 100, 22, '', 12), 'C');

    var alt = '<circle cx="647" cy="336" r="112" fill="url(#lampGlow)" opacity="' + (s.flags.relicPlaced ? '.95' : '.42') + '"/>';
    alt += '<rect x="573" y="282" width="148" height="66" rx="6" fill="#3b4b45" stroke="#161d19" stroke-width="3.5"/><path d="M 647 294 V 332 M 631 306 H 663" stroke="#e6b94c" stroke-width="6" stroke-linecap="round"/>';
    if (s.flags.relicPlaced) {
      alt += '<circle cx="647" cy="316" r="56" fill="url(#lampGlow)"/><g transform="translate(647,315) scale(1.05) translate(-32,-32)">' + Art.itemInner('gold_relic') + '</g>';
    }
    alt += '<rect x="563" y="362" width="168" height="110" fill="#59655d" stroke="#161d19" stroke-width="3"/><path d="M 647 380 V 422 M 629 394 H 665" stroke="#c99a4b" stroke-width="4" opacity=".65"/>';
    alt += '<rect x="547" y="344" width="200" height="18" rx="3" fill="#859189" stroke="#161d19" stroke-width="3"/>';
    alt += '<rect x="547" y="472" width="200" height="32" fill="#6c776f" stroke="#161d19" stroke-width="3"/><rect x="533" y="504" width="228" height="76" fill="#505a53" stroke="#161d19" stroke-width="3"/>';
    alt += '<ellipse cx="647" cy="505" rx="50" ry="12" fill="#151d19" stroke="#c99a4b" stroke-width="2.5"/>';
    o += hs('cr_reliquary', alt, 'D');

    var cp = '<rect x="808" y="98" width="202" height="148" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>' + Art.txt(909, 154, '935', 44, '#23190c', 'font-weight="bold"');
    [[9, 178], [3, 197], [5, 216]].forEach(function (row) {
      for (var i = 0; i < row[0]; i++) {
        var dx = 909 + (i - (row[0] - 1) / 2) * 16.5;
        cp += '<circle cx="' + dx.toFixed(1) + '" cy="' + row[1] + '" r="3.6" fill="#2b1e0e"/>';
      }
    });
    o += hs('hs_code_935', cp, 'E');

    var sc = '<rect x="903" y="430" width="12" height="144" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/><path d="M 879 578 L 939 578 L 927 564 L 891 564 Z" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/>' + SP.candles(909, 434, 3, true, 1.1);
    o += hs('hs_sanctuary_candle', sc, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // crypt_e：A 铁烛台、B 灵视湿石墙(6,2,8)、C 圆盘数锁龛、D 圣印棺台、E 潮纹铜牌、F 旧木柜
  Art.SCENES.crypt_e = function (s) {
    var o = G.baseRoomB(202);
    var cc = '<rect x="167" y="448" width="10" height="120" fill="url(#ironG)" stroke="#0e1211" stroke-width="2.5"/><path d="M 142 578 H 202 L 188 564 H 156 Z" fill="url(#ironG)" stroke="#0e1211" stroke-width="2.5"/>' + SP.candles(172, 450, 5, !!s.flags.cryptCandlesLit, 1.05);
    o += hs('cr_candles', cc, 'A');

    var lc = '<rect x="294" y="100" width="194" height="152" rx="6" fill="' + (s.lensOn ? '#234436' : '#213b36') + '" stroke="' + (s.lensOn ? '#9fe8b4' : '#142825') + '" stroke-width="' + (s.lensOn ? 3 : 2.5) + '"/>';
    if (s.lensOn) {
      lc += '<rect x="300" y="106" width="182" height="140" rx="4" fill="#8fe8b4" opacity=".18"/>';
      [[6, 330], [2, 391], [8, 452]].forEach(function (g) {
        var n = g[0], gx = g[1], perRow = n === 2 ? 2 : (n === 6 ? 3 : 4), rows = Math.ceil(n / perRow);
        lc += '<rect x="' + (gx - 27) + '" y="126" width="54" height="100" rx="6" fill="#102019" stroke="#d8f0b8" stroke-width="1.6"/>';
        for (var i = 0; i < n; i++) {
          var r = Math.floor(i / perRow), c = i % perRow, cnt = (r === rows - 1) ? (n - r * perRow) : perRow;
          var px = gx + (c - (cnt - 1) / 2) * 12, py = 176 + (r - (rows - 1) / 2) * 22;
          lc += '<circle cx="' + px.toFixed(1) + '" cy="' + py + '" r="7" fill="#ffd966" opacity=".22"/><circle cx="' + px.toFixed(1) + '" cy="' + py + '" r="4.5" fill="#ffd966" stroke="#5c3d10" stroke-width="1.2"/>';
        }
      });
    } else {
      lc += '<g fill="#152b27" opacity=".8"><ellipse cx="346" cy="152" rx="32" ry="20"/><ellipse cx="434" cy="206" rx="38" ry="24"/><ellipse cx="392" cy="132" rx="26" ry="12"/></g>' +
        '<path d="M 322 118 Q 326 162 320 208 M 456 120 Q 450 170 456 228" fill="none" stroke="#3b635b" stroke-width="2.5" opacity=".45"/>';
    }
    o += hs('cr_lens_clue', lc, 'B');

    var nl = '<rect x="300" y="302" width="182" height="276" rx="10" fill="#2b3532" stroke="#101815" stroke-width="3.5"/>';
    nl += '<circle cx="391" cy="432" r="82" fill="url(#ironG)" stroke="#0e1211" stroke-width="4"/><circle cx="391" cy="432" r="68" fill="none" stroke="url(#brassG)" stroke-width="5"/>';
    if (s.flags.dl_crypt_open) {
      nl += '<circle cx="391" cy="432" r="48" fill="#0b1310" stroke="#e6b94c" stroke-width="3"/><path d="M 368 432 H 414 M 391 409 V 455" stroke="#e6b94c" stroke-width="2.5" opacity=".4"/>';
    } else {
      [353, 391, 429].forEach(function (wx) { nl += '<rect x="' + (wx - 15) + '" y="414" width="30" height="36" rx="4" fill="#141b18" stroke="#c99a4b" stroke-width="2.5"/>' + Art.txt(wx, 440, '0', 22, '#f0cf7c', 'font-weight="bold"'); });
    }
    [[-54, -40], [54, -40], [-54, 40], [54, 40]].forEach(function (p) { nl += '<circle cx="' + (391 + p[0]) + '" cy="' + (432 + p[1]) + '" r="3.5" fill="#c99a4b"/>'; });
    o += hs('cr_niche_lock', nl, 'C');

    o += hs('pz_au_slide', G.stand(s, 'au_slide', 'D', '#e6b94c', G.miniPl.au_slide(s.flags.pzDone_au_slide)), 'D');

    var cpl = '<rect x="810" y="100" width="198" height="144" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>';
    cpl += '<path d="M 898 160 C 898 142 902 132 909 132 C 916 132 920 142 920 160 L 926 166 H 892 Z" fill="#6b4d22" stroke="#2b1e0e" stroke-width="2.5"/>';
    [190, 208, 226].forEach(function (yy) { cpl += '<path d="M 834 ' + yy + ' Q 846 ' + (yy - 8) + ' 858 ' + yy + ' T 882 ' + yy + ' T 906 ' + yy + ' T 930 ' + yy + ' T 954 ' + yy + ' T 978 ' + yy + '" fill="none" stroke="#3d2c14" stroke-width="2.6" stroke-linecap="round"/>'; });
    o += hs('cr_code_plate', cpl, 'E');
    o += hs('cab_crypt_old', cab2(808, 334, 202, 246, '#3e4f49', '#556a62') + Art.brassPlate(909, 350, 96, 22, '', 12), 'F');
    return o + G.lensOverlayCorners(s);
  };

  // crypt_s：A 回廊烛台(p3)、B 铜灯、C 铜钉图牌、D 巡礼铜盘台、E 鸟浴盆、F 石雨槽
  Art.SCENES.crypt_s = function (s) {
    var o = G.baseRoomB(203);
    var cc = '<rect x="167" y="448" width="10" height="120" fill="url(#ironG)" stroke="#0e1211" stroke-width="2.5"/><path d="M 142 578 H 202 L 188 564 H 156 Z" fill="url(#ironG)" stroke="#0e1211" stroke-width="2.5"/>';
    cc += SP.candles(172, 450, 5, !!s.flags.candlesLit, 1.05);
    if (s.flags.candlesLit && !RL.hasPage(s, 3)) cc += '<g transform="rotate(-8 140 566)"><rect x="124" y="556" width="34" height="20" fill="#efe2c0" stroke="#3b2b14" stroke-width="2"/><line x1="130" y1="563" x2="150" y2="563" stroke="#8a6b3a" stroke-width="2"/></g>';
    o += hs('cl_candles', cc, 'A');

    o += hs('hs_cloister_lantern', '<rect x="384" y="106" width="14" height="46" fill="#3a2c19" stroke="#14100a" stroke-width="2"/>' + SP.lamp(391, 178, true), 'B');

    var bs = '<rect x="304" y="312" width="174" height="252" rx="6" fill="#3a2d1c" stroke="#17110a" stroke-width="3.5"/><rect x="314" y="322" width="154" height="232" rx="4" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/>';
    bs += '<polyline points="348,356 391,356 434,356 434,402 391,402 348,402 348,448 391,448 434,448 434,494 391,494 348,494" fill="none" stroke="#4b3516" stroke-width="3.5" stroke-linejoin="round" opacity=".8"/>';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
      var sx = 348 + c * 43, sy = 356 + r * 46;
      bs += '<circle cx="' + sx + '" cy="' + sy + '" r="9" fill="#e6b94c" stroke="#2b1e0e" stroke-width="2.5"/><circle cx="' + (sx - 2) + '" cy="' + (sy - 2) + '" r="2.5" fill="#fff3c4"/>';
    }
    o += hs('cl_boss_studs', bs, 'C');
    o += hs('pz_au_hamil', G.stand(s, 'au_hamil', 'D', '#88c9be', G.miniPl.au_hamil(s.flags.pzDone_au_hamil)), 'D');

    var bb = '<path d="M 862 166 V 126 Q 909 100 956 126 V 166" fill="none" stroke="#2f5c55" stroke-width="6"/><polygon points="893,192 925,192 932,246 886,246" fill="#5d6a63" stroke="#1a211d" stroke-width="3"/>';
    bb += '<path d="M 826 176 L 992 176 L 976 196 L 842 196 Z" fill="#6c7871" stroke="#1a211d" stroke-width="3"/><ellipse cx="909" cy="176" rx="83" ry="12" fill="#7d8a82" stroke="#1a211d" stroke-width="3"/><ellipse cx="909" cy="177" rx="70" ry="8" fill="#4db6c4" opacity=".85"/>';
    o += hs('cl_birdbath', bb, 'E');

    var rt = '<rect x="898" y="290" width="22" height="120" fill="#4d5752" stroke="#18201c" stroke-width="3"/><path d="M 812 420 L 1006 420 L 992 552 L 826 552 Z" fill="#5d6861" stroke="#1a211d" stroke-width="3.5"/>';
    rt += '<ellipse cx="909" cy="424" rx="90" ry="13" fill="#3d8e88" stroke="#163b37" stroke-width="2.5"/><path d="M 842 424 Q 858 419 874 424 M 944 426 Q 960 421 976 426" fill="none" stroke="#b7efe4" stroke-width="2" opacity=".7"/>';
    o += hs('cl_rain_trough', rt, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // crypt_w：A 通前庭门、B 星眼日挂毯、C 星图经书架暗格、D 星环台、E 星位铭牌、F 浑天仪
  Art.SCENES.crypt_w = function (s) {
    var o = G.baseRoomB(204);
    var door = SP.archDoor(172, { w: 136, h: 336, stone: '#4d625c', inner: '#2b2418', glow: '#d89a3c' });
    door += Art.brassPlate(172, 280, 112, 28, '前庭', 19);
    door += '<circle cx="172" cy="378" r="46" fill="url(#lampGlow)"/><rect x="167" y="386" width="10" height="36" fill="#5c3d22" stroke="#1b120a" stroke-width="2.5"/><path d="M 172 358 C 188 372 186 388 172 390 C 158 388 156 372 172 358 Z" fill="#ffcc55" stroke="#d86a1e" stroke-width="2.5"/>';
    o += hs('door_to_narthex', door, 'A');

    var tp = '<rect x="300" y="94" width="182" height="10" rx="3" fill="#4a3522" stroke="#1b120a" stroke-width="2.5"/><rect x="308" y="104" width="166" height="136" fill="#5e2b24" stroke="#2b120c" stroke-width="3"/><rect x="316" y="112" width="150" height="120" fill="none" stroke="#e6b94c" stroke-width="1.6" opacity=".5"/>';
    for (var i = 0; i < 14; i++) tp += '<line x1="' + (314 + i * 11.6).toFixed(1) + '" y1="240" x2="' + (314 + i * 11.6).toFixed(1) + '" y2="256" stroke="#d8b46a" stroke-width="3" stroke-linecap="round"/>';
    tp += G.rune('star', 340, 168, 36, '#ffd966') + G.rune('eye', 391, 168, 34, '#ffd966') + G.rune('sun', 442, 168, 34, '#ffd966');
    tp += '<path d="M 363 162 L 370 168 L 363 174 M 412 162 L 419 168 L 412 174" fill="none" stroke="#ffd966" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    o += hs('sc_tapestry', tp, 'B');

    var sh = '<rect x="300" y="302" width="182" height="276" rx="10" fill="#2b3a35" stroke="#0f1916" stroke-width="4"/><rect x="314" y="316" width="154" height="248" rx="8" fill="#7d5a2c" stroke="#2b1e0e" stroke-width="3"/><rect x="324" y="326" width="134" height="228" rx="5" fill="#9b763c" stroke="#3d2b12" stroke-width="2"/>';
    [352, 391, 430].forEach(function (wx) { sh += '<rect x="' + (wx - 16) + '" y="334" width="32" height="32" rx="4" fill="#1d241f" stroke="#3d2b12" stroke-width="2"/>' + G.rune('moon', wx, 350, 22, '#d8c08a'); });
    if (s.flags.sl_shelf_open) {
      sh += '<rect x="330" y="392" width="122" height="74" rx="5" fill="#100b06" stroke="#e6b94c" stroke-width="3"/>';
    } else {
      sh += '<rect x="330" y="392" width="122" height="74" rx="5" fill="#6e5128" stroke="#2b1e0e" stroke-width="3"/><circle cx="391" cy="429" r="8" fill="#1d1409"/>';
    }
    o += hs('sc_shelf', sh, 'C');
    o += hs('pz_au_orbit', G.stand(s, 'au_orbit', 'D', '#6fd8c8', G.miniPl.au_orbit(s.flags.pzDone_au_orbit)), 'D');

    var op = '<rect x="810" y="100" width="198" height="144" rx="6" fill="#2b4a43" stroke="#c99a4b" stroke-width="3"/>';
    op += '<ellipse cx="909" cy="172" rx="76" ry="30" fill="none" stroke="#f0cf7c" stroke-width="3"/><ellipse cx="909" cy="172" rx="38" ry="58" fill="none" stroke="#6fd8c8" stroke-width="3" transform="rotate(24 909 172)"/><circle cx="909" cy="172" r="8" fill="#e6b94c"/>';
    [[842, 166], [976, 178], [895, 118], [926, 224]].forEach(function (p) { op += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#ffd966"/>'; });
    o += hs('sc_orbit_plaque', op, 'E');

    var arm = '';
    if (s.flags.starsAligned) arm += '<circle cx="909" cy="424" r="118" fill="url(#lampGlow)" opacity=".7"/>';
    arm += '<path d="M 869 574 L 949 574 L 935 558 L 883 558 Z" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/><rect x="903" y="504" width="12" height="56" fill="url(#brassG)" stroke="#1d1409" stroke-width="2.5"/>';
    arm += '<circle cx="909" cy="424" r="88" fill="none" stroke="#2b1e0e" stroke-width="12"/><circle cx="909" cy="424" r="88" fill="none" stroke="url(#brassG)" stroke-width="7"/>';
    arm += '<ellipse cx="909" cy="424" rx="86" ry="32" fill="none" stroke="#2b1e0e" stroke-width="9" transform="rotate(-20 909 424)"/><ellipse cx="909" cy="424" rx="86" ry="32" fill="none" stroke="' + (s.flags.starsAligned ? '#8ef0a0' : '#c99a4b') + '" stroke-width="5" transform="rotate(-20 909 424)"/>';
    arm += '<ellipse cx="909" cy="424" rx="32" ry="86" fill="none" stroke="#c99a4b" stroke-width="4" transform="rotate(18 909 424)"/><circle cx="909" cy="424" r="24" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/><circle cx="901" cy="416" r="6" fill="#fff3c4" opacity=".65"/>';
    o += hs('sc_armillary', arm, 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
