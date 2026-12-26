/* 秋相声明式通关步骤：普通结局全流程 + 回门前直接真结局（纯 JSON op） */
(function (root) {
  'use strict';
  var RL = root.RL;
  function hs(id, item) { var o = { op: 'hs', id: id }; if (item) o.item = item; return o; }
  function face(v) { return { op: 'face', view: v }; }
  function solve(id) { return { op: 'solve', id: id }; }
  function dl(which) { return { op: 'dlock', which: which }; }
  function sl(which) { return { op: 'slock', which: which }; }
  function comb(a, b) { return { op: 'comb', a: a, b: b }; }
  function lens(on) { return { op: 'lens', on: on }; }
  function saveLoad() { return { op: 'saveLoad' }; }
  function closeModal() { return { op: 'closeModal' }; }
  function check(o) { o.op = 'check'; return o; }

  RL.STEPS = [
    // 1. 前厅北：取空瓶、打水、看平面浮雕；前厅西拿麻绳（先解带回形提示钮的回廊巡）
    hs('nx_ledge'), hs('nx_ledge'),
    hs('nx_font', 'empty_bottle'),
    hs('nx_map_relief'), closeModal(),
    face('narthex_w'),
    hs('nx_rope_hang'), hs('nx_rope_hang'),
    hs('nx_gate_cl'),
    // 3. 回廊：解回廊巡拿火油壶，解南门符印锁进抄经室
    face('cloister_n'),
    hs('pz_au_hamil'), solve('au_hamil'), hs('pz_au_hamil'),
    face('cloister_s'),
    hs('cl_gate_clue'),
    hs('cl_gate_sc'), sl('s_gate'), hs('cl_gate_sc'),
    // 4. 抄经室：解星环盘拿火石与残页四，开经书架暗格拿三棱铜框
    face('script_n'),
    hs('pz_au_orbit'), solve('au_orbit'), hs('pz_au_orbit'),
    hs('sc_armillary'),
    face('script_e'),
    hs('sc_tapestry'),
    hs('sc_shelf'), sl('s_shelf'), hs('sc_shelf'),
    face('script_s'),
    hs('sc_gate_cl'),
    face('cloister_e'),
    hs('cl_gate_nx'),
    // 5. 前厅东：火油润滑锈铁门（火油自动收），第 1 次刷新读档
    face('narthex_e'),
    hs('nx_rust_gate', 'oil_flask'),
    check({ flag: 'rustGateOpen' }),
    saveLoad(),
    // 6. 回前厅北解折痕锁拿滤布，再去钟楼解三钟谱拿钟舌、取残页二、修主钟
    face('narthex_n'),
    hs('pz_au_rule'), solve('au_rule'), hs('pz_au_rule'),
    hs('nx_gate_bf'),
    face('belfry_n'),
    hs('pz_au_pend'), solve('au_pend'), hs('pz_au_pend'),
    hs('bf_niche'),
    face('belfry_e'),
    hs('bf_brazier'), hs('bf_brazier'),
    hs('bf_main_bell', 'clapper_core'),
    hs('bf_gate_ci'),
    // 7. 蓄池：解圣水闸退水位，做抓钩打捞铜钥，开刻度铜锁柜
    hs('pz_au_water'), solve('au_water'), hs('pz_au_water'),
    comb('rope', 'iron_hook'),
    hs('ci_pool', 'grapnel'), hs('ci_pool'),
    face('cistern_e'),
    hs('ci_gauge'),
    hs('ci_cabinet'), dl('d_cistern'), hs('ci_cabinet'),
    // 8. 滤水、合成圣水棱镜、开关灵视、第 2 次刷新读档
    comb('filter_cloth', 'charcoal'),
    comb('murky_water', 'filter_tube'),
    comb('prism_frame', 'pure_water'),
    lens(true), lens(false),
    saveLoad(),
    // 9. 回钟楼用铜钥开侧柜拿古钟秘印，合火绒盒
    face('cistern_n'),
    hs('ci_gate_bf'),
    face('belfry_n'),
    hs('bf_cabinet', 'brass_key'), hs('bf_cabinet'),
    comb('flint', 'tinder'),
    face('belfry_s'),
    hs('bf_gate_nx'),
    // 10. 前厅南拿残页一、听修士说话，去回廊点烛拿残页三
    face('narthex_s'),
    hs('nx_fresco'),
    hs('nx_monk'),
    face('narthex_w'),
    hs('nx_gate_cl'),
    hs('cl_candles', 'tinderbox'),
    hs('cl_candles'),
    // 11. 经前厅南水渠门去蓄池西，转南踏下退水石阶进墓穴
    hs('cl_gate_nx'),
    face('narthex_s'),
    hs('nx_gate_ci'),
    face('cistern_s'),
    hs('ci_gate_cr'),
    // 12. 墓穴：解圣印棺拿金骨、放秘印并用灵视唤醒
    hs('pz_au_slide'), solve('au_slide'), hs('pz_au_slide'),
    hs('cr_seal_pedestal', 'bell_sigil'),
    lens(true),
    hs('cr_seal_pedestal'),
    // 13. 墓穴东：灵视读隐形点阵，看 935 铜牌，点壁龛烛（火绒盒收走），开数锁拿残页五
    face('crypt_e'),
    hs('cr_lens_clue'),
    hs('cr_code_plate'),
    lens(false),
    hs('cr_candles', 'tinderbox'),
    check({ flag: 'cryptCandlesLit' }),
    hs('cr_niche_lock'), dl('d_crypt'),
    check({ pages: 5, noModal: true }),
    // 14. 墓穴西：安放金骨圣物，第 3 次读档后开普通结局
    face('crypt_w'),
    hs('cr_reliquary', 'gold_relic'),
    saveLoad(),
    check({ flag: 'relicPlaced', view: 'crypt_w', pages: 5 }),
    hs('cr_reliquary'),
    { op: 'confirmEnd', which: 'normal' },
    { op: 'cinemaSkip' }
  ];

  // 从普通结局「回到门前」落在 returnView = crypt_w，条件已齐直接开真结局
  RL.STEPS_TRUE = [
    check({ view: 'crypt_w', flag: 'relicPlaced', pages: 5 }),
    hs('cr_reliquary'),
    { op: 'confirmEnd', which: 'true' },
    { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
