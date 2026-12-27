/* 秋相特写版逻辑 C：组合、6 机关奖励、里程碑、结局判定、透镜钩子与回门前变化 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  function say(t) { return RL.evSay(t); }
  function pick1(id) { return RL.evLines([RL.pickupLine(id)]); }

  RL.COMBO_LIST = [
    { a: 'filter_cloth', b: 'charcoal', run: function (s) {
      RL.take(s, 'filter_cloth'); RL.take(s, 'charcoal'); RL.give(s, 'filter_tube');
      s.flags.madeFilter = true;
      return pick1('filter_tube');
    } },
    { a: 'murky_water', b: 'filter_tube', run: function (s) {
      RL.take(s, 'murky_water'); RL.give(s, 'pure_water');
      s.flags.madePureWater = true;
      return pick1('pure_water');
    } },
    { a: 'prism_frame', b: 'pure_water', run: function (s) {
      RL.take(s, 'prism_frame'); RL.take(s, 'pure_water'); RL.give(s, 'aqua_prism');
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '圣水棱镜', '右上角「灵视」开关切换灵视，显出湿石上的隐形钟谱与点阵。');
      return pick1('aqua_prism');
    } },
    { a: 'rope', b: 'iron_hook', run: function (s) {
      RL.take(s, 'rope'); RL.take(s, 'iron_hook'); RL.give(s, 'grapnel');
      s.flags.madeGrapnel = true;
      return pick1('grapnel');
    } },
    { a: 'flint', b: 'tinder', run: function (s) {
      RL.take(s, 'flint'); RL.take(s, 'tinder'); RL.give(s, 'tinderbox');
      s.flags.madeTinderbox = true;
      return pick1('tinderbox');
    } }
  ];

  RL.PZ_REWARDS = {
    au_rule: function (s) {
      s.flags.fontSanctified = true;
      RL.revealLoot(s, 'pz_au_rule', ['filter_cloth']);
      return say('折痕圣纹亮起，圣纹铜台暗舱弹开。');
    },
    au_pend: function (s) {
      s.flags.bellsRung = true;
      RL.revealLoot(s, 'pz_au_pend', ['clapper_core']);
      RL.note(s, 'bell_rung_note', '钟声震彻前庭', '三钟齐鸣，钟声震彻前庭钟廊。');
      return say('三钟齐鸣，铜台暗舱露出一枚钟舌铜芯。');
    },
    au_water: function (s) {
      s.flags.waterLowered = true;
      RL.revealLoot(s, 'pz_au_water', ['iron_hook']);
      RL.note(s, 'water_low_note', '水位退落', '圣水闸退去积水，蓄水池水位下降。');
      return say('圣水闸轰然退水，暗舱露出老铁钩。');
    },
    au_hamil: function (s) {
      s.flags.stationsLit = true;
      RL.revealLoot(s, 'pz_au_hamil', ['oil_flask']);
      return say('铜钉巡礼成环亮起，铜盘升起一只火油壶。');
    },
    au_orbit: function (s) {
      s.flags.starsAligned = true;
      RL.revealLoot(s, 'pz_au_orbit', ['flint']);
      return say('双轨星环归位，星环铜台暗舱露出燧火石。');
    },
    au_slide: function (s) {
      s.flags.cryptDoorOpen = true;
      RL.revealLoot(s, 'pz_au_slide', ['gold_relic']);
      RL.note(s, 'slide_open_note', '圣棺滑开', '圣印棺滑开，金骨圣物显露。');
      return say('圣棺滑开露出金骨圣物，暗舱金光一闪。');
    }
  };

  RL.CLAIM_ITEM_HOOKS = {
    aqua_prism: function (s) {
      s.flags.lensUnlocked = true;
      RL.note(s, 'lens_note', '圣水棱镜', '右上角「灵视」开关切换灵视，显出湿石上的隐形钟谱与点阵。');
    }
  };
  RL.INTRO_LINES = [
    { who: 'narr', text: '秋。湖水漫进沉钟院。' },
    { who: 'narr', text: '钟在数剩下的人。' },
    { who: 'narr', text: '金骨堂沉在水下。' }
  ];

  var PZ6 = ['au_rule', 'au_pend', 'au_water', 'au_hamil', 'au_orbit', 'au_slide'];
  function pzCount(s) { var n = 0; PZ6.forEach(function (k) { if (s.flags['pzDone_' + k]) n++; }); return n; }
  function pzAll(s) { return pzCount(s) === 6; }

  RL.ON_RETURN_ENDING_GAME = function (s) {
    s.flags.afterSeal = true;
    RL.revealLoot(s, 'cr_reliquary', ['bell_scale']);
  };
  RL.ON_RETURN_ENDING_LINES = function (s) {
    return s.flags.bellAwakened
      ? [{ who: 'narr', text: '破水的钟声还在湖面上荡。' }]
      : [{ who: 'narr', text: '沉钟入了水，圣坛前却落下一枚铜鳞。' }, { who: 'narr', text: '铜鳞边缘刻着归相的纹路。' }];
  };

  RL.ENDING_CHECK = function (s, which) {
    var base = pzAll(s) && !!s.flags.relicPlaced;
    if (which === 'normal') return { ok: base };
    return {
      ok: base && !!s.flags.afterSeal && !!s.flags.bellAwakened &&
          s.pages.length >= 5 && !!s.flags.ancientSealActive
    };
  };

  RL.endingRequirements = function (s, which) {
    function row(ic, lbl, num, ok) {
      return { html: ic + '<span class="end-lbl">' + lbl + '</span>' + (num ? '<span class="end-num">' + num + '</span>' : ''), ok: !!ok };
    }
    var bellIc = '<svg viewBox="0 0 40 40" width="28" height="28"><path d="M 13 25 C 13 16 15 11 20 11 C 25 11 27 16 27 25 L 31 29 H 9 Z" fill="#e6b94c" stroke="#1c140a" stroke-width="2.5"/><circle cx="20" cy="32" r="3" fill="#e6b94c" stroke="#1c140a" stroke-width="1.5"/><line x1="20" y1="6" x2="20" y2="11" stroke="#e6b94c" stroke-width="3"/></svg>';
    var relIc = '<svg viewBox="0 0 40 40" width="28" height="28"><polygon points="20,5 34,20 20,35 6,20" fill="#e6b94c" stroke="#1c140a" stroke-width="2.5"/><circle cx="20" cy="20" r="5" fill="#fff3c4"/></svg>';
    var wavIc = '<svg viewBox="0 0 40 40" width="28" height="28"><path d="M 5 16 Q 11 9 17 16 T 29 16 M 11 26 Q 17 19 23 26 T 35 26" fill="none" stroke="#6fd8c8" stroke-width="4" stroke-linecap="round"/></svg>';
    var haloIc = '<svg viewBox="0 0 40 40" width="28" height="28"><circle cx="20" cy="20" r="13" fill="none" stroke="#f0cf7c" stroke-width="3.5"/><circle cx="20" cy="20" r="5" fill="#e6b94c"/></svg>';
    var pageIc = '<svg viewBox="0 0 40 40" width="28" height="28"><rect x="10" y="5" width="20" height="30" rx="2" fill="#efe2c0" stroke="#1c140a" stroke-width="2.5"/><path d="M 15 13 H 25 M 15 20 H 25 M 15 27 H 21" stroke="#7a5a2c" stroke-width="2.5"/></svg>';
    if (which !== 'true') {
      return [
        row(bellIc, '六座机关', pzCount(s) + '/6', pzAll(s)),
        row(relIc, '金骨圣物归坛', '', !!s.flags.relicPlaced),
        row(wavIc, '圣水退闸', '', !!s.flags.waterLowered)
      ];
    }
    return [
      row(haloIc, '先沉钟并回来一次', '', !!s.flags.afterSeal),
      row(bellIc, '圣露唤醒主钟', '', !!s.flags.bellAwakened),
      row(pageIc, '五张残页', s.pages.length + '/5', s.pages.length >= 5),
      row(relIc, '古钟秘印苏醒', '', !!s.flags.ancientSealActive)
    ];
  };

  RL.getObjectiveCustom = function (s) {
    if (!s.flags.pzDone_au_rule) return '解圣纹台取滤布';
    if (!s.flags.lensUnlocked) return '做圣水棱镜';
    if (!s.flags.relicPlaced) return '解圣印棺取金骨归坛';
    if (!s.flags.endingSeen_normal) return '回前庭或骨堂开沉钟';
    if (s.flags.afterSeal && !s.flags.bellScaleSoaked) return '圣坛取铜鳞泡圣水';
    if (!s.flags.bellScaleSoaked) return '沉钟归来取铜鳞';
    if (!s.flags.bellAwakened) return '圣露浇主钟';
    return '回骨堂圣坛启归相';
  };

  function M(room, prereq, done, h1, h2, h3) { return { room: room, prereq: prereq || undefined, done: done, h1: h1, h2: h2, h3: h3 }; }
  function F(flag) { return function (s) { return !!s.flags[flag]; }; }
  function P(n) { return function (s) { return RL.hasPage(s, n); }; }
  RL.MILESTONES = [
    M('narthex', null, F('pzDone_au_rule'), '北墙圣纹铜台的折痕还没解。', '点北墙 D 位铜台解开折痕圣纹，再点台内 ▼ 收滤布。', '解 au_rule 机关（数线段根数 3、5、4、6）后，空手点铜台 ▼ 领细麻滤布。'),
    M('narthex', null, F('looted_pz_au_rule_filter_cloth'), '圣纹台露出的滤布还在台面。', '机关解开后东西不会自动进包，要再点一下 ▼。', '空手点前庭北墙圣纹台 pz_au_rule 收走「细麻滤布」。'),
    M('narthex', null, F('cuCl_cab_bottle_box_d0_empty_bottle'), '装圣水要先找一只空瓶。', '前庭东墙有一只琉璃瓶木盒（带抽屉把手的木盒）。', '到前庭东墙空手点 cab_bottle_box 进特写，长按上抽屉 d0 拉开，点空瓶图标收走，再点 ↓ 退出。'),
    M('narthex', null, F('dl_cistern_open'), '北墙刻度铜锁箱锁着木炭芯。', '看北墙上方水位标尺铜牌的三列铜珠颗数。', '数 ci_gauge 三列铜珠从左到右是 4、7、2；点 ci_cabinet 拨到 472 提交，再点铜锁箱 ▼ 收炭芯。'),
    M('any', F('dl_cistern_open'), F('looted_ci_cabinet_charcoal'), '铜锁箱里的炭芯还没收走。', '密码锁开完只露出物件，需空手再点一次箱子。', '空手点前庭北墙 ci_cabinet 领走露出的木炭芯。'),
    M('any', F('looted_pz_au_rule_filter_cloth'), F('madeFilter'), '滤布和炭芯要在背包里合成滤筒。', '右侧背包点细麻滤布，再点木炭芯（顺序不限）。', '在背包里把 filter_cloth 与 charcoal 点在一起合成炭滤筒 filter_tube。'),
    M('narthex', null, F('waterLowered'), '前庭西墙的圣水闸台能退水拿铁钩。', '解前庭西墙 D 位圣水闸铜台的三池水位机关。', '到 narthex_w 点 pz_au_water 解开 au_water（圣水半抽闸），再点铜台 ▼ 收老铁钩。'),
    M('narthex', null, function (s) { return s.flags.looted_nx_rope_hang_rope || s.flags.madeGrapnel; }, '南墙铁挂钩上盘着一圈麻绳。', '前庭南墙 C 位挂架上挂着粗麻绳，空手去解。', '空手点前庭南墙 nx_rope_hang 露出麻绳 ▼，再点一次收进背包。'),
    M('any', function (s) { return s.flags.waterLowered && s.flags.looted_nx_rope_hang_rope; }, F('madeGrapnel'), '麻绳和铁钩能接成打捞抓钩。', '背包里把粗麻绳与老铁钩互点。', 'comb 合成 rope + iron_hook → grapnel（打捞抓钩）。'),
    M('narthex', F('madeGrapnel'), function (s) { return s.flags.looted_ci_pool_brass_key || s.flags.brassCabOpen; }, '蓄水池底沉着一把黄铜钥匙。', '用抓钩打捞前庭南墙西侧的大蓄水池。', '背包选 grapnel 点前庭南墙 ci_pool 水面，再空手点水池 ▼ 收黄铜钥匙（抓钩自动收走）。'),
    M('crypt', null, F('starsAligned'), '骨堂西墙星环铜台的星位乱了。', '西墙 D 位双轨星环台解开可校准星位。', '在 crypt_w 点 pz_au_orbit 解开 au_orbit（双轨星环），再点铜台 ▼ 收燧火石。'),
    M('crypt', null, F('sl_shelf_open'), '骨堂西墙嵌式铜匣藏着铜框。', '看同面北边的星图挂毯：金线绣着三枚符号。', '按西墙挂毯 sc_tapestry 的星星→眼睛→太阳，点 sc_shelf 符锁拨成星、眼、日提交，再点铜匣 ▼ 收三棱铜框。'),
    M('any', null, F('brassCabOpen'), '前庭西墙挂锁铜柜缺一把钥匙。', '用蓄水池捞出的黄铜钥匙开柜，可进特写开或房间直接开。', '特写里点柜顶挂锁或房间选 brass_key 点 cab_bell；开柜后长按 d0 拿古钟秘印、d1 拿残页 2。'),
    M('any', function (s) { return s.flags.madeFilter && s.flags.lensUnlocked !== true; }, F('lensUnlocked'), '圣水棱镜还差澄水和铜框。', '空瓶在受洗石盆打水，用滤筒滤成澄水，再与三棱铜框合成。', '前庭北墙 nx_font 用 empty_bottle 打水 → murky_water + filter_tube → prism_frame + pure_water 得圣水棱镜。'),
    M('narthex', F('bellsRung'), F('bellRepaired'), '前庭南墙大主钟缺一枚钟舌。', '三钟谱铜台落下的钟舌铜芯正合主钟。', '解前庭东墙 pz_au_pend 收 clapper_core 后，回前庭南墙选它点 bf_main_bell 装入。'),
    M('any', null, F('pzDone_au_pend'), '前庭东墙三钟谱铜台还没校准。', '东墙 D 位三钟谱台解开能拿到钟舌铜芯。', '在 narthex_e 解 pz_au_pend（au_pend 三钟周期）后点 ▼ 收 clapper_core。'),
    M('any', F('starsAligned'), F('madeTinderbox'), '干绒与燧石能合成火绒盒。', '干绒在前庭南墙储木盒，燧石在星环台，火油在巡礼盘。', '前庭南墙 cab_tinder 特写拿干绒 tinder，骨堂南墙解 pz_au_hamil 拿火油 oil_flask，背包 flint + tinder 合 tinderbox。'),
    M('crypt', F('madeTinderbox'), function (s) { return s.flags.candlesLit && RL.hasPage(s, 3); }, '骨堂南墙烛台底座压着残页。', '先用火绒盒点亮南墙烛台，再空手点一次。', '选 tinderbox 点 crypt_s 的 cl_candles，随后空手再点 cl_candles 抽残页 3。'),
    M('crypt', F('madeTinderbox'), F('cryptCandlesLit'), '骨堂东墙还有一组浸水蜡烛。', '火绒盒要点亮两处烛台才会自动收走。', '选 tinderbox 点骨堂东墙 crypt_e 的 cr_candles，两盏都亮后火绒盒自动收。'),
    M('crypt', null, P(4), '骨堂北墙抄经木柜里有残页。', '北墙 C 位木柜上抽屉里夹着一页残页。', '在 crypt_n 空手点 cab_script 进特写，长按 d0 拉开点残页图标收走（p4）。'),
    M('narthex', F('stationsLit'), F('rustGateOpen'), '前庭东墙锈铁栅门铰链锈死了。', '用巡礼铜盘台拿到的火油壶润滑它。', '在 narthex_e 选 oil_flask 点 nx_rust_gate，开门后看里面铜牌上的 935（油壶自动收）。'),
    M('any', F('lensUnlocked'), P(5), '骨堂东墙数锁密码肉眼看不见。', '开启右上角灵视，看数锁左侧湿石墙上的光点阵。', '开灵视看 crypt_e 的 cr_lens_clue 三列光点 6、2、8，点 cr_niche_lock 拨到 628 提交直接得残页 5。'),
    M('any', F('brassCabOpen'), F('sigilSet'), '古钟秘印要嵌进骨堂北墙石座。', '北墙左侧落地石柱顶有圆形凹槽。', '背包选 bell_sigil 点 crypt_n 的 cr_seal_pedestal（A 槽石座）嵌入秘印。'),
    M('any', F('sigilSet'), F('ancientSealActive'), '嵌入石座的秘印还在沉睡。', '开启圣水棱镜的灵视再点石座。', '开灵视（lens on）后空手点 cr_seal_pedestal 唤醒古钟秘印 ancientSealActive，再关灵视。'),
    M('any', F('cryptDoorOpen'), F('relicPlaced'), '金骨圣物要安放到圣坛台面。', '圣印棺滑石机关在骨堂东墙 D 位，金骨归骨堂北墙圣坛。', '在 crypt_e 解 pz_au_slide（au_slide 华容道）并点 ▼ 收 gold_relic，到 crypt_n 选它点 cr_reliquary 安放。'),
    M('any', null, pzAll, '六座图形机关还没全解开。', '两房共六座铜台：圣纹、三钟、圣水、巡礼、星环、圣印棺。', '六台分别是 narthex_n 圣纹、narthex_e 三钟、narthex_w 圣水、crypt_s 巡礼、crypt_w 星环、crypt_e 圣印棺。'),
    M('any', function (s) { return pzAll(s) && s.flags.relicPlaced && !s.flags.endingSeen_normal; }, F('endingSeen_normal'), '先去完成一次普通结局「沉钟」。', '真结局「归相」必须先沉钟并点「回到门前」回来。', '空手点骨堂北墙 cr_reliquary 打开面板，点亮的「沉钟」进普通结局，结算卡点「回到门前」。'),
    M('any', F('afterSeal'), F('bellScaleSoaked'), '圣坛前阶落了一枚沉钟铜鳞。', '先在圣坛点 ▼ 收铜鳞，再带回前庭北墙受洗石盆泡。', 'crypt_n 点 cr_reliquary 收 ▼ bell_scale → 穿门回前庭 narthex_n 选铜鳞点 nx_font 泡成圣露。'),
    M('any', F('bellScaleSoaked'), F('bellAwakened'), '石盆里化出的鸣金圣露要点 ▼ 收。', '收走圣露后，去前庭南墙浇在大主钟上。', '空手点 nx_font 收 ▼ resonant_drop，再选圣露点 narthex_s 的 bf_main_bell 唤醒钟鸣。'),
    M('any', F('bellAwakened'), F('endingSeen_true'), '钟鸣已醒，核对清单开启「归相」。', '回骨堂北墙圣坛看真结局清单，四行全绿就能开。', '回 crypt_n 空手点 cr_reliquary 切到「归相」标签（需 5 残页、秘印苏醒、圣露醒钟、沉钟归来），点亮后进入真结局。')
  ];
})(typeof window !== 'undefined' ? window : globalThis);
