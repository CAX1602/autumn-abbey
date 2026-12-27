/* 秋相特写版 v3 美术扩展：追加到 art-core.js 的 Art.G 上（不清空旧 G，保留全部图标与组件） */
(function (root) {
  'use strict';
  var Art = root.Art, RL = root.RL, SP = Art.SP, G = Art.G;
  G.S = RL.SLOT_RECTS;

  // A 房「前庭钟廊」：湿石灰黄石墙 #575b50/#42473f + 暖火把暖光与苔绿护墙
  G.baseRoomA = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#575b50', wall2: '#42473f', mortar: '#353a32', floorCol: '#2c2a21', seed: seed || 11 });
    o += '<g pointer-events="none">';
    o += '<ellipse cx="620" cy="150" rx="660" ry="330" fill="url(#lampGlow)" opacity=".55"/>';
    o += '<circle cx="140" cy="200" r="260" fill="url(#lampGlow)" opacity=".35"/><circle cx="1140" cy="200" r="260" fill="url(#lampGlow)" opacity=".3"/>';
    // 苔绿护墙板（y 466..588，在所有热点槽下层）
    o += '<rect x="0" y="466" width="1280" height="122" fill="#3a4d3a"/><rect x="0" y="460" width="1280" height="9" fill="#243328" stroke="#151d17" stroke-width="1.5"/>';
    for (var x = 12; x < 1270; x += 116) o += '<rect x="' + x + '" y="478" width="98" height="98" rx="2" fill="none" stroke="#283a2b" stroke-width="3"/>';
    // 湿石水渍与苔斑（低透明）
    o += '<g fill="#2f4434" opacity=".2"><ellipse cx="220" cy="290" rx="46" ry="22"/><ellipse cx="1030" cy="360" rx="52" ry="26"/><ellipse cx="640" cy="430" rx="70" ry="18"/></g>';
    o += SP.pipes([[0, 70], [1278, 70]], '#8c6a3a', 10) + SP.web(16, 58, 50, false) + SP.web(1264, 58, 50, true);
    o += '<line x1="0" y1="590" x2="1280" y2="590" stroke="#e6b94c" stroke-width="2" opacity=".18"/>';
    o += '</g>';
    return o;
  };

  // B 房「水下骨堂」：深水青黑釉砖墙 #1d4c48/#133633 + 冷青水波光
  G.baseRoomB = function (seed) {
    var o = Art.shell({ kind: 'stone', wall1: '#1d4c48', wall2: '#133633', mortar: '#0f2d2a', floorCol: '#0e2623', seed: seed || 23 });
    o += '<g pointer-events="none">';
    o += '<g stroke="#2f7168" stroke-width="1.4" opacity=".32">';
    for (var y = 92; y < 466; y += 30) {
      o += '<line x1="0" y1="' + y + '" x2="1280" y2="' + y + '"/>';
      for (var x = ((y / 30) % 2 ? 30 : 0); x < 1280; x += 60) o += '<line x1="' + x + '" y1="' + (y - 30) + '" x2="' + x + '" y2="' + y + '"/>';
    }
    o += '</g>';
    o += '<circle cx="640" cy="180" r="600" fill="#6fd8c8" opacity=".06"/>';
    // 釉砖水光波纹亮斑
    o += '<g fill="#6fd8c8" opacity=".1">';
    [[180, 420], [430, 300], [660, 210], [880, 390], [1110, 250], [330, 540], [790, 548], [1060, 536]].forEach(function (p, i) {
      o += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (54 + (i % 3) * 16) + '" ry="11"/>';
    });
    o += '</g><rect x="0" y="588" width="1280" height="132" fill="#1d5e58" opacity=".28"/>';
    o += '<g fill="#8fe8dc" opacity=".16"><ellipse cx="220" cy="606" rx="70" ry="4"/><ellipse cx="560" cy="618" rx="90" ry="5"/><ellipse cx="920" cy="604" rx="76" ry="4"/></g>';
    o += SP.pipes([[0, 70], [1278, 70]], '#7d6b3e', 10) + SP.web(16, 58, 50, false) + SP.web(1264, 58, 50, true);
    o += '</g>';
    return o;
  };

  // 机关控制台：台面小徽记 + y=370..528 舱体；解开后敞黑洞 y=374..478 给 (cx,422) ▼ 徽章留位
  G.stand = function (s, plKey, slotKey, accent, miniSVG) {
    var slot = G.S[slotKey], cx = slot[0] + slot[2] / 2, w = Math.min(slot[2] - 12, 230);
    var done = !!(s && s.flags && s.flags['pzDone_' + plKey]);
    var o = SP.puzzleStand(cx, 316, w, 270, accent, done);
    o += '<g transform="translate(' + cx + ',330)">' + (miniSVG || '') + '</g>';
    var hx = cx - (w * 0.5 - 24), hw = w - 48;
    o += '<rect x="' + (cx - w / 2 + 18) + '" y="370" width="' + (w - 36) + '" height="158" rx="5" fill="#26362f" stroke="#16221c" stroke-width="2.5"/>';
    if (done) {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#100b06" stroke="#c9a14e" stroke-width="3"/>';
    } else {
      o += '<rect x="' + hx + '" y="374" width="' + hw + '" height="104" rx="4" fill="#35473f" stroke="#141c17" stroke-width="3.5"/>' +
        '<rect x="' + (hx + 10) + '" y="383" width="' + (hw - 20) + '" height="86" rx="3" fill="none" stroke="#24352d" stroke-width="2"/>' +
        Art.brassPlate(cx, 414, 44, 24, '', 12);
    }
    // 底部两侧散热格（避开中部舱门）
    for (var i = 0; i < 3; i++) {
      o += '<rect x="' + (cx - w / 2 + 26 + i * 13) + '" y="534" width="7" height="28" rx="2" fill="#131d18"/>';
      o += '<rect x="' + (cx + w / 2 - 62 + i * 13) + '" y="534" width="7" height="28" rx="2" fill="#131d18"/>';
    }
    return o;
  };

  // 6 个 Plib 键的微缩符号（画在 0,0 周围、紧凑在台面斜坡上）
  G.miniPl = {
    au_rule: function (done) {
      return '<polyline points="-32,8 -18,-10 -4,7 12,-11 30,8" fill="none" stroke="' + (done ? '#8ef0a0' : '#f0cf7c') + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        [-32, -18, -4, 12, 30].map(function (x, i) { return '<circle cx="' + x + '" cy="' + [8, -10, 7, -11, 8][i] + '" r="3" fill="#6fd8c8" stroke="#111" stroke-width="1.2"/>'; }).join('');
    },
    au_pend: function (done) {
      return [[-24, '#c99a4b'], [0, '#e6b94c'], [24, '#c99a4b']].map(function (b, i) {
        var h = 14 - i * 2;
        return '<path d="M ' + (b[0] - 9) + ' 8 L ' + (b[0] - 6) + ' ' + (8 - h) + ' H ' + (b[0] + 6) + ' L ' + (b[0] + 9) + ' 8 Z" fill="' + b[1] + '" stroke="#1d1409" stroke-width="2"/><circle cx="' + b[0] + '" cy="11" r="2.2" fill="' + (done ? '#8ef0a0' : '#f0cf7c') + '"/>';
      }).join('');
    },
    au_water: function (done) {
      var lv = done ? [14, 9, 12] : [8, 16, 11], s = '';
      for (var i = 0; i < 3; i++) s += '<rect x="' + (-30 + i * 22) + '" y="-11" width="16" height="22" rx="2" fill="#13201d" stroke="#c99a4b" stroke-width="1.8"/><rect x="' + (-28 + i * 22) + '" y="' + (9 - lv[i]) + '" width="12" height="' + lv[i] + '" fill="#58b8b0"/>';
      return s;
    },
    au_hamil: function (done) {
      var pts = [[-30, 8], [-16, -9], [4, 9], [18, -9], [32, 7]], s = '<polyline points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + (done ? '#8ef0a0' : '#f0cf7c') + '" stroke-width="2.6"/>';
      pts.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#e6b94c" stroke="#141c18" stroke-width="1.6"/>'; });
      return s;
    },
    au_orbit: function (done) {
      return '<ellipse cx="0" cy="0" rx="32" ry="11" fill="none" stroke="#c99a4b" stroke-width="2.8"/><ellipse cx="0" cy="0" rx="22" ry="12" fill="none" stroke="' + (done ? '#8ef0a0' : '#6fd8c8') + '" stroke-width="2.8" transform="rotate(-22)"/><circle cx="0" cy="0" r="5.5" fill="#e6b94c" stroke="#1a1207" stroke-width="1.5"/>';
    },
    au_slide: function (done) {
      var s = '';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) {
        if (r === 2 && c === 3) continue;
        s += '<rect x="' + (-32 + c * 16) + '" y="' + (-13 + r * 9) + '" width="14" height="7.5" rx="1.5" fill="' + ((r === 1 && c === 1) || (done && r === 2 && c === 2) ? '#e6b94c' : '#6d7d72') + '" stroke="#141c18" stroke-width="1.2"/>';
      }
      return s;
    }
  };

  G.lockIcon = function (cx, cy, open) {
    return '<g transform="translate(' + cx + ',' + cy + ')">' +
      (open ? '<path d="M -12 -4 L -12 -16 A 12 12 0 0 1 10 -20" fill="none" stroke="#8a7a50" stroke-width="6" stroke-linecap="round"/>' : '<path d="M -12 -4 L -12 -16 A 12 12 0 0 1 12 -16 L 12 -4" fill="none" stroke="url(#brassG)" stroke-width="7"/>') +
      '<rect x="-19" y="-6" width="38" height="30" rx="5" fill="url(#brassG)" stroke="#1d1409" stroke-width="3"/>' +
      '<circle cx="0" cy="7" r="4" fill="#1d1409"/><rect x="-2" y="7" width="4" height="9" fill="#1d1409"/></g>';
  };

  G.lensOverlayCorners = function (s) {
    if (s && s.lensOn) return '<g pointer-events="none"><rect width="1280" height="720" fill="url(#lensGlow)" opacity=".55"/></g>';
    return '';
  };

  Art.LOOT_SPOTS = {
    pz_au_rule: [647, 422, 0.85, 38],
    pz_au_pend: [647, 422, 0.85, 38],
    pz_au_water: [647, 422, 0.85, 38],
    pz_au_hamil: [647, 422, 0.85, 38],
    pz_au_orbit: [647, 422, 0.85, 38],
    pz_au_slide: [647, 422, 0.85, 38],
    ci_cabinet: [909, 445, 0.8, 34],
    sc_shelf: [391, 430, 0.8, 34],
    nx_rope_hang: [391, 430, 0.85, 34],
    ci_pool: [172, 470, 0.85, 34],
    nx_font: [172, 440, 0.85, 34],
    cr_reliquary: [647, 505, 0.85, 34]
  };

  Art.ITEM_ICONS = Art.ITEM_ICONS || {};
  Art.ITEM_ICONS.bell_scale = function () {
    return '<g stroke="#1d1409" stroke-width="2.8" stroke-linejoin="round">' +
      '<path d="M 14 13 Q 32 5 50 13 L 46 31 Q 32 39 18 31 Z" fill="#b88a3e"/>' +
      '<path d="M 9 28 Q 23 20 37 28 L 33 49 Q 23 57 11 49 Z" fill="#d2a24c"/>' +
      '<path d="M 27 26 Q 41 18 55 26 L 51 47 Q 41 55 29 47 Z" fill="#e6b94c"/></g>' +
      '<path d="M 31 31 Q 40 27 48 31" fill="none" stroke="#fff1b8" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M 36 39 C 36 35 42 35 42 39 L 44 42 H 34 Z" fill="#8c6428" stroke="#1d1409" stroke-width="1.5"/>';
  };
  Art.ITEM_ICONS.resonant_drop = function () {
    return '<circle cx="32" cy="34" r="26" fill="#ffe08a" opacity=".2"/>' +
      '<path d="M 32 6 C 42 22 50 32 50 42 A 18 18 0 0 1 14 42 C 14 32 22 22 32 6 Z" fill="#8fe8dc" stroke="#1d1409" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M 32 16 C 38 26 44 33 44 41 A 12 12 0 0 1 20 44 C 26 39 27 29 32 16 Z" fill="#f0cf7c" opacity=".88"/>' +
      '<path d="M 24 34 C 24 28 40 28 40 34 L 43 39 H 21 Z" fill="#e6b94c" stroke="#1d1409" stroke-width="2"/><circle cx="32" cy="42" r="2.5" fill="#1d1409"/>' +
      '<path d="M 21 47 Q 32 53 43 47" fill="none" stroke="#fff6cf" stroke-width="2.4" stroke-linecap="round"/>';
  };
})(typeof window !== 'undefined' ? window : globalThis);
