/**
 * 完整英雄联盟符文重铸树 (S8–S16) + 老赛季经典符文页镶嵌与天赋 (S1–S7) + 召唤师技能
 * 全套图标采用 Riot Data Dragon 官方高清资源
 */

const SPELL_CDN = 'https://ddragon.leagueoflegends.com/cdn/16.11.1/img/spell/';
const RUNE_CDN = 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/';

export const SUMMONER_SPELLS = [
  { id: 'Flash', name: '闪现', icon: `${SPELL_CDN}SummonerFlash.png` },
  { id: 'Teleport', name: '传送', icon: `${SPELL_CDN}SummonerTeleport.png` },
  { id: 'Ignite', name: '引燃', icon: `${SPELL_CDN}SummonerDot.png` },
  { id: 'Smite', name: '惩戒', icon: `${SPELL_CDN}SummonerSmite.png` },
  { id: 'Heal', name: '治疗', icon: `${SPELL_CDN}SummonerHeal.png` },
  { id: 'Barrier', name: '屏障', icon: `${SPELL_CDN}SummonerBarrier.png` },
  { id: 'Cleanse', name: '净化', icon: `${SPELL_CDN}SummonerBoost.png` },
  { id: 'Exhaust', name: '虚弱', icon: `${SPELL_CDN}SummonerExhaust.png` },
  { id: 'Ghost', name: '疾跑', icon: `${SPELL_CDN}SummonerHaste.png` },
];

