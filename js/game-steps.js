/* 秋相特写版声明式通关：普通结局「沉钟」→ 回门前 → 封后仪式 → 真结局「归相」 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  var S = [];
  function face(v) { S.push({ op: 'face', view: v }); }
  function hs(id, item) { S.push(item ? { op: 'hs', id: id, item: item } : { op: 'hs', id: id }); }
  function solve(k) { S.push({ op: 'solve', id: k }); }
  function comb(a, b) { S.push({ op: 'comb', a: a, b: b }); }
  function cuE(id) { S.push({ op: 'cuEnter', id: id }); }
  function pull(key, expectLocked) { S.push(expectLocked ? { op: 'cuPull', key: key, expectLocked: true } : { op: 'cuPull', key: key }); }
  function take(key, id) { S.push(id !== undefined ? { op: 'cuTake', key: key, id: id } : { op: 'cuTake', key: key }); }
  function unlock(item) { S.push({ op: 'cuUnlock', item: item }); }
  function exit() { S.push({ op: 'cuExit' }); }
  function dm(which) { S.push({ op: 'dlock', which: which }); }
  function sm(which) { S.push({ op: 'slock', which: which }); }
  function cm() { S.push({ op: 'closeModal' }); }
  function lens(on) { S.push({ op: 'lens', on: on }); }
  function fold() { S.push({ op: 'invFold' }); }
  function sv() { S.push({ op: 'saveLoad' }); }
  function shot(name) { S.push({ op: 'shot', name: name }); }
  function chk(o) { var c = { op: 'check' }; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) c[k] = o[k]; S.push(c); }

  // 1. 前庭北墙：圣器木柜残页1、标尺、圣纹台滤布、水位铜锁472炭芯、导览浮雕
  cuE('cab_narthex'); pull('d0'); take('d0'); pull('d1'); exit();
  hs('ci_gauge');
  hs('pz_au_rule'); solve('au_rule'); hs('pz_au_rule');
  hs('ci_cabinet'); dm('d_cistern'); hs('ci_cabinet');
  hs('nx_map_relief'); cm();

  // 2. 前庭东墙：琉璃瓶木盒空瓶、全空衣箱
  face('narthex_e');
  cuE('cab_bottle_box'); pull('d0'); take('d0', 'empty_bottle'); exit();
  cuE('cab_cloak'); pull('d0'); pull('d1'); shot('cu-cloak-empty'); exit();

  // 3. 前庭南墙：干绒储木盒、麻绳挂架解绳收绳
  face('narthex_s');
  cuE('cab_tinder'); pull('d0'); take('d0', 'tinder'); exit();
  hs('nx_rope_hang'); hs('nx_rope_hang');

  // 4. 前庭西墙：全空油桶木箱、圣水闸铁钩
  face('narthex_w');
  cuE('cab_oil_crate'); pull('d0'); exit();
  hs('pz_au_water'); solve('au_water'); hs('pz_au_water');

  // 5. 穿唯一互通门去骨堂（落 crypt_w）：星环台燧石（第 7 件测 >6 折叠），星图书架铜框
  face('narthex_e'); hs('door_to_crypt');
  face('crypt_w');
  hs('pz_au_orbit'); solve('au_orbit'); hs('pz_au_orbit');
  shot('inv-expanded-7'); fold(); shot('inv-folded-6plus1'); fold(); sv();
  hs('sc_tapestry'); hs('sc_shelf'); sm('s_shelf'); hs('sc_shelf');

  // 6. 回前庭：打水、滤筒滤水合棱镜、合抓钩捞铜钥、特写开锁铜柜拿秘印与残页2
  face('crypt_w'); hs('door_to_narthex');
  face('narthex_n');
  hs('nx_font', 'empty_bottle');
  comb('filter_cloth', 'charcoal');
  comb('murky_water', 'filter_tube');
  comb('prism_frame', 'pure_water');
  comb('rope', 'iron_hook');
  face('narthex_s');
  hs('ci_pool', 'grapnel'); hs('ci_pool');
  face('narthex_w');
  cuE('cab_bell'); pull('d0', true); shot('cu-locked-bell-cab');
  unlock('brass_key'); pull('d0'); take('d0', 'bell_sigil');
  pull('d1'); take('d1'); exit();

  // 7. 修主钟、骨堂巡礼盘火油、火绒盒点两烛取残页3、抄经木柜残页4
  face('narthex_e');
  hs('pz_au_pend'); solve('au_pend'); hs('pz_au_pend');
  face('narthex_s');
  hs('bf_main_bell', 'clapper_core');
  face('narthex_e'); hs('door_to_crypt');
  face('crypt_s');
  hs('pz_au_hamil'); solve('au_hamil'); hs('pz_au_hamil');
  comb('flint', 'tinder');
  hs('cl_candles', 'tinderbox'); hs('cl_candles');
  chk({ flag: 'candlesLit', pages: 3 });
  face('crypt_n');
  cuE('cab_script'); pull('d0'); take('d0'); exit();
  chk({ pages: 4 });

  // 8. 回前庭火油开锈门看935；回骨堂点墓穴烛台、灵视看628、数锁残页5、圣印棺金骨
  face('crypt_w'); hs('door_to_narthex');
  hs('nx_rust_gate', 'oil_flask'); hs('nx_rust_gate');
  face('narthex_e'); hs('door_to_crypt');
  face('crypt_e');
  hs('cr_candles', 'tinderbox');
  lens(true); hs('cr_lens_clue'); shot('lens-clue-628-on'); lens(false); hs('cr_lens_clue');
  hs('cr_niche_lock'); dm('d_crypt'); chk({ pages: 5 });
  cuE('cab_crypt_old'); pull('d0'); exit();
  hs('pz_au_slide'); solve('au_slide'); hs('pz_au_slide');

  // 9. 秘印嵌石座灵视唤醒、金骨归坛、单条背包收起测试、读档、先测真结局拦截再沉钟
  face('crypt_n');
  hs('cr_seal_pedestal', 'bell_sigil');
  lens(true); hs('cr_seal_pedestal'); lens(false);
  hs('cr_reliquary', 'gold_relic');
  fold(); fold(); sv();
  hs('cr_reliquary');
  shot('confirm-normal-lit-true-dim');
  S.push({ op: 'tryEndBlocked', which: 'true' });
  shot('confirm-true-blocked-list');
  S.push({ op: 'confirmEnd', which: 'normal' }, { op: 'cinemaSkip' });
  RL.STEPS = S;

  // 回门前（测试器先自动执行 cinemaBack 落 crypt_n 并触发 ON_RETURN_ENDING_GAME）：封后仪式开归相
  RL.STEPS_TRUE = [
    { op: 'hs', id: 'cr_reliquary' },
    { op: 'check', item: 'bell_scale' },
    { op: 'hs', id: 'cr_reliquary' },
    { op: 'tryEndBlocked', which: 'true' },
    { op: 'closeModal' },
    { op: 'face', view: 'crypt_w' },
    { op: 'hs', id: 'door_to_narthex' },
    { op: 'face', view: 'narthex_n' },
    { op: 'hs', id: 'nx_font', item: 'bell_scale' },
    { op: 'check', flag: 'bellScaleSoaked' },
    { op: 'hs', id: 'nx_font' },
    { op: 'check', item: 'resonant_drop' },
    { op: 'face', view: 'narthex_s' },
    { op: 'hs', id: 'bf_main_bell', item: 'resonant_drop' },
    { op: 'check', flag: 'bellAwakened' },
    { op: 'shot', name: 'bell-awakened' },
    { op: 'face', view: 'narthex_e' },
    { op: 'hs', id: 'door_to_crypt' },
    { op: 'face', view: 'crypt_n' },
    { op: 'hs', id: 'cr_reliquary' },
    { op: 'shot', name: 'confirm-true-lit-both' },
    { op: 'confirmEnd', which: 'true' },
    { op: 'cinemaSkip' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
