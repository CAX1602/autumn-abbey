/* 秋相《沉钟院》特写版 v3 静态配置：2 房 × 4 面 = 8 视角、特写柜、锁、残页、结局元数据 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.GAME_ID = 'autumn-abbey';
  RL.SAVE_KEY = 'quad_save_autumn_abbey_v2';
  RL.LENS_ITEM = 'aqua_prism';
  RL.START_SCENE = 'narthex';
  RL.START_VIEW = 'narthex_n';
  RL.START_ITEMS = [];
  RL.WHO_NAMES = { monk: '沉钟修士' };
  RL.UI_CFG = { verticalInventory: true, invPerCol: 6, closeUp: true, holdMs: 650, compass: true };
  RL.DESIGN_TARGET = { minViews: 8, minRooms: 2 };

  RL.SLOT_RECTS = {
    A: [80, 236, 184, 350],
    B: [286, 90, 210, 172],
    C: [286, 290, 210, 296],
    D: [522, 270, 250, 316],
    E: [798, 90, 222, 164],
    F: [798, 278, 222, 308]
  };

  RL.ITEMS = {
    empty_bottle: { name: '空琉璃瓶', short: '空瓶', desc: '到受洗石盆或水池装圣水', back: '瓶壁冰凉，可盛液体。' },
    murky_water: { name: '浊圣水', short: '浊水', desc: '与炭滤筒组合滤成澄水', back: '水里有细沙与铜锈。' },
    filter_cloth: { name: '细麻滤布', short: '滤布', desc: '与木炭芯合成炭滤筒', back: '浆洗过的细密麻布。' },
    charcoal: { name: '木炭芯', short: '炭芯', desc: '与细麻滤布合成滤筒', back: '能吸附水中浊物。' },
    filter_tube: { name: '炭滤筒', short: '滤筒', desc: '把浊圣水过滤成澄水', back: '麻布裹着炭芯的滤筒。' },
    pure_water: { name: '澄圣水', short: '澄水', desc: '与三棱铜框合成棱镜', back: '澄澈得能照见星子。' },
    prism_frame: { name: '三棱铜框', short: '铜框', desc: '与澄圣水合成圣水棱镜', back: '暗格里取出的三棱骨架。' },
    aqua_prism: { name: '圣水棱镜', short: '棱镜', desc: '开灵视显隐形钟谱符文', back: '注满澄水的三棱镜。' },
    rope: { name: '粗麻绳', short: '麻绳', desc: '与老铁钩合成抓钩', back: '结实浸蜡的旧缆绳。' },
    iron_hook: { name: '老铁钩', short: '铁钩', desc: '与粗麻绳合成抓钩', back: '钩尖磨得发亮。' },
    grapnel: { name: '打捞抓钩', short: '抓钩', desc: '打捞蓄水池水底沉物', back: '三爪铁钩坠着麻绳。' },
    brass_key: { name: '黄铜钥匙', short: '铜钥', desc: '开钟楼挂锁铜柜（特写里点锁）', back: '匙柄刻着一口小钟。' },
    flint: { name: '燧火石', short: '火石', desc: '与干绒团合成火绒盒', back: '一敲就溅火星。' },
    tinder: { name: '干绒团', short: '干绒', desc: '与燧火石合成火绒盒', back: '干燥易燃的绒团。' },
    tinderbox: { name: '火绒盒', short: '火绒', desc: '点燃回廊与墓穴蜡烛', back: '火石干绒齐备的火种。' },
    clapper_core: { name: '钟舌铜芯', short: '钟舌', desc: '装入钟楼主钟修复哑钟', back: '沉钟缺失的撞舌。' },
    bell_sigil: { name: '古钟秘印', short: '秘印', desc: '嵌入墓穴秘印石座', back: '刻着六室连纹的铜印。' },
    gold_relic: { name: '金骨圣物', short: '金骨', desc: '安放于金骨堂终局圣坛', back: '圣棺里供奉的金色圣骨。' },
    oil_flask: { name: '火油壶', short: '火油', desc: '润滑前厅锈死铁门铰链', back: '一次用完即弃的油壶。' },
    bell_scale: { name: '沉钟铜鳞', short: '铜鳞', desc: '放进前庭受洗石盆泡成圣露' },
    resonant_drop: { name: '鸣金圣露', short: '圣露', desc: '浇上南墙大主钟唤醒钟鸣' }
  };
  RL.PERMANENT_TOOLS = [{ id: 'aqua_prism', flag: 'lensUnlocked', noteId: 'lens_note' }];
  RL.TOOL_RULES = {
    oil_flask: function (s) { return !!s.flags.rustGateOpen; },
    filter_tube: function (s) { return !!s.flags.lensUnlocked; },
    tinderbox: function (s) { return !!(s.flags.candlesLit && s.flags.cryptCandlesLit); },
    grapnel: function (s) { return !!s.flags.cisternSalvaged; }
  };

  var roomSpec = [
    { room: 'narthex', roomName: '前庭钟廊', dot: '#e6b94c' },
    { room: 'crypt', roomName: '水下骨堂', dot: '#6fd8c8' }
  ];
  var dirCN = { n: '北', e: '东', s: '南', w: '西' };
  var hsTable = {
    narthex_n: ['nx_font', 'ci_gauge', 'cab_narthex', 'pz_au_rule', 'nx_map_relief', 'ci_cabinet'],
    narthex_e: ['door_to_crypt', 'nx_rust_gate', 'cab_bottle_box', 'pz_au_pend', 'nx_glass', 'cab_cloak'],
    narthex_s: ['ci_pool', 'nx_prayer', 'nx_rope_hang', 'bf_main_bell', 'bf_clock_face', 'cab_tinder'],
    narthex_w: ['cab_oil_crate', 'ci_pipe_gauge', 'cab_bell', 'pz_au_water', 'nx_plaque_w', 'ci_alcove'],
    crypt_n: ['cr_seal_pedestal', 'hs_relic_fresco', 'cab_script', 'cr_reliquary', 'hs_code_935', 'hs_sanctuary_candle'],
    crypt_e: ['cr_candles', 'cr_lens_clue', 'cr_niche_lock', 'pz_au_slide', 'cr_code_plate', 'cab_crypt_old'],
    crypt_s: ['cl_candles', 'hs_cloister_lantern', 'cl_boss_studs', 'pz_au_hamil', 'cl_birdbath', 'cl_rain_trough'],
    crypt_w: ['door_to_narthex', 'sc_tapestry', 'sc_shelf', 'pz_au_orbit', 'sc_orbit_plaque', 'sc_armillary']
  };
  RL.VIEWS = {}; RL.VIEW_DEFAULT = { narthex: 'narthex_n', crypt: 'crypt_n' }; RL.VIEW_HS = {};
  roomSpec.forEach(function (rs) {
    var order = ['n', 'e', 's', 'w'];
    order.forEach(function (d, i) {
      var id = rs.room + '_' + d;
      RL.VIEWS[id] = {
        room: rs.room, title: rs.roomName + ' · ' + dirCN[d], dir: d, roomDot: rs.dot,
        left: rs.room + '_' + order[(i + 3) % 4], right: rs.room + '_' + order[(i + 1) % 4]
      };
      RL.VIEW_HS[id] = hsTable[id].slice();
    });
  });

  function twoDrawers(items0, pages0, items1, pages1) {
    return [
      { key: 'd0', kind: 'drawer', rect: [392, 172, 496, 108], pullDy: 20, items: items0 || [], pages: pages0 || [] },
      { key: 'd1', kind: 'drawer', rect: [392, 342, 496, 108], pullDy: 20, items: items1 || [], pages: pages1 || [] }
    ];
  }
  RL.ZOOMABLE = {
    cab_narthex: { label: '前庭圣器木柜', color: '#6b5338', wall: '#3d443b', box: [356, 108, 568, 400], parts: twoDrawers([], [1], [], []) },
    cab_bottle_box: { label: '琉璃瓶木盒', color: '#7a5c3a', wall: '#3d443b', box: [356, 108, 568, 400], parts: twoDrawers(['empty_bottle'], [], [], []) },
    cab_cloak: { label: '修士空衣箱', color: '#4e3f2d', wall: '#3d443b', box: [356, 108, 568, 400], parts: twoDrawers([], [], [], []) },
    cab_oil_crate: { label: '空油桶木箱', color: '#59422b', wall: '#3d443b', box: [356, 108, 568, 400], parts: twoDrawers([], [], [], []) },
    cab_tinder: { label: '干绒储木盒', color: '#8a6a42', wall: '#3d443b', box: [356, 108, 568, 400], parts: twoDrawers(['tinder'], [], [], []) },
    cab_bell: {
      label: '钟楼挂锁铜柜', color: '#9b7a3c', wall: '#3d443b', box: [356, 108, 568, 400],
      lockFlag: 'brassCabOpen', itemUnlock: { item: 'brass_key', flag: 'brassCabOpen' },
      parts: twoDrawers(['bell_sigil'], [], [], [2])
    },
    cab_script: { label: '抄经木柜', color: '#5f4a32', wall: '#143734', box: [356, 108, 568, 400], parts: twoDrawers([], [4], [], []) },
    cab_crypt_old: { label: '墓穴旧木柜', color: '#3e4f49', wall: '#143734', box: [356, 108, 568, 400], parts: twoDrawers([], [], [], []) }
  };

  RL.LOOT_PLACE = {
    pz_au_rule: '前庭圣纹铜台', pz_au_pend: '前庭三钟谱铜台', pz_au_water: '前庭圣水闸台',
    pz_au_hamil: '骨堂巡礼铜盘台', pz_au_orbit: '骨堂星环铜台', pz_au_slide: '骨堂圣印棺台',
    ci_cabinet: '北墙刻度铜锁箱', sc_shelf: '西墙星图经书架暗格', nx_rope_hang: '南墙麻绳挂架',
    ci_pool: '南墙蓄水池水面', nx_font: '前庭北墙受洗石盆', cr_reliquary: '骨堂金骨圣坛'
  };

  RL.DLOCKS = {
    d_cistern: {
      title: '水位铜锁', len: 3, answer: [4, 7, 2], flag: 'dl_cistern_open',
      revealHs: 'ci_cabinet', revealItems: ['charcoal'], initDigits: [0, 0, 0],
      hints: ['密码在前庭钟廊北墙的水位标尺铜珠上。', '看同一面北墙上方水位标尺的三列铜珠数。', '从左到右三列铜珠是 4、7、2。']
    },
    d_crypt: {
      title: '钟骨数锁', len: 3, answer: [6, 2, 8], flag: 'dl_crypt_open', initDigits: [1, 1, 1],
      customSuccess: function (s) {
        s.flags.cryptNicheOpen = true;
        return RL.pushPageNote(s, RL.evSay('暗龛弹开，露出一页金纹残页。'), 5);
      },
      hints: ['锁旁湿石墙藏着灵视才见的光点阵。', '先合成圣水棱镜（空瓶打水→滤布炭芯滤筒滤浊水→澄水配铜框），开右上角灵视看骨堂东墙数锁左侧湿石墙。', '灵视点阵从左到右是 6、2、8。']
    }
  };
  RL.SLOCKS = {
    s_shelf: {
      title: '星图符锁', symbols: ['sun', 'moon', 'star', 'eye', 'diamond', 'wave'],
      answer: ['star', 'eye', 'sun'], flag: 'sl_shelf_open',
      revealHs: 'sc_shelf', revealItems: ['prism_frame'], initVals: ['moon', 'moon', 'moon'],
      hints: ['暗格旁星图挂毯绣着三枚符号。', '看水下骨堂西墙挂毯上的星、眼、日三枚金纹。', '依次拨成星星、眼睛、太阳。']
    }
  };

  function pageIcon(n, big) {
    var s = (big ? 1.25 : 1), w = '', i;
    for (i = 0; i < n; i++) w += '<path d="M 92 ' + (22 + i * 9) + ' Q 106 ' + (14 + i * 9) + ' 120 ' + (22 + i * 9) + ' T 148 ' + (22 + i * 9) + '" fill="none" stroke="#7fc7bd" stroke-width="2.2"/>';
    var px = [76, 90, 106, 122, 136][n - 1];
    return '<svg viewBox="0 0 220 74" width="' + Math.round(200 * s) + '" height="' + Math.round(67 * s) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="212" height="66" rx="5" fill="#202b27" stroke="#c99a4b" stroke-width="2"/>' +
      '<path d="M 52 14 h 14 M 59 14 v 5 M 47 38 C 47 26 51 21 59 21 C 67 21 71 26 71 38 L 76 46 H 42 Z" fill="#e6b94c" stroke="#2b1e0d" stroke-width="2"/>' +
      '<circle cx="' + px + '" cy="56" r="5" fill="#f0cf7c" stroke="#1a1207" stroke-width="2"/>' +
      w + '<text x="186" y="44" text-anchor="middle" font-size="22" fill="#e6b94c" font-family="serif">' + n + '</text></svg>';
  }
  RL.PAGE_TOTAL = 5;
  RL.PAGES = {
    1: { title: '残页一', iconsHTML: function () { return pageIcon(1, false); }, text: '钟舌左偏，水起第一纹。' },
    2: { title: '残页二', iconsHTML: function () { return pageIcon(2, false); }, text: '二纹之后，钟舌近中左。' },
    3: { title: '残页三', iconsHTML: function () { return pageIcon(3, false); }, text: '三纹居中，镜照古钟印。' },
    4: { title: '残页四', iconsHTML: function () { return pageIcon(4, false); }, text: '四纹右移，金骨归于坛。' },
    5: { title: '残页五', iconsHTML: function () { return pageIcon(5, false); }, text: '五纹尽处，六锁同开时。' }
  };
  RL.pageMergeHTML = function () {
    var s = '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center">';
    for (var i = 1; i <= 5; i++) s += pageIcon(i, false);
    s += '</div><div class="doc-paper" style="margin-top:6px;padding:6px 12px;font-size:13px;text-align:center"><p style="margin:0">五纹连钟舌，灵视启古印（935）。</p></div>';
    return s;
  };
  RL.ON_ALL_PAGES = function (s) { s.flags.allPagesMerged = true; RL.note(s, 'pages_full', '五页合一', '五张残页钟舌连成一线，指向石座秘印与灵视。'); };

  RL.DOCS = {
    doc_map: {
      title: '修道院两房导览浮雕',
      html: '<div style="text-align:center"><svg viewBox="0 0 640 290" width="600" height="272" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="4" width="632" height="282" rx="8" fill="#222d29" stroke="#c99a4b" stroke-width="3"/>' +
        '<rect x="40" y="44" width="220" height="150" rx="10" fill="#575b50" stroke="#e6b94c" stroke-width="3"/>' +
        '<rect x="380" y="44" width="220" height="150" rx="10" fill="#1d4c48" stroke="#6fd8c8" stroke-width="3"/>' +
        '<text x="150" y="100" text-anchor="middle" font-family="KaiTi,serif" font-size="26" fill="#f6e3b4">前庭钟廊</text>' +
        '<text x="490" y="100" text-anchor="middle" font-family="KaiTi,serif" font-size="26" fill="#d8fbf4">水下骨堂</text>' +
        '<path d="M 132 150 C 132 128 168 128 168 150 L 174 162 H 126 Z" fill="#e6b94c" stroke="#23190c" stroke-width="2.5"/><circle cx="150" cy="168" r="4" fill="#e6b94c"/>' +
        '<path d="M 456 146 Q 472 134 488 146 T 520 146 M 456 160 Q 472 148 488 160 T 520 160" fill="none" stroke="#8fe8dc" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M 272 112 H 366 M 352 100 L 368 112 L 352 124 M 368 136 H 274 M 288 124 L 272 136 L 288 148" fill="none" stroke="#f0cf7c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g transform="translate(320,214)"><path d="M -18 14 V -8 A 18 18 0 0 1 18 -8 V 14 Z" fill="#3b2c1d" stroke="#f0cf7c" stroke-width="2.5"/><circle cx="8" cy="4" r="2.5" fill="#f0cf7c"/></g>' +
        '<text x="320" y="262" text-anchor="middle" font-family="KaiTi,serif" font-size="18" fill="#e8d5a4">唯一互通门：前庭东墙 ↔ 骨堂西墙</text></svg></div>'
    },
    doc_chant: {
      title: '钟谱抄本',
      html: '<h3 style="text-align:center;margin:4px 0">沉钟六机连诵</h3><p style="text-align:center">圣纹折痕 · 三钟谱律 · 圣水退闸</p><p style="text-align:center">巡礼铜钉 · 星环归位 · 圣印滑金</p><p style="text-align:center;color:#5c4020">六机皆解，金骨归坛，沉钟乃止。</p>'
    }
  };

  RL.ENDING_META = {
    gameKey: 'autumn', code: '935', cubeColor: '#e6b94c', cubeName: '金方块',
    confirmTitle: '沉钟圣坛', normalLabel: '沉钟', trueLabel: '归相', backLabel: '再看',
    normalEndTitle: '沉钟入水', trueEndTitle: '金印破水',
    normalEndDesc: '金骨归坛，最后一记钟声沉进湖底。点「回到门前」看看水底留下的东西。',
    trueEndDesc: '五页钟谱合一，金方块照亮去冬之路。',
    normalNote: '归相须先「沉钟」：回来后在圣坛取铜鳞，泡圣露唤醒主钟。',
    trueNote: '下面条件全部打勾后，「归相」即点亮可开。',
    codeLabel: '秋相密符', codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '归相须先沉钟一次，点「回到门前」完成沉后仪式再来。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 秋相 沉钟院', returnView: 'crypt_n',
    nextURL: 'https://cax1602.github.io/winter-spire/', nextLabel: '下一相 · 白夜塔 ›'
  };
})(typeof window !== 'undefined' ? window : globalThis);