export const RUNE_TREES = {
  Precision: {
    id: 'Precision',
    name: '精密',
    color: '#c8aa6e',
    icon: `${RUNE_CDN}7201_Precision.png`,
    keystones: [
      { id: 'PressTheAttack', name: '强攻', desc: '连续三次普攻造成额外伤害并使其易损', icon: `${RUNE_CDN}Precision/PressTheAttack/PressTheAttack.png` },
      { id: 'LethalTempo', name: '致命节奏', desc: '普攻叠加攻速，叠满获得额外攻击收益', icon: `${RUNE_CDN}Precision/LethalTempo/LethalTempoTemp.png` },
      { id: 'FleetFootwork', name: '迅捷步法', desc: '移动与攻击充能，提供治疗与爆发移速', icon: `${RUNE_CDN}Precision/FleetFootwork/FleetFootwork.png` },
      { id: 'Conqueror', name: '征服者', desc: '持续作战叠加适应之力，叠满获得全能吸血', icon: `${RUNE_CDN}Precision/Conqueror/Conqueror.png` },
    ],
    rows: [
      [
        { id: 'AbsorbLife', name: '吸收生命', icon: `${RUNE_CDN}Precision/Overheal.png` },
        { id: 'Triumph', name: '凯旋', icon: `${RUNE_CDN}Precision/Triumph.png` },
        { id: 'PresenceOfMind', name: '气定神闲', icon: `${RUNE_CDN}Precision/PresenceOfMind/PresenceOfMind.png` },
      ],
      [
        { id: 'Alacrity', name: '传说：欢欣', icon: `${RUNE_CDN}Precision/LegendAlacrity/LegendAlacrity.png` },
        { id: 'Haste', name: '传说：急速', icon: `${RUNE_CDN}Precision/LegendTenacity/LegendTenacity.png` },
        { id: 'Bloodline', name: '传说：血统', icon: `${RUNE_CDN}Precision/LegendBloodline/LegendBloodline.png` },
      ],
      [
        { id: 'CoupDeGrace', name: '致命一击', icon: `${RUNE_CDN}Precision/CoupDeGrace/CoupDeGrace.png` },
        { id: 'CutDown', name: '砍倒', icon: `${RUNE_CDN}Precision/CutDown/CutDown.png` },
        { id: 'LastStand', name: '坚毅不倒', icon: `${RUNE_CDN}Sorcery/LastStand/LastStand.png` },
      ],
    ],
  },
  Domination: {
    id: 'Domination',
    name: '主宰',
    color: '#d44242',
    icon: `${RUNE_CDN}7200_Domination.png`,
    keystones: [
      { id: 'Electrocute', name: '电刑', desc: '3 秒内三次独立命中触发高额自适应爆发', icon: `${RUNE_CDN}Domination/Electrocute/Electrocute.png` },
      { id: 'DarkHarvest', name: '黑暗收割', desc: '收割残血英雄灵魂永久提升斩杀伤害', icon: `${RUNE_CDN}Domination/DarkHarvest/DarkHarvest.png` },
      { id: 'HailOfBlades', name: '丛刃', desc: '前三下普攻获得极高攻速加成', icon: `${RUNE_CDN}Domination/HailOfBlades/HailOfBlades.png` },
    ],
    rows: [
      [
        { id: 'CheapShot', name: '恶意中伤', icon: `${RUNE_CDN}Domination/CheapShot/CheapShot.png` },
        { id: 'TasteOfBlood', name: '血之滋味', icon: `${RUNE_CDN}Domination/TasteOfBlood/GreenTerror_TasteOfBlood.png` },
        { id: 'SuddenImpact', name: '猛然冲击', icon: `${RUNE_CDN}Domination/SuddenImpact/SuddenImpact.png` },
      ],
      [
        { id: 'ZombieWard', name: '僵尸守卫', icon: `${RUNE_CDN}Domination/ZombieWard/ZombieWard.png` },
        { id: 'GhostPoro', name: '幽灵魄罗', icon: `${RUNE_CDN}Domination/GhostPoro/GhostPoro.png` },
        { id: 'EyeballCollection', name: '眼球收集器', icon: `${RUNE_CDN}Domination/EyeballCollection/EyeballCollection.png` },
      ],
      [
        { id: 'TreasureHunter', name: '寻宝猎人', icon: `${RUNE_CDN}Domination/TreasureHunter/TreasureHunter.png` },
        { id: 'RelentlessHunter', name: '无情猎手', icon: `${RUNE_CDN}Domination/RelentlessHunter/RelentlessHunter.png` },
        { id: 'UltimateHunter', name: '终极猎人', icon: `${RUNE_CDN}Domination/UltimateHunter/UltimateHunter.png` },
      ],
    ],
  },
  Sorcery: {
    id: 'Sorcery',
    name: '巫术',
    color: '#7c8cff',
    icon: `${RUNE_CDN}7202_Sorcery.png`,
    keystones: [
      { id: 'SummonAery', name: '召唤：艾黎', desc: '攻击附带伤害，保护队友附带护盾', icon: `${RUNE_CDN}Sorcery/SummonAery/SummonAery.png` },
      { id: 'ArcaneComet', name: '奥术彗星', desc: '技能命中召唤彗星轰击目标区域', icon: `${RUNE_CDN}Sorcery/ArcaneComet/ArcaneComet.png` },
      { id: 'PhaseRush', name: '相位猛冲', desc: '三次命中爆发巨额移速与减速抗性', icon: `${RUNE_CDN}Sorcery/PhaseRush/PhaseRush.png` },
    ],
    rows: [
      [
        { id: 'NullifyingOrb', name: '无效化之法球', icon: `${RUNE_CDN}Sorcery/NullifyingOrb/Pokeshield.png` },
        { id: 'ManaflowBand', name: '法力流系带', icon: `${RUNE_CDN}Sorcery/ManaflowBand/ManaflowBand.png` },
        { id: 'NimbusCloak', name: '灵光披风', icon: `${RUNE_CDN}Sorcery/NimbusCloak/6361.png` },
      ],
      [
        { id: 'Transcendence', name: '超然', icon: `${RUNE_CDN}Sorcery/Transcendence/Transcendence.png` },
        { id: 'Celerity', name: '迅捷', icon: `${RUNE_CDN}Sorcery/Celerity/CelerityTemp.png` },
        { id: 'AbsoluteFocus', name: '绝对专注', icon: `${RUNE_CDN}Sorcery/AbsoluteFocus/AbsoluteFocus.png` },
      ],
      [
        { id: 'Scorch', name: '焦灼', icon: `${RUNE_CDN}Sorcery/Scorch/Scorch.png` },
        { id: 'Waterwalking', name: '水上行走', icon: `${RUNE_CDN}Sorcery/Waterwalking/Waterwalking.png` },
        { id: 'GatheringStorm', name: '风暴聚集', icon: `${RUNE_CDN}Sorcery/GatheringStorm/GatheringStorm.png` },
      ],
    ],
  },
  Resolve: {
    id: 'Resolve',
    name: '坚决',
    color: '#63c76b',
    icon: `${RUNE_CDN}7204_Resolve.png`,
    keystones: [
      { id: 'Grasp', name: '不灭之握', desc: '战斗满 4 秒强化普攻回血并永久涨血量', icon: `${RUNE_CDN}Resolve/GraspOfTheUndying/GraspOfTheUndying.png` },
      { id: 'Aftershock', name: '余震', desc: '定身敌人瞬间获得巨额双抗并震荡反伤', icon: `${RUNE_CDN}Resolve/VeteranAftershock/VeteranAftershock.png` },
      { id: 'Guardian', name: '守护者', desc: '保护附近队友抵挡致命爆发伤害', icon: `${RUNE_CDN}Resolve/Guardian/Guardian.png` },
    ],
    rows: [
      [
        { id: 'Demolish', name: '爆破', icon: `${RUNE_CDN}Resolve/Demolish/Demolish.png` },
        { id: 'FontOfLife', name: '生命源泉', icon: `${RUNE_CDN}Resolve/FontOfLife/FontOfLife.png` },
        { id: 'ShieldBash', name: '护盾猛击', icon: `${RUNE_CDN}Resolve/MirrorShell/MirrorShell.png` },
      ],
      [
        { id: 'Conditioning', name: '调节', icon: `${RUNE_CDN}Resolve/Conditioning/Conditioning.png` },
        { id: 'SecondWind', name: '复苏之风', icon: `${RUNE_CDN}Resolve/SecondWind/SecondWind.png` },
        { id: 'BonePlating', name: '骸骨镀层', icon: `${RUNE_CDN}Resolve/BonePlating/BonePlating.png` },
      ],
      [
        { id: 'Overgrowth', name: '过度生长', icon: `${RUNE_CDN}Resolve/Overgrowth/Overgrowth.png` },
        { id: 'Revitalize', name: '复苏', icon: `${RUNE_CDN}Resolve/Revitalize/Revitalize.png` },
        { id: 'Unflinching', name: '坚定', icon: `${RUNE_CDN}Resolve/Unflinching/Unflinching.png` },
      ],
    ],
  },
  Inspiration: {
    id: 'Inspiration',
    name: '启迪',
    color: '#49d3e8',
    icon: `${RUNE_CDN}7203_Whimsy.png`,
    keystones: [
      { id: 'GlacialAugment', name: '冰川增幅', desc: '定身敌人释放冰冻射线群体减速减伤', icon: `${RUNE_CDN}Inspiration/GlacialAugment/GlacialAugment.png` },
      { id: 'Spellbook', name: '启封的秘籍', desc: '局内灵活切换召唤师技能创造奇迹', icon: `${RUNE_CDN}Inspiration/UnsealedSpellbook/UnsealedSpellbook.png` },
      { id: 'FirstStrike', name: '先攻', desc: '先手命中赚取额外金币与真实增伤', icon: `${RUNE_CDN}Inspiration/FirstStrike/FirstStrike.png` },
    ],
    rows: [
      [
        { id: 'Hexflash', name: '海克斯闪现', icon: `${RUNE_CDN}Inspiration/HextechFlashtraption/HextechFlashtraption.png` },
        { id: 'MagicalFootwear', name: '神奇之鞋', icon: `${RUNE_CDN}Inspiration/MagicalFootwear/MagicalFootwear.png` },
        { id: 'CashBack', name: '返现', icon: `${RUNE_CDN}Inspiration/PerfectTiming/PerfectTiming.png` },
      ],
      [
        { id: 'TripleTonic', name: '三重补药', icon: `${RUNE_CDN}Inspiration/TimeWarpTonic/TimeWarpTonic.png` },
        { id: 'TimeWarp', name: '时间扭曲补药', icon: `${RUNE_CDN}Inspiration/MinionDematerializer/MinionDematerializer.png` },
        { id: 'BiscuitDelivery', name: '饼干配送', icon: `${RUNE_CDN}Inspiration/BiscuitDelivery/BiscuitDelivery.png` },
      ],
      [
        { id: 'CosmicInsight', name: '星界洞悉', icon: `${RUNE_CDN}Inspiration/CosmicInsight/CosmicInsight.png` },
        { id: 'ApproachVelocity', name: '行近速率', icon: `${RUNE_CDN}Inspiration/ApproachVelocity/ApproachVelocity.png` },
        { id: 'JackOfAllTrades', name: '多面手', icon: `${RUNE_CDN}Inspiration/MasterKey/MasterKey.png` },
      ],
    ],
  },
};

