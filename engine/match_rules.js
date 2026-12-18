/**
 * S1–S16 英雄联盟赛季机制规则与能力权重引擎
 * 与《电竞之路V1.5》mvu_zod 及 [核心]版本与时代 保持 100% 同口径
 */

export const ROLES = ['TOP', 'JUG', 'MID', 'ADC', 'SUP'];

export const ROLE_CN = {
  TOP: '上单',
  JUG: '打野',
  MID: '中单',
  ADC: '射手',
  SUP: '辅助',
};

export const CN_TO_ROLE = {
  上单: 'TOP',
  打野: 'JUG',
  中单: 'MID',
  射手: 'ADC',
  下路: 'ADC',
  辅助: 'SUP',
};

export const ABILITY_DIMS = ['进攻', '防守', '发育', '团战', '支援', '操作', '反应', '意识', '沟通', '适应'];

export const POSITION_WEIGHTS = {
  TOP: [22, 18, 14, 12, 4, 10, 5, 5, 5, 5],
  JUG: [4, 4, 12, 12, 28, 8, 5, 14, 10, 3],
  MID: [18, 8, 18, 13, 18, 8, 3, 5, 6, 3],
  ADC: [14, 8, 24, 24, 3, 14, 5, 3, 3, 2],
  SUP: [3, 8, 4, 18, 24, 7, 6, 18, 10, 2],
};

/**
 * 解析赛季号 (S1-S16) 与日期 (YYYY-MM-DD)，返回精确到日的版本机制开关
 */
export function resolveSeasonMechanics(seasonId = 'S15', dateStr = '') {
  const sm = String(seasonId || 'S15').toUpperCase().match(/S(\d{1,2})/);
  const seasonNum = sm ? Math.min(16, Math.max(1, Number(sm[1]))) : 15;
  const normalizedSeason = `S${seasonNum}`;
  const defaultYear = 2010 + seasonNum;

  const dm = String(dateStr || '').match(/^(\d{4})-(\d{2})(?:-(\d{2}))?/);
  const year = dm ? Number(dm[1]) : defaultYear;
  const month = dm ? Number(dm[2]) : (seasonNum === 16 ? 2 : 3);
  const day = dm ? Number(dm[3] || 15) : 15;
  const ym = year * 100 + month;
  const ymd = year * 10000 + month * 100 + day;

  const hasElementalDragons = ym >= 201605;
  const hasElderDragon = ym >= 201605;
  const hasHerald = ym >= 201511;
  const hasPlates = ym >= 201811;
  const hasDragonSoul = ym >= 201911;
  const hasGrubs = ym >= 202401;
  // 厄塔汗仅存在于 2025-01-01 至 2026-01-07 (S16 V26.01 起移除)
  const hasAtakhan = ymd >= 20250101 && ymd < 20260108;
  const hasRoleQuests = ymd >= 20260108;
  const banCountPerTeam = seasonNum >= 7 ? 5 : 3;
  const fearlessDefault = seasonNum >= 15;

  const summaryTags = [];
  summaryTags.push(`${banCountPerTeam} Ban`);
  if (fearlessDefault) summaryTags.push('全局无畏征召');
  if (hasPlates) summaryTags.push('防御塔镀层');
  if (hasElementalDragons) summaryTags.push('元素龙');
  if (hasDragonSoul) summaryTags.push('龙魂');
  if (hasGrubs) summaryTags.push('虚空巢虫');
  if (hasHerald) summaryTags.push('峡谷先锋');
  if (hasAtakhan) summaryTags.push('厄塔汗');
  if (hasRoleQuests) summaryTags.push('五路分路任务');

  return {
    seasonId: normalizedSeason,
    seasonNum,
    date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    banCountPerTeam,
    fearlessDefault,
    hasElementalDragons,
    hasElderDragon,
    hasHerald,
    hasPlates,
    hasDragonSoul,
    hasGrubs,
    hasAtakhan,
    hasRoleQuests,
    summaryTags,
  };
}

/**
 * 计算十维综合评分 (OVR)
 */
export function calcOvr(abilityObj, role = 'MID') {
  const weights = POSITION_WEIGHTS[role] || POSITION_WEIGHTS.MID;
  const vals = ABILITY_DIMS.map((d) => Number(abilityObj?.[d]) || 70);
  const weighted = vals.reduce((sum, v, i) => sum + v * weights[i], 0);
  return Math.min(100, Math.max(0, Math.round(weighted / 100)));
}

// 历史顶级明星选手个人实力梯度修正（让 Uzi/Faker/Rookie/TheShy/Knight/Chovy 等核心选手与普通首发拉开真实 OVR 差距）
const STAR_OVR_BIAS = {
  faker: 8, uzi: 7, theshy: 7, rookie: 7, chovy: 7, ruler: 6, knight: 6, bin: 6,
  viper: 6, keria: 6, zeus: 6, canyon: 6, deft: 5, scout: 5, xiaohu: 5, meiko: 5,
  ming: 5, jackeylove: 5, gumayusi: 5, showmaker: 5, kanavi: 5, tarzan: 5, tian: 5,
  doinb: 5, caps: 5, elk: 5, xun: 4, on: 4, gala: 5, crisp: 4, mlxg: 4, karsa: 4,
  clearlove: 4, clearlove7: 4, pawN: 5, pawn: 5, mata: 6, imp: 5, smeb: 6, score: 5,
  peanut: 4, bang: 5, wolf: 4, cuvee: 4, ambition: 4, corejj: 5, nuguri: 5, beryl: 5,
  kiin: 5, zeka: 5, oner: 4, doran: 3, delight: 4, flandre: 4, jiejie: 4, wei: 4,
  '369': 4, creme: 4, shanks: 4, hope: 3, kael: 4,
};

/**
 * 根据战队层级与选手个人声望生成十维基准属性
 */
export function buildRosterStats(tier = '中游', role = 'MID', seedBias = 0, ign = '') {
  const baseMap = {
    顶级豪门: 85,
    争冠强队: 84,
    强队: 82,
    季后赛强队: 81,
    老牌俱乐部: 81,
    中上游: 79,
    中游: 77,
    中下游: 75,
    下游: 72,
    垫底: 70,
    青训: 68,
  };
  let base = 77;
  for (const [k, v] of Object.entries(baseMap)) {
    if (String(tier).includes(k)) {
      base = v;
      break;
    }
  }
  const starBonus = STAR_OVR_BIAS[String(ign || '').trim().toLowerCase()] || 0;
  const weights = POSITION_WEIGHTS[role] || POSITION_WEIGHTS.MID;
  const out = {};
  ABILITY_DIMS.forEach((d, idx) => {
    const roleBonus = weights[idx] >= 18 ? 4 : weights[idx] >= 12 ? 2 : -1;
    out[d] = Math.min(98, Math.max(60, Math.round(base + starBonus + roleBonus + seedBias)));
  });
  return out;
}
