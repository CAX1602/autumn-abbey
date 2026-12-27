/* 秋相特写版交互 A：前庭钟廊 narthex 四面（n/e/s/w）与特写柜统一分支 */
(function (root) {
  'use strict';
  var RL = root.RL = root.RL || {};
  RL.HANDLERS = {};
  function say(t) { return RL.evSay(t); }

  function zoomCabFallback(s, id, item) {
    var z = (RL.ZOOMABLE || {})[id];
    if (z && item && z.itemUnlock && item === z.itemUnlock.item && !s.flags[z.lockFlag]) {
      var r = RL.cuUnlockWithItem(s, id, item);
      var ev = r.events || [];
      if (r.ok) ev.push({ t: 'closeup', id: id });
      return ev;
    }
    return say('空手点柜子拉近，在特写里拉开。');
  }
  RL.zoomCabFallback = zoomCabFallback;

  function plibGo(s, key, item, msg) {
    if (item) return say('机关台不用这个。');
    if (!s.flags['pzDone_' + key]) return RL.evModal(key);
    return say(msg || '铜台已解，暗舱敞着。');
  }
  function cab(s, id, item) { return RL.zoomCabFallback(s, id, item); }
  function fillBottle(s) {
    RL.take(s, 'empty_bottle'); RL.give(s, 'murky_water');
    s.flags.fontDrawn = true;
    return RL.evLines([RL.pickupLine('murky_water')]);
  }

  RL.HANDLERS.narthex_n = function (s, id, item) {
    if (id === 'nx_font') {
      if (item === 'empty_bottle') return fillBottle(s);
      if (item === 'bell_scale') {
        if (s.flags.bellScaleSoaked) return say('铜鳞已化成圣露，点 ▼ 收走。');
        s.flags.bellScaleSoaked = true;
        RL.take(s, 'bell_scale');
        RL.revealLoot(s, 'nx_font', ['resonant_drop']);
        RL.sweepTools(s);
        return say('铜鳞在圣水里发亮，化成一滴鸣金圣露——点 ▼ 收走。');
      }
      if (item) return say('石盆里装不下这个。');
      if (s.flags.bellScaleSoaked) return say('圣水里浮着一层金纹余光。');
      return say(s.flags.fontSanctified ? '圣纹在水下微微发亮。' : '受洗石盆里盛着清圣水。');
    }
    if (id === 'ci_gauge') {
      if (item) return say('标尺铜珠取不下来。');
      return say('标尺三列铜珠，从左到右数数。');
    }
    if (id === 'cab_narthex') return cab(s, id, item);
    if (id === 'pz_au_rule') return plibGo(s, 'au_rule', item, '圣纹铜台暗舱敞着。');
    if (id === 'nx_map_relief') {
      if (item) return say('浮雕上看不出这个。');
      return RL.evModal('doc', 'doc_map');
    }
    if (id === 'ci_cabinet') {
      if (!s.flags.dl_cistern_open) {
        if (item) return say('密码锁要拨对三位数。');
        return RL.evModal('dlock', 'd_cistern');
      }
      return say('刻度铜柜敞着。');
    }
    return null;
  };

  RL.HANDLERS.narthex_e = function (s, id, item) {
    if (id === 'door_to_crypt') {
      if (item) return say('门不用这个开。');
      return RL.evGoto('crypt', 'crypt_w', ['潮气扑面而来。']);
    }
    if (id === 'nx_rust_gate') {
      if (item === 'oil_flask') {
        if (s.flags.rustGateOpen) return say('铰链已经润滑好了。');
        s.flags.rustGateOpen = true;
        RL.sweepTools(s);
        return say('火油渗进铰链，锈铁栅门吱呀开了。');
      }
      if (item) return say('铁栅门沾不上这个。');
      return s.flags.rustGateOpen ? say('门后铜牌刻着 935。') : say('铁铰锈死了，得用油润滑。');
    }
    if (id === 'cab_bottle_box') return cab(s, id, item);
    if (id === 'pz_au_pend') return plibGo(s, 'au_pend', item, '三钟谱铜台暗舱敞着。');
    if (id === 'nx_glass') return say(s.lensOn ? '灵视里窗外水纹像钟线。' : '尖拱窗外湖水漫过断墙。');
    if (id === 'cab_cloak') return cab(s, id, item);
    return null;
  };

  RL.HANDLERS.narthex_s = function (s, id, item) {
    if (id === 'ci_pool') {
      if (item === 'grapnel') {
        if (s.flags.cisternSalvaged) return say('池底只剩淤泥了。');
        s.flags.cisternSalvaged = true;
        RL.revealLoot(s, 'ci_pool', ['brass_key']);
        RL.sweepTools(s);
        return say('抓钩破水而出，带起一把黄铜钥匙——点 ▼ 收。');
      }
      if (item === 'empty_bottle') return fillBottle(s);
      if (item) return say('水池用不上这个。');
      return say(s.flags.waterLowered ? '水位退了些，池水仍深。' : '池水幽深，水下有金属反光。');
    }
    if (id === 'nx_prayer') {
      if (item) return say('画上沾不得这个。');
      return say('画上圣徒双手捧着钟舌。');
    }
    if (id === 'nx_rope_hang') {
      if (item) return say('挂架用不上这个。');
      if (!s.flags.looted_nx_rope_hang_rope) {
        RL.revealLoot(s, 'nx_rope_hang', ['rope']);
        return say('从挂架上解下一圈粗麻绳，点 ▼ 收。');
      }
      return say('铁挂钩已经空了。');
    }
    if (id === 'bf_main_bell') {
      if (item === 'clapper_core') {
        if (s.flags.bellRepaired) return say('钟舌已经装好了。');
        RL.take(s, 'clapper_core');
        s.flags.bellRepaired = true;
        return say('钟舌入架，主钟嗡然复鸣！');
      }
      if (item === 'resonant_drop') {
        if (s.flags.bellAwakened) return say('圣露已浇过，钟鸣正盛。');
        RL.take(s, 'resonant_drop');
        s.flags.bellAwakened = true;
        RL.sweepTools(s);
        return say('鸣金圣露浇上钟舌，沉钟发出破水而出的轰鸣！');
      }
      if (item) return say('大钟用不上这个。');
      if (s.flags.bellAwakened) return say('主钟金波震荡，响彻湖底。');
      return say(s.flags.bellRepaired ? '钟舌已齐，主钟能鸣。' : '大主钟哑着，肚里缺钟舌。');
    }
    if (id === 'bf_clock_face') {
      if (item) return say('塔钟抠不动。');
      return say('塔钟停在十一点二十分。');
    }
    if (id === 'cab_tinder') return cab(s, id, item);
    return null;
  };

  RL.HANDLERS.narthex_w = function (s, id, item) {
    if (id === 'cab_oil_crate' || id === 'cab_bell') return cab(s, id, item);
    if (id === 'ci_pipe_gauge') return say('压力表指针颤得厉害。');
    if (id === 'pz_au_water') return plibGo(s, 'au_water', item, '圣水闸台暗舱敞着。');
    if (id === 'nx_plaque_w') return say('铜牌刻着旧日水线痕。');
    if (id === 'ci_alcove') return say('壁洞边留着白水垢。');
    return null;
  };
})(typeof window !== 'undefined' ? window : globalThis);