export const STAT_SHARDS = [
  {
    row: '进攻',
    options: [
      { id: 'Adaptive', name: '适应之力', short: '+9 适应' },
      { id: 'AttackSpeed', name: '攻击速度', short: '+10% 攻速' },
      { id: 'AbilityHaste', name: '技能急速', short: '+8 急速' },
    ],
  },
  {
    row: '灵活',
    options: [
      { id: 'Adaptive', name: '适应之力', short: '+9 适应' },
      { id: 'MoveSpeed', name: '移动速度', short: '+2% 移速' },
      { id: 'ScalingHP', name: '成长生命', short: '成长生命' },
    ],
  },
  {
    row: '防御',
    options: [
      { id: 'FlatHP', name: '固定生命', short: '+65 生命' },
      { id: 'Tenacity', name: '韧性抗性', short: '+10% 韧性' },
      { id: 'ScalingHP', name: '成长生命', short: '成长生命' },
    ],
  },
];

// S1–S7 老赛季经典符文页镶嵌（印记×9 / 符印×9 / 雕纹×9 / 精华×3）+ 三系基石天赋
export const CLASSIC_RUNE_SLOTS = {
  marks: ['高级攻击力印记 ×9 (+8.5 AD)', '高级法术穿透印记 ×9 (+7.8 法穿)', '高级攻击速度印记 ×9 (+15% 攻速)', '高级穿甲印记 ×9 (+14 穿甲)'],
  seals: ['高级护甲符印 ×9 (+9 护甲)', '高级成长生命符印 ×9 (+216 满级血)', '高级固定生命符印 ×9 (+72 生命)'],
  glyphs: ['高级魔抗雕纹 ×9 (+12 魔抗)', '高级成长冷却雕纹 ×9 (+15% 减CD)', '高级法强雕纹 ×9 (+11 法强)', '高级攻速雕纹 ×9 (+5.7% 攻速)'],
  quints: ['高级攻速精华 ×3 (+13.5% 攻速)', '高级法强精华 ×3 (+15 法强)', '高级攻击力精华 ×3 (+6.8 AD)', '高级移速精华 ×3 (+4.5% 移速)'],
};

