/* 秋相特写版美术 R1：前庭钟廊 narthex 四面（湿石灰黄石墙 + 暖火把光 + 苔绿护墙） */
(function (root) {
  'use strict';
  var Art = root.Art, G = Art.G, SP = Art.SP, S = G.S;
  function hs(id, inner, slot) { return Art.hs(id, inner, S[slot]); }
  function cab2(x, y, w, h, col, top) { return SP.cabinet(x, y, w, h, { rows: 2, col: col, top: top, openRow: -1 }); }

  // narthex_n：A 受洗石盆、B 三列铜珠标尺(4,7,2)、C 圣器木柜、D 圣纹台、E 导览浮雕、F 圆盘锁铜箱
  Art.SCENES.narthex_n = function (s) {
    var o = G.baseRoomA(101);
    var font = '<path d="M 172 332 V 366 H 192" fill="none" stroke="#5d4424" stroke-width="12" stroke-linecap="round"/><path d="M 172 332 V 366 H 192" fill="none" stroke="url(#brassG)" stroke-width="7" stroke-linecap="round"/>';
    font += '<line x1="172" y1="372" x2="172" y2="418" stroke="#8fe0d4" stroke-width="3" opacity=".42"/>';
    font += G.basin(172, 566, 168, 154, { water: '#3f8d86', glow: s.flags.fontSanctified, cross: true });
    o += hs('nx_font', font, 'A');

    var gauge = '<rect x="300" y="98" width="182" height="156" rx="8" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>';
    gauge += '<rect x="310" y="108" width="162" height="136" rx="4" fill="#3b2e1c" stroke="#1d140a" stroke-width="2"/>';
    [335, 391, 447].forEach(function (cx, idx) {
      var n = [4, 7, 2][idx];
      gauge += '<rect x="' + (cx - 22) + '" y="114" width="44" height="124" rx="4" fill="#241b10" stroke="#6e532a" stroke-width="1.5"/>';
      for (var i = 0; i < n; i++) {
        var cy = 176 + (i - (n - 1) / 2) * 15;
        gauge += '<circle cx="' + cx + '" cy="' + cy + '" r="5.8" fill="#e6b94c" stroke="#140e07" stroke-width="1.8"/><circle cx="' + (cx - 1.8) + '" cy="' + (cy - 1.8) + '" r="1.8" fill="#fff3c4"/>';
      }
    });
    o += hs('ci_gauge', gauge, 'B');

    o += hs('cab_narthex', cab2(300, 310, 182, 270, '#6b5338', '#866947') + Art.brassPlate(391, 326, 108, 22, '', 12), 'C');
    o += hs('pz_au_rule', G.stand(s, 'au_rule', 'D', '#c99a4b', G.miniPl.au_rule(s.flags.pzDone_au_rule)), 'D');

    var mp = '<rect x="802" y="96" width="214" height="152" rx="6" fill="#5d635b" stroke="#20261f" stroke-width="3.5"/>';
    mp += '<rect x="812" y="106" width="194" height="132" rx="3" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/>';
    mp += '<rect x="828" y="126" width="64" height="54" rx="4" fill="#5a4a2c" stroke="#2b1e0e" stroke-width="2.5"/><rect x="926" y="126" width="64" height="54" rx="4" fill="#3d5c53" stroke="#2b1e0e" stroke-width="2.5"/>';
    mp += '<path d="M 896 146 H 922 M 914 139 L 923 146 L 914 153 M 924 162 H 898 M 906 155 L 897 162 L 906 169" fill="none" stroke="#2b1e0e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    mp += '<path d="M 834 208 Q 850 200 866 208 T 898 208 M 920 208 Q 936 200 952 208 T 984 208" fill="none" stroke="#3d2c14" stroke-width="3" stroke-linecap="round"/>';
    o += hs('nx_map_relief', mp, 'E');

    var cb = '<rect x="852" y="290" width="114" height="46" fill="#3b3325" stroke="#17120b" stroke-width="3"/>';
    cb += '<circle cx="909" cy="436" r="96" fill="#2b241a" stroke="#120e08" stroke-width="4"/><circle cx="909" cy="436" r="86" fill="url(#brassG)" stroke="#3b2a12" stroke-width="3"/>';
    [873, 909, 945].forEach(function (wx) {
      cb += '<rect x="' + (wx - 14) + '" y="366" width="28" height="32" rx="3" fill="#1d160c" stroke="#5d4320" stroke-width="2"/>' + Art.txt(wx, 389, '0', 20, '#f0cf7c', 'font-weight="bold"');
    });
    if (s.flags.dl_cistern_open) {
      cb += '<rect x="846" y="408" width="126" height="78" rx="6" fill="#100b06" stroke="#e6b94c" stroke-width="3"/>';
    } else {
      cb += '<rect x="846" y="408" width="126" height="78" rx="6" fill="#6e532b" stroke="#2b1e0e" stroke-width="3"/><circle cx="909" cy="447" r="12" fill="#2b1e0e"/><rect x="906" y="447" width="6" height="14" fill="#2b1e0e"/>';
    }
    o += hs('ci_cabinet', cb, 'F');
    return o + G.lensOverlayCorners(s);
  };

  // narthex_e：A 通骨堂石门、B 锈铁栅门(935)、C 琉璃瓶木盒、D 三钟谱台、E 湖窗、F 修士衣箱
  Art.SCENES.narthex_e = function (s) {
    var o = G.baseRoomA(102);
    var door = SP.archDoor(172, { w: 136, h: 336, stone: '#5d635b', inner: '#123d39', glow: '#3c8f84' });
    door += Art.brassPlate(172, 280, 112, 28, '骨堂', 19) + G.rune('wave', 172, 392, 58, '#8fe8dc');
    o += hs('door_to_crypt', door, 'A');

    var rg = '<rect x="298" y="96" width="186" height="160" rx="4" fill="#64695f" stroke="#1e231d" stroke-width="3.5"/><rect x="314" y="110" width="154" height="134" fill="#141c18" stroke="#2a332c" stroke-width="2.5"/>';
    if (s.flags.rustGateOpen) {
      rg += '<rect x="344" y="154" width="94" height="50" rx="4" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="2.5"/>' + Art.txt(391, 189, '935', 30, '#23190c', 'font-weight="bold"');
      [320, 328, 454, 462].forEach(function (bx) { rg += '<line x1="' + bx + '" y1="112" x2="' + bx + '" y2="242" stroke="#5a3522" stroke-width="6"/>'; });
      rg += '<rect x="315" y="134" width="18" height="7" fill="#7c4326"/><rect x="449" y="134" width="18" height="7" fill="#7c4326"/><rect x="315" y="216" width="18" height="7" fill="#7c4326"/><rect x="449" y="216" width="18" height="7" fill="#7c4326"/>';
    } else {
      for (var i = 0; i < 6; i++) {
        var bx = 330 + i * 26;
        rg += '<line x1="' + bx + '" y1="112" x2="' + bx + '" y2="242" stroke="#2b1d14" stroke-width="9"/><line x1="' + bx + '" y1="112" x2="' + bx + '" y2="242" stroke="#8a4b2a" stroke-width="5"/>';
      }
      rg += '<rect x="316" y="140" width="150" height="9" fill="#6e3a22" stroke="#23150d" stroke-width="2"/><rect x="316" y="212" width="150" height="9" fill="#6e3a22" stroke="#23150d" stroke-width="2"/>';
      rg += '<circle cx="391" cy="180" r="14" fill="url(#brassG)" stroke="#24180b" stroke-width="2.5"/><circle cx="391" cy="180" r="4" fill="#1d1409"/>';
    }
    o += hs('nx_rust_gate', rg, 'B');

    var bb = cab2(300, 312, 182, 268, '#7a5c3a', '#987448');
    if (!s.flags.cuCl_cab_bottle_box_d0_empty_bottle) bb += '<g transform="translate(391,340) scale(0.72) translate(-32,-32)" opacity=".9">' + Art.itemInner('empty_bottle') + '</g>';
    o += hs('cab_bottle_box', bb, 'C');
    o += hs('pz_au_pend', G.stand(s, 'au_pend', 'D', '#e6b94c', G.miniPl.au_pend(s.flags.pzDone_au_pend)), 'D');
    o += hs('nx_glass', SP.window(909, { w: 160, top: 104, sill: 236, view: 'lake', glass: '#3d6e6a', bars: true }), 'E');
    o += hs('cab_cloak', cab2(808, 334, 202, 246, '#4e3f2d', '#6b5740') + Art.brassPlate(909, 350, 96, 22, '', 12), 'F');
    return o + G.lensOverlayCorners(s);
  };

  // narthex_s：A 蓄水池、B 圣徒画、C 麻绳挂架、D 大主钟、E 塔钟、F 干绒木盒
  Art.SCENES.narthex_s = function (s) {
    var o = G.baseRoomA(103);
    var pool = SP.pipes([[172, 246], [172, 336], [204, 336]], '#8c6a3a', 10) + SP.valve(172, 290, 17, '#a8422e');
    pool += '<path d="M 86 456 L 258 456 L 250 578 L 94 578 Z" fill="#58615a" stroke="#1a211d" stroke-width="3.5"/>';
    pool += '<ellipse cx="172" cy="456" rx="86" ry="22" fill="#768078" stroke="#1a211d" stroke-width="3.5"/>';
    pool += '<ellipse cx="172" cy="470" rx="76" ry="20" fill="' + (s.flags.fontSanctified ? '#3f9c8e' : '#2f7d76') + '" stroke="#163b37" stroke-width="2.5"/>';
    pool += '<path d="M 106 468 Q 120 463 134 468 M 210 472 Q 224 467 238 472" fill="none" stroke="#b7efe4" stroke-width="2.2" opacity=".65" stroke-linecap="round"/>';
    o += hs('ci_pool', pool, 'A');
    o += hs('nx_prayer', SP.picture(391, 176, 176, 138, 'eye', '#6b4e2c'), 'B');

    var rk = '<rect x="304" y="316" width="174" height="24" rx="4" fill="#5d432b" stroke="#1d140b" stroke-width="3"/>';
    rk += '<path d="M 391 340 L 391 366 Q 391 382 408 378" fill="none" stroke="#3b4240" stroke-width="9" stroke-linecap="round"/><path d="M 391 340 L 391 366 Q 391 382 408 378" fill="none" stroke="#8a9490" stroke-width="3.5" stroke-linecap="round"/>';
    if (!s.flags.looted_nx_rope_hang_rope) {
      [[58, 72], [45, 58], [32, 44]].forEach(function (r) {
        rk += '<ellipse cx="391" cy="448" rx="' + r[0] + '" ry="' + r[1] + '" fill="none" stroke="#5c4426" stroke-width="13"/><ellipse cx="391" cy="448" rx="' + r[0] + '" ry="' + r[1] + '" fill="none" stroke="#c7a166" stroke-width="9"/>';
      });
      rk += '<rect x="379" y="368" width="24" height="22" rx="3" fill="#6e4328" stroke="#24160b" stroke-width="2.5"/>';
    }
    o += hs('nx_rope_hang', rk, 'C');

    var bell = '<rect x="532" y="284" width="16" height="296" fill="#4a3522" stroke="#1b120a" stroke-width="3"/><rect x="746" y="284" width="16" height="296" fill="#4a3522" stroke="#1b120a" stroke-width="3"/><rect x="526" y="284" width="242" height="20" fill="#5c422b" stroke="#1b120a" stroke-width="3"/>';
    if (s.flags.bellAwakened) {
      bell += '<circle cx="647" cy="414" r="118" fill="url(#lampGlow)" opacity=".75"/><g fill="none" stroke="#ffd966" stroke-width="3.5" stroke-linecap="round"><ellipse cx="647" cy="414" rx="96" ry="112" opacity=".65"/><ellipse cx="647" cy="414" rx="110" ry="122" opacity=".4"/></g>';
    }
    bell += G.bell(647, 300, 238, { clapper: !!s.flags.bellRepaired, ring: !!(s.flags.bellAwakened || s.flags.bellRepaired), col: s.flags.bellAwakened ? '#f0cf7c' : '#c99a4b' });
    o += hs('bf_main_bell', bell, 'D');

    o += hs('bf_clock_face', '<rect x="836" y="96" width="146" height="152" rx="8" fill="#4b3521" stroke="#19110a" stroke-width="3.5"/>' + Art.clockFace(909, 172, 60, 11, 20), 'E');
    o += hs('cab_tinder', cab2(808, 336, 202, 244, '#8a6a42', '#a88454') + Art.brassPlate(909, 352, 96, 22, '', 12), 'F');
    return o + G.lensOverlayCorners(s);
  };

  // narthex_w：A 空油桶木箱、B 压力表、C 挂锁铜柜、D 圣水闸台、E 水线铜牌、F 石壁凹洞
  Art.SCENES.narthex_w = function (s) {
    var o = G.baseRoomA(104);
    var crate = cab2(92, 334, 160, 244, '#59422b', '#735639');
    crate += '<path d="M 172 372 C 182 388 182 398 172 398 C 162 398 162 388 172 372 Z" fill="#2b1e12" opacity=".7"/>';
    o += hs('cab_oil_crate', crate, 'A');

    var pg = SP.pipes([[322, 96], [322, 252]], '#6f7f74', 12) + SP.pipes([[460, 96], [460, 252]], '#6f7f74', 12);
    pg += Art.clockFace(391, 170, 56, 4, 15, { face: '#e5d8b4' }) + SP.valve(391, 238, 12, '#a8422e');
    o += hs('ci_pipe_gauge', pg, 'B');

    var bc = cab2(300, 318, 182, 262, '#9b7a3c', '#c09b50');
    bc += Art.brassPlate(391, 330, 110, 20, '', 12) + G.lockIcon(391, 451, !!s.flags.brassCabOpen);
    o += hs('cab_bell', bc, 'C');
    o += hs('pz_au_water', G.stand(s, 'au_water', 'D', '#58b8b0', G.miniPl.au_water(s.flags.pzDone_au_water)), 'D');

    var pl = '<rect x="810" y="100" width="198" height="144" rx="6" fill="url(#brassG)" stroke="#2b1e0e" stroke-width="3.5"/>';
    [130, 154, 178].forEach(function (yy) { pl += '<line x1="828" y1="' + yy + '" x2="990" y2="' + yy + '" stroke="#4b3516" stroke-width="3" opacity=".7"/>'; });
    pl += G.rune('wave', 909, 212, 38, '#4b3516');
    o += hs('nx_plaque_w', pl, 'E');

    var al = '<path d="M 826 568 L 826 360 Q 909 292 992 360 L 992 568 Z" fill="#27322e" stroke="#5d685f" stroke-width="9"/><path d="M 826 568 L 826 360 Q 909 292 992 360 L 992 568 Z" fill="none" stroke="#1b231f" stroke-width="3"/>';
    al += '<path d="M 834 490 Q 872 482 909 490 T 984 488" fill="none" stroke="#b8c4bc" stroke-width="3" opacity=".6"/>';
    al += '<ellipse cx="868" cy="558" rx="20" ry="9" fill="#5d665f" stroke="#1d2420" stroke-width="2"/><ellipse cx="938" cy="560" rx="24" ry="10" fill="#4e5851" stroke="#1d2420" stroke-width="2"/>';
    o += hs('ci_alcove', al, 'F');
    return o + G.lensOverlayCorners(s);
  };
})(typeof window !== 'undefined' ? window : globalThis);
