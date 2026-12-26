/* 秋相交互逻辑 B：回廊庭院、星象抄经室、水下墓穴 12 视角（追加到 RL.HANDLERS） */
(function (root) {
  'use strict';
  var RL = root.RL;
  RL.HANDLERS = RL.HANDLERS || {};
  var U = RL.AUH;

  // ---- 4. 回廊庭院 cloister ----
  RL.HANDLERS.cloister_n = U.wrap({
    pz_au_hamil: function (s, id, it) { return it ? null : U.plib(s, 'au_hamil'); },
    cl_boss_studs: U.note('hamil_hint', '铜钉巡礼', '地面铜钉要从起点一笔走完不重复。', '铜钉要从起点一笔连成巡礼线。')
  }, {
    cl_arcade: '尖拱外湖雾压着庭院。',
    cl_well_rim: function (s) { return s.flags.stationsLit ? '井沿铜钉亮起微光。' : '石井里黑不见底。'; },
    cl_lantern_post: '灯罩里结着厚蛛网。'
  });

  RL.HANDLERS.cloister_e = U.wrap({
    cl_candles: function (s, id, it) {
      if (it === 'tinderbox') {
        if (s.flags.candlesLit) return U.say('烛台已经亮着。');
        s.flags.candlesLit = true;
        return U.say('回廊烛台次第亮起。');
      }
      if (it) return null;
      if (s.flags.candlesLit) return U.page(s, 3, '烛台底座压着一页残页。');
      return U.say('烛台冰冷，需火绒点燃。');
    },
    cl_gate_nx: U.door('narthex', 'narthex_w', '回到积水前厅。')
  }, {
    cl_dead_tree: '圣树死在水漫那一年。',
    cl_hanging_chain: '吊链尽头空着挂钩。',
    cl_fountain_bowl: function (s) { return s.flags.waterLowered ? '涌泉盆底露出淤泥。' : '盆里积着冷雨水。'; }
  });

  RL.HANDLERS.cloister_s = U.wrap({
    cl_gate_sc: function (s, id, it) {
      if (it) return null;
      if (!s.flags.sl_gate_open) return U.mod('slock', 's_gate');
      return U.go('script', 'script_s', '穿过符印拱门，进抄经室。');
    },
    cl_gate_clue: U.note('s_gate_clue', '门楣三符', '门楣三符从左到右：月亮、波纹、星星。', '门楣刻着月亮、波纹、星星。')
  }, {
    cl_arcade_s: '柱身被水汽浸得发绿。',
    cl_bench_s: '苔痕爬上石椅面。',
    cl_birdbath: '鸟浴盆里浮着落叶。'
  });

  RL.HANDLERS.cloister_w = U.wrap({
    cl_rain_trough: function (s, id, it) {
      if (it === 'empty_bottle') return U.fill(s, 'troughFilled');
      if (it) return null;
      return U.say('石槽里接着檐雨。');
    }
  }, {
    cl_arch_w: '从柱间能看见前厅尖顶。',
    cl_statue_bell: '石像掌心托着一口小钟。',
    cl_pillar_w: '柱础刻着三道竖痕。'
  });

  // ---- 5. 星象抄经室 script ----
  RL.HANDLERS.script_n = U.wrap({
    sc_armillary: function (s, id, it) {
      if (it) return null;
      if (!s.flags.starsAligned) return U.say('浑天仪卡死了，星环盘可校准它。');
      return U.page(s, 4, '校准的浑天仪托着一页残页。');
    },
    pz_au_orbit: function (s, id, it) { return it ? null : U.plib(s, 'au_orbit'); },
    sc_astrolabe: U.note('orbit_hint', '星环盘提示', '铜星盘刻着内外双环星位图。', '铜星盘刻着内外双环的刻度。')
  }, {
    sc_books: '抄本里画满金色星轨。',
    sc_window: '窗外月亮落进湖里。'
  });

  RL.HANDLERS.script_e = U.wrap({
    sc_tapestry: U.note('s_shelf_clue', '挂毯三纹', '星图挂毯上三枚符号依次是星、眼、日。', '金线绣着：星星、眼睛、太阳。'),
    sc_shelf: function (s, id, it) {
      if (it) return null;
      return s.flags.sl_shelf_open ? U.say('经书架暗格敞着。') : U.mod('slock', 's_shelf');
    },
    sc_orbit_plaque: U.note('orbit_hint2', '天球刻铭', '内环顺转，外环逆转，星位相合。', '铜牌刻着内外双环星位图。')
  }, {
    sc_desk: '摊开的星图被蜡泪封住。',
    sc_window_e: '彩窗映出黄铜书架。'
  });

  RL.HANDLERS.script_s = U.wrap({
    sc_gate_cl: U.door('cloister', 'cloister_s', '走回回廊庭院。'),
    sc_candle_stand: function (s, id, it) {
      if (it === 'tinderbox') { s.flags.scriptCandlesLit = true; return U.say('长烛台亮起细金火苗。'); }
      if (it) return null;
      return U.say(s.flags.scriptCandlesLit ? '铜烛台火苗安稳。' : '高铜烛台没有人点过。');
    }
  }, {
    sc_star_chart: '三颗星连成一口钟的形状。',
    sc_desk_s: '墨水干成了黑壳。'
  });

  RL.HANDLERS.script_w = U.wrap({
    sc_lectern: function (s, id, it) { return it ? null : U.mod('doc', 'doc_chant'); },
    sc_gate_nx: function (s, id, it) {
      if (it) return null;
      if (!s.flags.rustGateOpen) return U.say('门外铁栅锈死。');
      return U.go('narthex', 'narthex_e', '穿过油润铁栅回前厅。');
    }
  }, {
    sc_gold_picture: '画上嵌着一枚金色方块。',
    sc_quill_pot: '墨水瓶口封着蜡。'
  });

  // ---- 6. 水下墓穴与金骨堂 crypt ----
  RL.HANDLERS.crypt_n = U.wrap({
    cr_gate_ci: U.door('cistern', 'cistern_s', '沿石阶回圣水蓄池。'),
    pz_au_slide: function (s, id, it) { return it ? null : U.plib(s, 'au_slide'); },
    cr_seal_pedestal: function (s, id, it) {
      if (it === 'bell_sigil') {
        if (s.flags.sigilSet) return U.say('秘印已经嵌稳。');
        RL.take(s, 'bell_sigil');
        s.flags.sigilSet = true;
        return U.say('古钟秘印嵌入石座，槽纹咬合。');
      }
      if (it && it !== 'aqua_prism') return null;
      if (it === 'aqua_prism' || s.lensOn) {
        if (!s.flags.sigilSet) return U.say('灵视照见石座空槽，还缺一枚秘印。');
        if (s.flags.ancientSealActive) return U.say('古钟秘印已经苏醒。');
        s.flags.ancientSealActive = true;
        RL.note(s, 'seal_awake', '古钟秘印', '圣水棱镜灵视唤醒了墓穴古钟秘印。');
        return U.say('灵视金光注入，古钟秘印苏醒！');
      }
      return U.say(s.flags.sigilSet ? '秘印沉睡，需灵视唤醒。' : '石座中央缺一枚秘印。');
    }
  }, {
    cr_bone_niche: '壁龛里金骨泛着微光。',
    cr_coffin_slide: function (s) { return s.flags.cryptDoorOpen ? '圣棺盖滑开，棺内透出金光。' : '石棺沉重，封着圣印。'; }
  });

  RL.HANDLERS.crypt_e = U.wrap({
    cr_code_plate: U.note('code_935', '秋相密符', '墓穴铜牌刻着秋相密符：935。', '铜牌上刻着大号密符：935。'),
    cr_candles: function (s, id, it) {
      if (it === 'tinderbox') {
        if (s.flags.cryptCandlesLit) return U.say('壁龛烛火正旺。');
        s.flags.cryptCandlesLit = true;
        return U.say('半淹壁龛的烛火重新燃起。');
      }
      if (it) return null;
      return U.say(s.flags.cryptCandlesLit ? '烛光驱散了黑水寒气。' : '壁龛蜡烛浸在黑水里。');
    },
    cr_niche_lock: function (s, id, it) {
      if (it) return null;
      return s.flags.dl_crypt_open ? U.say('钟骨暗柜敞着。') : U.mod('dlock', 'd_crypt');
    },
    cr_lens_clue: function (s, id, it) {
      if (it && it !== 'aqua_prism') return null;
      if (s.lensOn || it === 'aqua_prism') {
        RL.note(s, 'clue_628', '隐形钟谱', '湿石显影三列点阵：6、2、8。');
        return U.say('灵视显出点阵：六、二、八。');
      }
      return U.say('湿石墙一片空白，棱镜灵视或可显影。');
    }
  }, { cr_skull_shelf: '金骨与颅骨排成钟形。' });

  RL.HANDLERS.crypt_s = U.wrap({}, {
    cr_mural_wave: '湿壁画里，巨钟沉在湖底。',
    cr_sarcophagus_a: '棺盖上刻着合拢的钟纹。',
    cr_grate_crypt: function (s) { return s.flags.waterLowered ? '积水已从铁栅退走。' : '黑水从铁栅往上冒。'; },
    cr_sarcophagus_b: '水面轻拍石棺侧壁。'
  });

  RL.HANDLERS.crypt_w = U.wrap({
    cr_reliquary: function (s, id, it) {
      if (it === 'gold_relic') {
        if (s.flags.relicPlaced) return U.say('金骨已在圣坛上。');
        RL.take(s, 'gold_relic');
        s.flags.relicPlaced = true;
        return U.say('金骨圣物归位，圣坛金光大盛。');
      }
      if (it) return null;
      if (!s.flags.cryptDoorOpen) return U.say('圣棺未开，圣坛封死。');
      if (!s.flags.relicPlaced) return U.say('圣坛尚缺金骨圣物。');
      return U.mod('confirmEnd', 'normal');
    },
    cr_gold_frieze: U.note('frieze_note', '金骨浮雕', '浮雕刻着四季方块，秋相为金。', '浮雕正中是一枚金方块。')
  }, {
    cr_iron_bars: '铁栏外是漆黑的湖水。',
    cr_altar_candles: function (s) { return s.flags.relicPlaced ? '圣坛烛火笔直向上。' : '烛火朝空圣坛倾斜。'; }
  });
})(typeof window !== 'undefined' ? window : globalThis);
