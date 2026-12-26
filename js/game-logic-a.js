/* 秋相交互逻辑 A：积水前厅、铜钟塔、圣水蓄池 12 视角（追加到 RL.HANDLERS） */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var U = RL.AUH = {
    say: function (t) { return RL.evSay(t); },
    go: function (room, view, msg) { return RL.evGoto(room, view, msg ? [msg] : null); },
    mod: function (id, key) { return RL.evModal(id, key); },
    plib: function (s, key) { return s.flags['pzDone_' + key] ? U.say('机关已解，暗格空着。') : U.mod(key); },
    once: function (hs, item, msg1, msg2) {
      return function (s, id, it) {
        if (it) return null;
        if (s.flags['looted_' + hs + '_' + item]) return U.say(msg2 || '这里已经取空了。');
        RL.revealLoot(s, hs, [item]);
        return U.say(msg1);
      };
    },
    fill: function (s, flag) {
      RL.take(s, 'empty_bottle');
      RL.give(s, 'murky_water');
      s.flags[flag || 'fontDrawn'] = true;
      s.flags.fontDrawn = true;
      return RL.evLines([RL.pickupLine('murky_water')]);
    },
    page: function (s, n, msg) {
      if (RL.hasPage(s, n)) return U.say('残页已收进笔记。');
      return RL.pushPageNote(s, U.say(msg || '残页落入掌心。'), n);
    },
    door: function (room, view, msg) {
      return function (s, id, item) { if (item) return null; return U.go(room, view, msg || '穿过潮湿拱门。'); };
    },
    note: function (id, title, text, line) {
      return function (s, it) { if (it) return null; RL.note(s, id, title, text); return U.say(line || text); };
    },
    wrap: function (map, flav) {
      return function (s, id, item) {
        var h = map[id];
        if (h) { var ev = h(s, id, item); if (ev) return ev; }
        if (item) return U.say('用不上。');
        var f = flav && flav[id];
        return f ? U.say(typeof f === 'function' ? f(s) : f) : null;
      };
    }
  };

  // ---- 1. 积水前厅 narthex ----
  RL.HANDLERS.narthex_n = U.wrap({
    nx_ledge: U.once('nx_ledge', 'empty_bottle', '石搁板暗槽里露出一只空琉璃瓶。', '石搁板已经空了。'),
    nx_font: function (s, id, it) {
      if (it === 'empty_bottle') return U.fill(s, 'fontDrawn');
      if (it) return null;
      return U.say(s.flags.fontSanctified ? '圣纹在水下发光。' : '受洗石盆里盛着浑圣水。');
    },
    pz_au_rule: function (s, id, it) { return it ? null : U.plib(s, 'au_rule'); },
    nx_map_relief: function (s, id, it) { return it ? null : U.mod('doc', 'doc_map'); },
    nx_gate_bf: U.door('belfry', 'belfry_s', '推开湿木门，进铜钟塔。')
  }, {});

  RL.HANDLERS.narthex_e = U.wrap({
    nx_rust_gate: function (s, id, it) {
      if (it === 'oil_flask') {
        if (s.flags.rustGateOpen) return U.say('锈门已经开了。');
        s.flags.rustGateOpen = true;
        return U.say('火油渗进铰链，锈铁拱门转了开。');
      }
      if (it) return null;
      if (!s.flags.rustGateOpen) return U.say('铁铰锈死，需火油润滑。');
      return U.go('script', 'script_w', '走下油润后的石阶。');
    },
    nx_wall_lamp: function (s, id, it) {
      if (it === 'tinderbox') { s.flags.lampLit = true; return U.say('铜壁灯亮起暖光。'); }
      if (it) return null;
      return U.say(s.flags.lampLit ? '壁灯静静燃着。' : '壁灯油尽，灯罩发黑。');
    },
    nx_bench: U.note('front_insc', '前厅刻字', '前厅椅背刻着：水退之后，方见骨堂。', '椅背刻着：水退之后，方见骨堂。'),
    nx_ossuary_box: U.note('cistern_hint_a', '骨匣小点', '骨匣内侧点着四、七、二个小点。', '匣底点着三排小点：四、七、二。')
  }, {
    nx_glass: function (s) { return s.lensOn ? '灵视里窗棂影子像钟谱线。' : '尖拱窗外，湖水漫过断墙。'; }
  });

  RL.HANDLERS.narthex_s = U.wrap({
    nx_fresco: function (s, id, it) { if (it) return null; return U.page(s, 1, '揭下湿壁画夹缝里的残页。'); },
    nx_monk: function (s, id, it) {
      if (it) return null;
      var k = (s.flags.monkTalk || 0) % 2;
      s.flags.monkTalk = (s.flags.monkTalk || 0) + 1;
      return U.say([{ who: 'monk', text: k === 0 ? '钟在数人。' : '水还会涨。' }]);
    },
    nx_gate_ci: U.door('cistern', 'cistern_w', '沿水渠石廊走到蓄池。')
  }, {
    nx_chest: '铁箱锈死了，里面只有黑水。',
    nx_basin_dec: '铜香炉垂在黑链上，早熄了。'
  });

  RL.HANDLERS.narthex_w = U.wrap({
    nx_gate_cl: U.door('cloister', 'cloister_e', '穿过西侧拱门，进回廊庭院。'),
    nx_rope_hang: U.once('nx_rope_hang', 'rope', '从挂架上解下一圈粗麻绳。', '挂架上只剩铁钉。'),
    nx_candle_niche: function (s, id, it) {
      if (it === 'tinderbox') { s.flags.nxVotiveLit = true; return U.say('壁龛小烛亮了。'); }
      if (it) return null;
      return U.say(s.flags.nxVotiveLit ? '小烛火苗轻晃。' : '壁龛蜡烛被潮气浸透了。');
    },
    nx_plaque_w: U.note('water_line_note', '铜牌水线', '铜牌刻着：水退三刻，骨堂路现。', '铜牌刻着：水退三刻，骨堂路现。')
  }, { nx_prayer: '画上圣徒双手捧着钟舌。' });

  // ---- 2. 铜钟塔 belfry ----
  RL.HANDLERS.belfry_n = U.wrap({
    pz_au_pend: function (s, id, it) { return it ? null : U.plib(s, 'au_pend'); },
    bf_niche: function (s, id, it) {
      if (it) return null;
      if (!s.flags.bellsRung) return U.say('灰泥封死壁龛，得用钟声震落。');
      return U.page(s, 2, '剥落墙皮后取出残页。');
    },
    bf_cabinet: function (s, id, it) {
      if (it === 'brass_key') {
        if (s.flags.brassCabOpen) return U.say('侧柜锁已开了。');
        s.flags.brassCabOpen = true;
        RL.revealLoot(s, 'bf_cabinet', ['bell_sigil']);
        return U.say('铜钥转动，侧柜门弹开。');
      }
      if (it) return null;
      return U.say(s.flags.brassCabOpen ? '侧柜敞着。' : '侧柜挂着黄铜锁。');
    }
  }, {
    bf_bell_left: function (s) { return s.flags.bellsRung ? '左钟还在微微震颤。' : '左钟刻着字母 A，唇口泛绿。'; },
    bf_great_bell: function (s) { return s.flags.bellRepaired ? '大钟钟舌已齐，余音沉沉。' : '横梁大钟沉默地悬着。'; }
  });

  RL.HANDLERS.belfry_e = U.wrap({
    bf_main_bell: function (s, id, it) {
      if (it === 'clapper_core') {
        if (s.flags.bellRepaired) return U.say('钟舌已经装好了。');
        RL.take(s, 'clapper_core');
        s.flags.bellRepaired = true;
        return U.say('钟舌入架，主钟嗡然复鸣！');
      }
      if (it) return null;
      return U.say(s.flags.bellRepaired ? '主钟轰鸣，余音不绝。' : '主钟肚里空荡，缺一枚钟舌。');
    },
    bf_brazier: U.once('bf_brazier', 'tinder', '冷炭盆边摸出一团干爽绒团。', '炭盆已经冷透了。'),
    bf_gate_ci: U.door('cistern', 'cistern_n', '穿过拱门，听见水闸轰鸣。')
  }, {
    bf_gear_wall: '黄铜齿轮还咬着钟的节拍。',
    bf_rope_coil: '成捆旧钟绳绕过滑轮垂下。'
  });

  RL.HANDLERS.belfry_s = U.wrap({
    bf_gate_nx: U.door('narthex', 'narthex_n', '回到积水前厅。'),
    bf_chime_rope: function (s, id, it) {
      if (it) return null;
      return U.say(s.flags.bellsRung ? '拉绳轻晃，三钟余韵未散。' : '拉绳发涩，钟谱轨盘未校准。');
    }
  }, {
    bf_bell_c: '中钟唇口刻着 B，铜绿斑驳。',
    bf_bell_small: '小钟架脚泡在冷水里。'
  });

  RL.HANDLERS.belfry_w = U.wrap({
    bf_clock_face: U.note('clock_note', '停摆塔钟', '塔钟指针停在十一点二十分。', '塔钟停在十一点二十分。')
  }, {
    bf_window_w: '高窗外雨丝斜落进湖。',
    bf_ladder: '木梯通向高塔梁架。',
    bf_mason_marks: '石匠在墙上刻着周期分度线。'
  });

  // ---- 3. 圣水蓄池 cistern ----
  RL.HANDLERS.cistern_n = U.wrap({
    ci_gate_bf: U.door('belfry', 'belfry_e', '走回铜钟塔。'),
    ci_pool: function (s, id, it) {
      if (it === 'grapnel') {
        if (s.flags.cisternSalvaged) return U.say('池底只剩淤泥了。');
        s.flags.cisternSalvaged = true;
        RL.revealLoot(s, 'ci_pool', ['brass_key']);
        return U.say('抓钩破水而出，带起一把黄铜钥匙。');
      }
      if (it === 'empty_bottle') return U.fill(s, 'cisternBottleFilled');
      if (it) return null;
      return U.say(s.flags.waterLowered ? '水位退后，露出池底铜梯。' : '水深不见底，隐约有金属反光。');
    },
    pz_au_water: function (s, id, it) { return it ? null : U.plib(s, 'au_water'); }
  }, {
    ci_pipe_gauge: '虹吸管接着标尺，水珠沿管壁爬。',
    ci_window: '高窗玻璃映着水池冷光。',
    ci_valve_rack: function (s) { return s.flags.waterLowered ? '阀轮归位，水管低鸣。' : '阀轮被圣水闸总控卡着。'; }
  });

  RL.HANDLERS.cistern_e = U.wrap({
    ci_gauge: U.note('d_cistern_clue', '标尺三列', '水位标尺三列铜珠数是 4、7、2。', '三列铜珠从左到右是四、七、二颗。'),
    ci_cabinet: function (s, id, it) {
      if (it) return null;
      return s.flags.dl_cistern_open ? U.say('刻度铜柜敞着。') : U.mod('dlock', 'd_cistern');
    }
  }, {
    ci_crate: '木箱里泡着腐烂的绳头。',
    ci_pipe_window: '圆窗外湖水被闸口吞吐。',
    ci_siphon: '虹吸管里回响着远钟。'
  });

  RL.HANDLERS.cistern_s = U.wrap({
    ci_gate_cr: function (s, id, it) {
      if (it) return null;
      if (!s.flags.waterLowered) return U.say('水太深。');
      return U.go('crypt', 'crypt_n', '踏下露出水面的石阶。');
    }
  }, {
    ci_chain_wheel: '铁链垂进泄水闸井。',
    ci_sluice_gate: function (s) { return s.flags.waterLowered ? '泄水槽已经见底。' : '闸槽里水声轰鸣。'; },
    ci_lantern: '防潮铜灯亮着豆大火苗。'
  });

  RL.HANDLERS.cistern_w = U.wrap({
    ci_water_mark: U.note('old_water_line', '旧水线碑', '铜碑刻着历年最高水线。', '铜碑刻着旧日最高水线。'),
    ci_gate_nx: U.door('narthex', 'narthex_s', '沿石渠廊回到前厅。')
  }, {
    ci_alcove: '壁龛边留着白色水垢线。',
    ci_bucket: '木桶底裂了缝，存不住水。',
    ci_pipe_h: '横管法兰盘锈成铜绿色。'
  });
})(typeof window !== 'undefined' ? window : globalThis);
