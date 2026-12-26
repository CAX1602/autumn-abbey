/* 秋相逻辑 C：组合、6 机关奖励、里程碑、结局判定、透镜钩子、开场字幕 */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};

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
      return RL.evSay('折痕圣纹亮起，受洗铜盆基座暗格弹开。');
    },
    au_pend: function (s) {
      s.flags.bellsRung = true;
      RL.revealLoot(s, 'pz_au_pend', ['clapper_core']);
      RL.note(s, 'bell_rung_note', '钟声震墙', '三钟齐鸣震落了钟楼北墙的灰泥，露出壁龛。');
      return RL.evSay('三钟齐鸣，灰泥簌簌剥落，钟腹落下一枚铜芯。');
    },
    au_water: function (s) {
      s.flags.waterLowered = true;
      RL.revealLoot(s, 'pz_au_water', ['iron_hook']);
      RL.note(s, 'water_low_note', '水位退落', '圣水闸退去了积水，通往水下墓穴的石阶露出。');
      return RL.evSay('圣水闸轰然退水，通往墓穴的水下石门露出了。');
    },
    au_hamil: function (s) {
      s.flags.stationsLit = true;
      RL.revealLoot(s, 'pz_au_hamil', ['oil_flask']);
      return RL.evSay('铜钉巡礼成环亮起，铜盘升起一只火油壶。');
    },
    au_orbit: function (s) {
      s.flags.starsAligned = true;
      RL.revealLoot(s, 'pz_au_orbit', ['flint']);
      return RL.evSay('双轨星环归位，浑天仪停转，星灯座弹开。');
    },
    au_slide: function (s) {
      s.flags.cryptDoorOpen = true;
      RL.revealLoot(s, 'pz_au_slide', ['gold_relic']);
      RL.note(s, 'slide_open_note', '圣棺滑开', '圣印棺滑开，金骨堂深处的圣坛解了封。');
      return RL.evSay('圣棺滑开露出金骨圣物，金骨堂圣坛解了封。');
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
  RL.ENDING_CHECK = function (s, which) {
    var norm = pzAll(s) && s.flags.relicPlaced === true;
    if (!norm) return { ok: false };
    if (which === 'true') return { ok: s.pages.length >= RL.PAGE_TOTAL && s.flags.ancientSealActive === true };
    return { ok: true };
  };

  function svgIn(inner) {
    return '<svg viewBox="-32 -32 64 64" width="30" height="30" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;margin-right:10px">' + inner + '</svg>';
  }
  function numTxt(t) { return '<span style="font-family:Georgia,serif;font-size:18px;color:#f0cf7c;vertical-align:middle">' + t + '</span>'; }
  RL.endingRequirements = function (s, which) {
    var bell = '<path d="M -11 10 C -11 1 -9 -4 -7 -9 C -5 -15 5 -15 7 -9 C 9 -4 11 1 11 10 L 16 14 H -16 Z" fill="#e6b94c" stroke="#1c140a" stroke-width="3"/><circle cx="0" cy="18" r="4" fill="#e6b94c"/>';
    var rel = '<polygon points="0,-19 18,0 0,19 -18,0" fill="#e6b94c" stroke="#1c140a" stroke-width="3"/>';
    var wav = '<path d="M -22 -6 Q -12 -16 0 -6 T 22 -6 M -22 8 Q -12 -2 0 8 T 22 8" fill="none" stroke="#7fc7bd" stroke-width="5" stroke-linecap="round"/>';
    var rows = [
      { html: svgIn(bell) + numTxt(pzCount(s) + '/6'), ok: pzAll(s) },
      { html: svgIn(rel) + numTxt(s.flags.relicPlaced ? '1/1' : '0/1'), ok: !!s.flags.relicPlaced },
      { html: svgIn(wav) + numTxt(s.flags.waterLowered ? '1/1' : '0/1'), ok: !!s.flags.waterLowered }
    ];
    if (which === 'true') {
      var pg = '<rect x="-15" y="-20" width="30" height="40" rx="3" fill="#efe2c0" stroke="#1c140a" stroke-width="3"/><path d="M -8 -8 H 8 M -8 0 H 8 M -8 8 H 4" stroke="#7a5a2c" stroke-width="3"/>';
      var sl = '<circle cx="0" cy="0" r="18" fill="none" stroke="#e6b94c" stroke-width="4"/><circle cx="0" cy="0" r="8" fill="#e6b94c"/><path d="M 0 -27 V -19 M 0 19 V 27 M -27 0 H -19 M 19 0 H 27" stroke="#e6b94c" stroke-width="4"/>';
      rows = [
        rows[0], rows[1],
        { html: svgIn(pg) + numTxt(s.pages.length + '/5'), ok: s.pages.length >= 5 },
        { html: svgIn(sl) + numTxt(s.flags.ancientSealActive ? '1/1' : '0/1'), ok: !!s.flags.ancientSealActive }
      ];
    }
    return rows;
  };

  function M(room, done, h1, h2, h3) { return { room: room, done: done, h1: h1, h2: h2, h3: h3 }; }
  function F(flag) { return function (s) { return !!s.flags[flag]; }; }
  RL.MILESTONES = [
    M('narthex', function (s) { return s.flags.fontDrawn || s.flags.lensUnlocked; }, '前厅能装圣水。', '石搁板有空瓶，受洗石盆可打水。', '点石搁板两取下空瓶，背包选空瓶再点受洗石盆。'),
    M('narthex', F('pzDone_au_rule'), '前厅铜台刻着折痕圣纹。', '点中央铜台解折痕锁。', '数每个图形的线段根数，拨到 3、5、4、6 后点钥匙。'),
    M('belfry', F('pzDone_au_pend'), '钟楼三钟谱轨盘未校准。', '在钟楼北面点三钟谱铜台。', '调 A、B、C 三钟周期，让 12、30、40、48 拍印章与轨道金点吻合。'),
    M('belfry', F('bellRepaired'), '钟楼主钟缺钟舌。', '三钟谱解开后会落下钟舌铜芯。', '收三钟谱台上的钟舌铜芯，选它点东侧主钟装上。'),
    M('cistern', F('waterLowered'), '蓄池水位太高，淹着去墓穴的石门。', '先解蓄池的圣水闸机关。', '点蓄池北面圣水闸台，半抽转移三池水位使左 0 中满右达标。'),
    M('cistern', F('dl_cistern_open'), '蓄池东侧刻度铜柜锁着。', '看同墙水位标尺的三列铜珠。', '点阵从左到右是 4、7、2，拨好提交。'),
    M('cloister', F('pzDone_au_hamil'), '回廊铜钉巡礼图未连通。', '点回廊北面圣迹连线铜盘。', '从起点出发一笔走完所有铜钉格且不重复。'),
    M('cloister', function (s) { return s.flags.candlesLit && RL.hasPage(s, 3); }, '回廊烛台熄着。', '用燧火石与干绒合成火绒盒点烛。', '火绒盒点东侧烛台后，再空手点一次取残页。'),
    M('script', F('sl_shelf_open'), '抄经室经书架有暗格。', '看东侧暗格旁星图挂毯的符号。', '星图符锁拨成星、眼、日，提交后点暗格取三棱铜框。'),
    M('script', F('starsAligned'), '抄经室星环盘未归位。', '点北面星环盘控制台。', '转动内外双轨环，让亮星回到对应轨道刻度。'),
    M('crypt', F('dl_crypt_open'), '墓穴东侧钟骨数锁藏着残页。', '数字锁答案显在灵视下。', '开右上角灵视看锁旁湿石墙，点阵是 6、2、8。'),
    M('crypt', F('ancientSealActive'), '墓穴秘印石座沉睡着。', '先嵌古钟秘印，再用灵视唤醒。', '把古钟秘印放上北面石座，开灵视再点一次石座。'),

    M('any', F('pzDone_au_rule'), '先在积水前厅解开圣纹锁。', '前厅北面铜台是折痕锁。', '点 pz 台解 au_rule，收台面上露出的细麻滤布。'),
    M('any', F('pzDone_au_hamil'), '去回廊庭院解圣迹连线铜盘。', '前厅西侧拱门通往回廊。', '在回廊北面解 au_hamil，收火油壶。'),
    M('any', function (s) { return s.flags.rustGateOpen || s.flags.sl_gate_open; }, '找一条路进星象抄经室。', '前厅东侧锈铁门涂火油可开，回廊南门符锁也可开。', '用火油壶点前厅东侧锈铁拱门（油壶会自动收走），或回廊南门拨月、波、星。'),
    M('any', F('sl_shelf_open'), '在抄经室开经书架暗格拿铜框。', '暗格符锁线索在星图挂毯上。', '到抄经室东面，s_shelf 拨星、眼、日，点暗格收三棱铜框。'),
    M('any', F('waterLowered'), '去圣水蓄池解开圣水闸。', '从钟楼东面拱门进蓄池。', '解蓄池北面 au_water 圣水闸，让水位退下并收铁钩。'),
    M('any', F('madeGrapnel'), '做一把打捞抓钩。', '麻绳在前厅西侧绳架，铁钩是圣水闸奖励。', '点前厅西侧绳挂架拿麻绳，与铁钩在背包里互点合成抓钩。'),
    M('any', F('cisternSalvaged'), '用抓钩打捞蓄水池底的铜钥。', '蓄池北面左侧就是巨型水池。', '背包选抓钩点蓄水池 ci_pool，再点出现的 ▼ 徽章收黄铜钥匙。'),
    M('any', F('brassCabOpen'), '用黄铜钥匙开钟楼侧柜。', '侧柜在钟楼北面右侧。', '选黄铜钥匙点 bf_cabinet，再点徽章收古钟秘印。'),
    M('any', F('lensUnlocked'), '合成圣水棱镜。', '需三棱铜框与澄圣水；澄圣水由浊水过滤。', '空瓶在受洗石盆打水得浊水；蓄池铜锁柜（4、7、2）拿炭芯，滤布（au_rule 奖励）与炭芯合成滤筒，滤浊水得澄水，再与铜框合成棱镜。'),
    M('any', F('pzDone_au_pend'), '解开钟楼三钟谱。', '三钟谱在钟楼北面铜台。', '解 au_pend 后收钟舌铜芯，并点右侧墙皮剥落的壁龛取残页二。'),
    M('any', F('pzDone_au_orbit'), '解开抄经室星环盘。', '星环盘在抄经室北面铜台。', '解 au_orbit 收燧火石，再点左侧浑天仪取残页四。'),
    M('any', F('madeTinderbox'), '做一只火绒盒。', '燧火石来自星环盘，干绒在钟楼冷炭盆。', '点钟楼东面冷炭盆收干绒团，与燧火石合成火绒盒。'),
    M('any', function (s) { return s.flags.candlesLit && RL.hasPage(s, 3); }, '点燃回廊烛台并取残页。', '回廊烛台在庭院东面。', '用火绒盒点 cl_candles，再空手点一次拿残页三。'),
    M('any', F('cryptDoorOpen'), '解开墓穴圣印棺滑石机关。', '蓄水池水位退后，从蓄池南面拱门进墓穴。', '在墓穴北面解 au_slide 华容道，收台面上的金骨圣物。'),
    M('any', F('ancientSealActive'), '用古钟秘印与灵视唤醒石座。', '秘印石座在墓穴北面右侧。', '背包选古钟秘印点石座嵌入，再开灵视点石座。'),
    M('any', F('cryptCandlesLit'), '墓穴壁龛烛火也该点亮。', '壁龛烛台在墓穴东面。', '在火绒盒被收走前，用火绒盒点墓穴东侧 cr_candles。'),
    M('any', F('dl_crypt_open'), '开墓穴钟骨数锁取残页五。', '数字锁在墓穴东面右侧铜柜。', '开灵视看锁旁 H 位湿石墙点阵 6、2、8，关灵视后开 d_crypt。'),
    M('any', function (s) { return s.pages.length >= 5; }, '还差残页没有集齐。', '五页分别在：前厅湿壁画、钟楼剥落壁龛、回廊点燃烛台、抄经室浑天仪、墓穴数锁。', '逐个核对五个位置把残页补齐。'),
    M('any', F('relicPlaced'), '把金骨圣物安放到终局圣坛。', '金骨圣坛在墓穴西面中央。', '转身到墓穴西面 crypt_w，选金骨圣物点金骨圣坛安放。'),
    M('any', function (s) { return !!(s.flags.endingSeen_normal || s.flags.endingSeen_true); }, '圣坛已就绪，开启结局。', '空手点墓穴西面的金骨圣坛。', '空手点 cr_reliquary，选择「沉钟」或「归相」。')
  ];
})(typeof window !== 'undefined' ? window : globalThis);
