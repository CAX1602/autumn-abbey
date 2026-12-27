/* 秋相特写版交互 B：水下骨堂 crypt 四面（n/e/s/w） */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = RL.HANDLERS || {};
  function say(t) { return RL.evSay(t); }
  function cab(s, id, item) { return RL.zoomCabFallback(s, id, item); }
  function plibGo(s, key, item, msg) {
    if (item) return say('机关台不用这个。');
    if (!s.flags['pzDone_' + key]) return RL.evModal(key);
    return say(msg || '铜台已解，暗舱敞着。');
  }

  RL.HANDLERS.crypt_n = function (s, id, item) {
    if (id === 'cr_seal_pedestal') {
      if (item === 'bell_sigil') {
        if (s.flags.sigilSet) return say('秘印已经嵌稳了。');
        RL.take(s, 'bell_sigil');
        s.flags.sigilSet = true;
        return say('古钟秘印嵌入石座，槽纹咬合。');
      }
      if (item && item !== 'aqua_prism') return say('石座只认古钟秘印。');
      if (s.lensOn || item === 'aqua_prism') {
        if (!s.flags.sigilSet) return say('石座空槽还缺一枚秘印');
        if (s.flags.ancientSealActive) return say('古钟秘印已苏醒，金纹常亮。');
        s.flags.ancientSealActive = true;
        RL.note(s, 'seal_awake', '古钟秘印', '圣水棱镜灵视唤醒了古钟秘印。');
        return say('灵视金光注入，古钟秘印苏醒！');
      }
      return say(s.flags.sigilSet ? '秘印沉睡着，需灵视唤醒。' : '石座中央缺一枚秘印。');
    }
    if (id === 'hs_relic_fresco') {
      if (item) return say('湿壁画碰不得这个。');
      return say(s.lensOn ? '灵视里壁画浮出金骨轮廓。' : '湿壁画褪成灰绿，金骨犹亮。');
    }
    if (id === 'cab_script') return cab(s, id, item);
    if (id === 'cr_reliquary') {
      if (item === 'gold_relic') {
        if (s.flags.relicPlaced) return say('金骨已在圣坛上。');
        RL.take(s, 'gold_relic');
        s.flags.relicPlaced = true;
        RL.sweepTools(s);
        return say('金骨圣物归位，圣坛金光大盛。');
      }
      if (item) return say('圣坛只供金骨圣物。');
      return RL.evModal('confirmEnd', 'normal');
    }
    if (id === 'hs_code_935') {
      return say('铜牌刻着秋相密符 935，抄下来终章有用。');
    }
    if (id === 'hs_sanctuary_candle') return say('金烛火苗笔直向上升。');
    return null;
  };

  RL.HANDLERS.crypt_e = function (s, id, item) {
    if (id === 'cr_candles') {
      if (item === 'tinderbox') {
        if (s.flags.cryptCandlesLit) return say('壁龛烛火正旺。');
        s.flags.cryptCandlesLit = true;
        RL.sweepTools(s);
        return say('半淹壁龛的烛火次第燃起。');
      }
      if (item) return say('烛台点不着这个。');
      return say(s.flags.cryptCandlesLit ? '烛光驱散黑水寒气。' : '壁龛蜡烛浸在黑水里。');
    }
    if (id === 'cr_lens_clue') {
      if (s.lensOn) return say('灵视显出三列光点（数清楚去开锁）。');
      return say('湿石墙一片空白，棱镜灵视或可显影。');
    }
    if (id === 'cr_niche_lock') {
      if (!s.flags.dl_crypt_open) {
        if (item) return say('数锁要拨对三位数。');
        return RL.evModal('dlock', 'd_crypt');
      }
      return say('数锁暗龛敞着，残页已收进笔记。');
    }
    if (id === 'pz_au_slide') return plibGo(s, 'au_slide', item, '圣印棺台暗舱敞着。');
    if (id === 'cr_code_plate') return say('铜牌刻着潮位与钟纹。');
    if (id === 'cab_crypt_old') return cab(s, id, item);
    return null;
  };

  RL.HANDLERS.crypt_s = function (s, id, item) {
    if (id === 'cl_candles') {
      if (item === 'tinderbox') {
        if (s.flags.candlesLit) return say('烛台已经亮着。');
        s.flags.candlesLit = true;
        RL.sweepTools(s);
        return say('回廊烛台次第亮起暖光。');
      }
      if (item) return say('烛台点不着这个。');
      if (s.flags.candlesLit && !RL.hasPage(s, 3)) {
        return RL.pushPageNote(s, say('从烛台底座抽出压着的残页。'), 3);
      }
      return say(s.flags.candlesLit ? '烛火暖光映着釉砖。' : '烛台冰冷，需火绒点燃。');
    }
    if (id === 'hs_cloister_lantern') return say('铜灯罩里结着薄蛛网。');
    if (id === 'cl_boss_studs') return say('铜钉要从起点一笔走完。');
    if (id === 'pz_au_hamil') return plibGo(s, 'au_hamil', item, '巡礼铜盘台暗舱敞着。');
    if (id === 'cl_birdbath') return say('鸟浴盆里浮着冷落叶。');
    if (id === 'cl_rain_trough') {
      if (item === 'empty_bottle') {
        RL.take(s, 'empty_bottle'); RL.give(s, 'murky_water');
        s.flags.fontDrawn = true;
        return RL.evLines([RL.pickupLine('murky_water')]);
      }
      if (item) return say('石槽装不下这个。');
      return say('石槽里接着冷檐雨。');
    }
    return null;
  };

  RL.HANDLERS.crypt_w = function (s, id, item) {
    if (id === 'door_to_narthex') {
      if (item) return say('门不用这个开。');
      return RL.evGoto('narthex', 'narthex_e', ['前庭火把在望。']);
    }
    if (id === 'sc_tapestry') {
      if (item) return say('挂毯金线绣不得这个。');
      return say('挂毯金线绣着星、眼、日三枚符号。');
    }
    if (id === 'sc_shelf') {
      if (!s.flags.sl_shelf_open) {
        if (item) return say('符锁要拨对三枚符号。');
        return RL.evModal('slock', 's_shelf');
      }
      return say('经书架暗格敞着。');
    }
    if (id === 'pz_au_orbit') return plibGo(s, 'au_orbit', item, '星环铜台暗舱敞着。');
    if (id === 'sc_orbit_plaque') return say('铜牌刻着内外双环星位。');
    if (id === 'sc_armillary') return say(s.flags.starsAligned ? '浑天仪星环归位发亮。' : '浑天仪卡死，星环台可校准。');
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