export const CLASSIC_KEYSTONES = [
  { id: 'Fervor', name: '战争热诚', tree: '凶猛 18/12/0', desc: '普攻叠层大幅提升持续物理伤害', icon: `${RUNE_CDN}Precision/Conqueror/Conqueror.png` },
  { id: 'Warlords', name: '战争领主的嗜血', tree: '凶猛 18/12/0', desc: '充能普攻提供爆发吸血与移速', icon: `${RUNE_CDN}Precision/FleetFootwork/FleetFootwork.png` },
  { id: 'Deathfire', name: '冥火之触', tree: '凶猛 18/12/0', desc: '技能附加持续魔法灼烧伤害', icon: `${RUNE_CDN}Sorcery/ArcaneComet/ArcaneComet.png` },
  { id: 'Thunderlords', name: '雷霆领主的法令', tree: '诡诈 12/18/0', desc: '三次命中降下雷霆高额爆发', icon: `${RUNE_CDN}Domination/Electrocute/Electrocute.png` },
  { id: 'Stormraiders', name: '风暴骑手的狂涌', tree: '诡诈 12/18/0', desc: '短时打掉 30% 血量获得巨额加速', icon: `${RUNE_CDN}Sorcery/PhaseRush/PhaseRush.png` },
  { id: 'Windspeakers', name: '风语者的祝福', tree: '诡诈 0/18/12', desc: '治疗与护盾增强 10% 并加双抗', icon: `${RUNE_CDN}Sorcery/SummonAery/SummonAery.png` },
  { id: 'GraspClassic', name: '不灭之握（经典）', tree: '坚决 12/0/18', desc: '每 4 秒偷取最大生命值', icon: `${RUNE_CDN}Resolve/GraspOfTheUndying/GraspOfTheUndying.png` },
  { id: 'Courage', name: '巨像的勇气', tree: '坚决 0/12/18', desc: '硬控敌方获得按人数叠加的厚盾', icon: `${RUNE_CDN}Resolve/VeteranAftershock/VeteranAftershock.png` },
];

export function getKeystonesForSeason(seasonNum = 15) {
  if (seasonNum < 8) return CLASSIC_KEYSTONES;
  return Object.values(RUNE_TREES).flatMap((t) => t.keystones.map((k) => ({ ...k, tree: t.name, treeId: t.id })));
}

