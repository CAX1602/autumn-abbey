/* 秋相《沉钟院》静态数据：道具、24 视角、热点表、锁、残页、结局元数据 */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.GAME_ID = 'autumn-abbey';
  RL.SAVE_KEY = 'quad_save_autumn_abbey_v1';
  RL.LENS_ITEM = 'aqua_prism';
  RL.START_SCENE = 'narthex';
  RL.START_VIEW = 'narthex_n';
  RL.WHO_NAMES = { monk: '沉钟修士' };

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
    brass_key: { name: '黄铜钥匙', short: '铜钥', desc: '开铜钟塔侧柜铜锁', back: '匙柄刻着一口小钟。' },
    flint: { name: '燧火石', short: '火石', desc: '与干绒团合成火绒盒', back: '一敲就溅火星。' },
    tinder: { name: '干绒团', short: '干绒', desc: '与燧火石合成火绒盒', back: '干燥易燃的绒团。' },
    tinderbox: { name: '火绒盒', short: '火绒', desc: '点燃回廊与墓穴蜡烛', back: '火石干绒齐备的火种。' },
    clapper_core: { name: '钟舌铜芯', short: '钟舌', desc: '装入钟楼主钟修复哑钟', back: '沉钟缺失的撞舌。' },
    bell_sigil: { name: '古钟秘印', short: '秘印', desc: '嵌入墓穴秘印石座', back: '刻着六室连纹的铜印。' },
    gold_relic: { name: '金骨圣物', short: '金骨', desc: '安放于金骨堂终局圣坛', back: '圣棺里供奉的金色圣骨。' },
    oil_flask: { name: '火油壶', short: '火油', desc: '润滑前厅锈死铁门铰链', back: '一次用完即弃的油壶。' }
  };
  RL.PERMANENT_TOOLS = [{ id: 'aqua_prism', flag: 'lensUnlocked', noteId: 'lens_note' }];
  RL.TOOL_RULES = {
    oil_flask: function (s) { return !!s.flags.rustGateOpen; },
    brass_key: function (s) { return !!s.flags.brassCabOpen; },
    filter_tube: function (s) { return !!s.flags.lensUnlocked; },
    tinderbox: function (s) { return !!(s.flags.candlesLit && s.flags.cryptCandlesLit); }
  };

  var ROOMS = [
    ['narthex', '积水前厅'], ['belfry', '铜钟塔'], ['cistern', '圣水蓄池'],
    ['cloister', '回廊庭院'], ['script', '抄经室'], ['crypt', '水下墓穴']
  ];
  RL.VIEWS = {};
  RL.VIEW_DEFAULT = {};
  ROOMS.forEach(function (r) {
    var ks = ['n', 'e', 's', 'w'], ns = ['北', '东', '南', '西'];
    RL.VIEW_DEFAULT[r[0]] = r[0] + '_n';
    ks.forEach(function (k, i) {
      var id = r[0] + '_' + k;
      RL.VIEWS[id] = { room: r[0], title: r[1] + '·' + ns[i], left: r[0] + '_' + ks[(i + 3) % 4], right: r[0] + '_' + ks[(i + 1) % 4] };
    });
  });

  RL.VIEW_HS = {
    narthex_n: ['nx_ledge', 'nx_font', 'pz_au_rule', 'nx_map_relief', 'nx_gate_bf'],
    narthex_e: ['nx_rust_gate', 'nx_glass', 'nx_bench', 'nx_wall_lamp', 'nx_ossuary_box'],
    narthex_s: ['nx_fresco', 'nx_chest', 'nx_basin_dec', 'nx_monk', 'nx_gate_ci'],
    narthex_w: ['nx_gate_cl', 'nx_prayer', 'nx_candle_niche', 'nx_rope_hang', 'nx_plaque_w'],
    belfry_n: ['bf_bell_left', 'pz_au_pend', 'bf_niche', 'bf_cabinet', 'bf_great_bell'],
    belfry_e: ['bf_main_bell', 'bf_brazier', 'bf_gear_wall', 'bf_rope_coil', 'bf_gate_ci'],
    belfry_s: ['bf_gate_nx', 'bf_bell_c', 'bf_bell_small', 'bf_chime_rope'],
    belfry_w: ['bf_window_w', 'bf_clock_face', 'bf_ladder', 'bf_mason_marks'],
    cistern_n: ['ci_gate_bf', 'ci_pipe_gauge', 'ci_pool', 'pz_au_water', 'ci_window', 'ci_valve_rack'],
    cistern_e: ['ci_gauge', 'ci_crate', 'ci_pipe_window', 'ci_cabinet', 'ci_siphon'],
    cistern_s: ['ci_chain_wheel', 'ci_sluice_gate', 'ci_lantern', 'ci_gate_cr'],
    cistern_w: ['ci_water_mark', 'ci_alcove', 'ci_bucket', 'ci_gate_nx', 'ci_pipe_h'],
    cloister_n: ['cl_arcade', 'cl_well_rim', 'pz_au_hamil', 'cl_lantern_post', 'cl_boss_studs'],
    cloister_e: ['cl_dead_tree', 'cl_candles', 'cl_hanging_chain', 'cl_fountain_bowl', 'cl_gate_nx'],
    cloister_s: ['cl_arcade_s', 'cl_bench_s', 'cl_birdbath', 'cl_gate_sc', 'cl_gate_clue'],
    cloister_w: ['cl_rain_trough', 'cl_arch_w', 'cl_statue_bell', 'cl_pillar_w'],
    script_n: ['sc_books', 'sc_armillary', 'pz_au_orbit', 'sc_window', 'sc_astrolabe'],
    script_e: ['sc_tapestry', 'sc_desk', 'sc_window_e', 'sc_shelf', 'sc_orbit_plaque'],
    script_s: ['sc_gate_cl', 'sc_star_chart', 'sc_desk_s', 'sc_candle_stand'],
    script_w: ['sc_lectern', 'sc_gold_picture', 'sc_quill_pot', 'sc_gate_nx'],
    crypt_n: ['cr_gate_ci', 'cr_bone_niche', 'cr_coffin_slide', 'pz_au_slide', 'cr_seal_pedestal'],
    crypt_e: ['cr_code_plate', 'cr_candles', 'cr_skull_shelf', 'cr_niche_lock', 'cr_lens_clue'],
    crypt_s: ['cr_mural_wave', 'cr_sarcophagus_a', 'cr_grate_crypt', 'cr_sarcophagus_b'],
    crypt_w: ['cr_iron_bars', 'cr_altar_candles', 'cr_reliquary', 'cr_gold_frieze']
  };

  RL.LOOT_PLACE = {
    nx_ledge: '前厅石搁板', pz_au_rule: '圣纹台暗格', nx_rope_hang: '前厅绳挂架',
    bf_brazier: '钟楼冷炭盆', pz_au_pend: '三钟谱铜台', bf_cabinet: '钟楼侧柜',
    pz_au_water: '圣水闸暗格', ci_pool: '蓄水池水面', pz_au_hamil: '巡礼铜盘座',
    ci_cabinet: '刻度锁铜柜', pz_au_orbit: '星环盘暗格', sc_shelf: '经书架暗格',
    pz_au_slide: '圣印棺台'
  };

  RL.DLOCKS = {
    d_cistern: {
      title: '水位铜锁', len: 3, answer: [4, 7, 2], flag: 'dl_cistern_open',
      revealHs: 'ci_cabinet', revealItems: ['charcoal'], initDigits: [0, 0, 0],
      hints: ['看同一面墙上的水位标尺铜柱。', '三列铜珠从左到右数是 4、7、2。', '直接拨到 4、7、2，点钥匙钮。']
    },
    d_crypt: {
      title: '钟骨数锁', len: 3, answer: [6, 2, 8], flag: 'dl_crypt_open', initDigits: [1, 1, 1],
      customSuccess: function (s) {
        s.flags.cryptNicheOpen = true;
        return RL.pushPageNote(s, RL.evSay('暗柜弹开，露出一页金纹残页。'), 5);
      },
      hints: ['锁旁湿石墙藏着肉眼看不见的钟谱。', '持有圣水棱镜时，点右上角「灵视」看锁旁墙面。', '灵视点阵从左到右是 6、2、8。']
    }
  };
  RL.SLOCKS = {
    s_gate: {
      title: '巡礼符锁', symbols: ['wave', 'sun', 'moon', 'star', 'tri', 'cross'], answer: ['moon', 'wave', 'star'],
      flag: 'sl_gate_open', initVals: ['sun', 'sun', 'sun'],
      customSuccess: function () { return RL.evSay('门楣三符亮起，石门滑开。'); },
      hints: ['看门楣上方横匾的三枚符号。', '横匾从左到右：月亮、波纹、星星。', '依次拨成月、波、星，点钥匙钮。']
    },
    s_shelf: {
      title: '星图符锁', symbols: ['sun', 'moon', 'star', 'eye', 'diamond', 'wave'], answer: ['star', 'eye', 'sun'],
      flag: 'sl_shelf_open', revealHs: 'sc_shelf', revealItems: ['prism_frame'], initVals: ['moon', 'moon', 'moon'],
      hints: ['暗格旁的星图挂毯绣着三枚符号。', '挂毯上三纹依次是星、眼、日。', '依次拨成星、眼、日，点钥匙钮。']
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
  RL.ON_ALL_PAGES = function (s) { s.flags.allPagesMerged = true; RL.note(s, 'pages_full', '五页合一', '五张残页钟舌连成一线，指向墓穴秘印与灵视。'); };

  RL.DOCS = {
    doc_map: {
      title: '修道院平面图浮雕',
      html: '<div style="text-align:center"><svg viewBox="0 0 640 300" width="600" height="280" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="4" y="4" width="632" height="292" rx="8" fill="#222d29" stroke="#c99a4b" stroke-width="3"/>' +
        '<g stroke="#7fc7bd" stroke-width="4" fill="none" opacity=".85"><path d="M 190 90 L 310 90 M 190 130 L 110 210 M 350 130 L 470 210 M 310 90 L 470 90 M 150 250 L 470 250 M 190 150 L 190 250"/></g>' +
        '<g fill="#2e423b" stroke="#f0cf7c" stroke-width="2.5"><rect x="140" y="45" width="100" height="52" rx="6"/><rect x="290" y="45" width="120" height="52" rx="6"/><rect x="80" y="120" width="110" height="52" rx="6"/><rect x="440" y="120" width="130" height="52" rx="6"/><rect x="70" y="220" width="120" height="52" rx="6"/><rect x="440" y="220" width="130" height="52" rx="6"/></g>' +
        '<g font-family="KaiTi,serif" font-size="20" fill="#f4e2b5" text-anchor="middle"><text x="190" y="78">铜钟塔</text><text x="350" y="78">圣水蓄池</text><text x="135" y="153">积水前厅</text><text x="505" y="153">回廊庭院</text><text x="130" y="253">水下墓穴</text><text x="505" y="253">星象抄经</text></g>' +
        '<g font-family="serif" font-size="13" fill="#a8d4c8" text-anchor="middle"><text x="320" y="285">拱门相连 · 水路退后可见墓穴 · 锈门涂油近路通抄经</text></svg></div>'
    },
    doc_chant: {
      title: '钟谱抄本',
      html: '<h3 style="text-align:center;margin:4px 0">沉钟六室连诵</h3><p style="text-align:center">受洗定折 · 三钟合谱 · 圣水退闸</p><p style="text-align:center">回廊成环 · 星环归位 · 圣棺滑金</p><p style="text-align:center;color:#5c4020">六印皆解，金骨归坛，沉钟乃止。</p>'
    }
  };

  RL.ENDING_META = {
    gameKey: 'autumn', code: '935', cubeColor: '#e6b94c', cubeName: '金方块',
    confirmTitle: '沉钟圣坛', normalLabel: '沉钟', trueLabel: '归相', backLabel: '再看',
    normalEndTitle: '沉钟入水', trueEndTitle: '金印破水',
    normalEndDesc: '金骨归坛，最后一记钟声沉进湖底。',
    trueEndDesc: '五页钟谱合一，金方块照亮去冬之路。',
    codeLabel: '秋相密符', codeTip: '同站下一相自动继承；离线请记下这组三位密符。',
    otherHint: '集齐五张残页，并以圣水棱镜唤醒古钟秘印，可开真结局。',
    portalURL: 'https://cax1602.github.io/four-phases-lake/', portalLabel: '湖之四相总入口',
    seriesTag: '湖之四相 · 秋相 沉钟院', returnView: 'crypt_w',
    nextURL: 'https://cax1602.github.io/winter-spire/', nextLabel: '下一相 · 白夜塔 ›'
  };
})(typeof window !== 'undefined' ? window : globalThis);