export function getDefaultLoadout(role, archetype = 'balanced', seasonNum = 15) {
  const spellsByRole = {
    TOP: ['Flash', 'Teleport'],
    JUG: ['Flash', 'Smite'],
    MID: ['Flash', 'Teleport'],
    ADC: ['Flash', 'Barrier'],
    SUP: ['Flash', 'Ignite'],
  };
  const spells = [...(spellsByRole[role] || ['Flash', 'Teleport'])];
  if (role === 'MID' && archetype === 'assassin') spells[1] = 'Ignite';
  if (role === 'ADC' && seasonNum <= 13) spells[1] = 'Heal';

  if (seasonNum < 8) {
    const isAp = role === 'MID' || (role === 'SUP' && archetype !== 'engage');
    const keystoneId = role === 'ADC' ? 'Warlords' : role === 'SUP' ? (archetype === 'engage' ? 'Courage' : 'Windspeakers') : isAp ? 'Thunderlords' : 'Fervor';
    return {
      mode: 'CLASSIC',
      keystoneId,
      spellD: spells[0],
      spellF: spells[1],
      classic: {
        mark: isAp ? CLASSIC_RUNE_SLOTS.marks[1] : CLASSIC_RUNE_SLOTS.marks[0],
        seal: CLASSIC_RUNE_SLOTS.seals[0],
        glyph: isAp ? CLASSIC_RUNE_SLOTS.glyphs[1] : CLASSIC_RUNE_SLOTS.glyphs[0],
        quint: role === 'ADC' ? CLASSIC_RUNE_SLOTS.quints[0] : isAp ? CLASSIC_RUNE_SLOTS.quints[1] : CLASSIC_RUNE_SLOTS.quints[2],
      },
    };
  }

  let primaryTree = 'Precision';
  let keystoneId = 'Conqueror';
  let secondaryTree = 'Resolve';
  if (role === 'ADC') {
    primaryTree = 'Precision';
    keystoneId = archetype === 'poke' ? 'FleetFootwork' : 'LethalTempo';
    secondaryTree = 'Inspiration';
  } else if (role === 'SUP') {
    primaryTree = archetype === 'engage' ? 'Resolve' : 'Sorcery';
    keystoneId = archetype === 'engage' ? 'Aftershock' : 'SummonAery';
    secondaryTree = 'Inspiration';
  } else if (archetype === 'assassin') {
    primaryTree = 'Domination';
    keystoneId = 'Electrocute';
    secondaryTree = 'Sorcery';
  } else if (archetype === 'poke') {
    primaryTree = 'Sorcery';
    keystoneId = 'ArcaneComet';
    secondaryTree = 'Inspiration';
  } else if (archetype === 'engage') {
    primaryTree = 'Resolve';
    keystoneId = 'Grasp';
    secondaryTree = 'Inspiration';
  } else if (role === 'MID') {
    primaryTree = 'Sorcery';
    keystoneId = 'PhaseRush';
    secondaryTree = 'Precision';
  }

  const pTree = RUNE_TREES[primaryTree];
  const sTree = RUNE_TREES[secondaryTree];
  return {
    mode: 'MODERN',
    primaryTree,
    keystoneId,
    primaryMinors: [pTree.rows[0][1].id, pTree.rows[1][0].id, pTree.rows[2][0].id],
    secondaryTree,
    secondaryMinors: [sTree.rows[1][2].id, sTree.rows[2][0].id],
    shards: [role === 'ADC' ? 'AttackSpeed' : 'Adaptive', 'Adaptive', 'FlatHP'],
    spellD: spells[0],
    spellF: spells[1],
  };
}

export function formatLoadoutSummary(lo, seasonNum = 15) {
  if (!lo) return '';
  if (seasonNum < 8 || lo.mode === 'CLASSIC') {
    const ks = CLASSIC_KEYSTONES.find((k) => k.id === lo.keystoneId)?.name || lo.keystoneId;
    const c = lo.classic || {};
    return `经典天赋【${ks}】｜老符文页：${[c.mark, c.seal, c.glyph, c.quint].filter(Boolean).map((x) => x.split(' ')[0]).join(' / ')}`;
  }
  const pTree = RUNE_TREES[lo.primaryTree] || RUNE_TREES.Precision;
  const sTree = RUNE_TREES[lo.secondaryTree] || RUNE_TREES.Resolve;
  const ks = pTree.keystones.find((k) => k.id === lo.keystoneId)?.name || lo.keystoneId;
  const findName = (tree, id) => tree.rows.flat().find((r) => r.id === id)?.name || id;
  const pMinors = (lo.primaryMinors || []).map((id) => findName(pTree, id)).join('·');
  const sMinors = (lo.secondaryMinors || []).map((id) => findName(sTree, id)).join('·');
  return `主系${pTree.name}【${ks}】(${pMinors})｜副系${sTree.name}(${sMinors})`;
}
