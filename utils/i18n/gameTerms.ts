import { LOCATION_TRANSLATIONS } from "./translations";
import { SupportedLocale } from "./types";

const TERM_MAP: Record<string, Record<SupportedLocale, string>> = {
  // Rarity
  普通: { ko: "보통", en: "Common", ja: "普通", zh: "普通" },
  稀有: { ko: "레어", en: "Rare", ja: "レア", zh: "稀有" },
  非常稀有: { ko: "매우 레어", en: "Very Rare", ja: "とてもレア", zh: "非常稀有" },
  超稀有: { ko: "초레어", en: "Super Rare", ja: "超レア", zh: "超稀有" },

  // Hardness & Boost Levels
  强化: { ko: "강화", en: "Boosted", ja: "強化", zh: "强化" },
  大幅强化: { ko: "대폭 강화", en: "Super Boosted", ja: "大幅強化", zh: "大幅强化" },
  无法破坏: { ko: "파괴 불가", en: "Unbreakable", ja: "破壊不可", zh: "无法破坏" },

  // Item labels
  玩具: { ko: "장난감", en: "Toy", ja: "おもちゃ", zh: "玩具" },
  装饰: { ko: "장식", en: "Decor", ja: "かざり", zh: "装饰" },
  食物: { ko: "음식", en: "Food", ja: "たべもの", zh: "食物" },
  休息: { ko: "휴식", en: "Rest", ja: "やすみ", zh: "休息" },

  // Moves
  水枪: { ko: "물대포", en: "Water Gun", ja: "みずでっぽう", zh: "水枪" },
  树叶: { ko: "나뭇잎", en: "Leafage", ja: "このは", zh: "树叶" },
  居合劈: { ko: "풀베기", en: "Cut", ja: "いあいぎり", zh: "居合劈" },
  碎岩: { ko: "바위깨기", en: "Rock Smash", ja: "いわくだき", zh: "碎岩" },
  耕地: { ko: "땅갈기", en: "Rototiller", ja: "たがやす", zh: "耕地" },
  跃起: { ko: "튀어오르기", en: "Jump", ja: "はねる", zh: "跃起" },
  冲浪: { ko: "파도타기", en: "Surf", ja: "なみのり", zh: "冲浪" },
  模仿: { ko: "보호색", en: "Camouflage", ja: "ほごしょく", zh: "模仿" },
  储水: { ko: "물저장", en: "Suck Up Liquid", ja: "みずため", zh: "储水" },
  潜水: { ko: "다이빙", en: "Dive", ja: "ダイビング", zh: "潜水" },
  怪力: { ko: "괴력", en: "Strength", ja: "かいりき", zh: "怪力" },
  滚动: { ko: "구르기", en: "Rollout", ja: "ころがる", zh: "滚动" },
  乘风: { ko: "활강", en: "Glide", ja: "かっくう", zh: "乘风" },
  攀瀑: { ko: "폭포오르기", en: "Waterfall", ja: "たきのぼり", zh: "攀瀑" },
  电磁飘浮: { ko: "전자부유", en: "Magnet Rise", ja: "でんじふゆう", zh: "电磁飘浮" },

  // Move categories
  改变地形: { ko: "지형 변경", en: "Terrain", ja: "地形変化", zh: "改变地形" },
  移动: { ko: "이동", en: "Movement", ja: "移動", zh: "移动" },
  变身: { ko: "변신", en: "Transform", ja: "へんしん", zh: "变身" },

  // Shop names
  普通区域商店: { ko: "일반 지역 상점", en: "Regional Shop", ja: "通常エリアショップ", zh: "普通区域商店" },
  云岛商店: { ko: "구름섬 상점", en: "Cloud Island Shop", ja: "雲島ショップ", zh: "云岛商店" },
  云岛: { ko: "구름섬", en: "Cloud Island", ja: "雲島", zh: "云岛" },

  // Event collectibles
  棉絮: { ko: "솜털", en: "Cotton Spores", ja: "わたげ", zh: "棉絮" },
  红色水晶碎片: { ko: "붉은 수정 조각", en: "Red Crystal Shards", ja: "赤い水晶のかけら", zh: "红色水晶碎片" },
  亮晶晶许愿笺: { ko: "반짝반짝 소원쪽지", en: "Sparkling Wish Tag", ja: "キラキラ願い札", zh: "亮晶晶许愿笺" },
  美丽鳞片: { ko: "고운비늘", en: "Prism Scale", ja: "きれいなウロコ", zh: "美丽鳞片" },
  南瓜棒棒糖: { ko: "호박 사탕", en: "Pumpkin Lollipop", ja: "パンプキンキャンディ", zh: "南瓜棒棒糖" },
  蜜汁苹果: { ko: "꿀사과", en: "Syrupy Apple", ja: "みついりりんご", zh: "蜜汁苹果" },
  白色礼物盒: { ko: "하얀 선물상자", en: "White Gift Box", ja: "白いプレゼント", zh: "白色礼物盒" },
  红色礼物盒: { ko: "빨간 선물상자", en: "Red Gift Box", ja: "赤いプレゼント", zh: "红色礼物盒" },
  装饰心形甜点: { ko: "하트 디저트 장식", en: "Heart Dessert Decor", ja: "ハートスイーツ飾り", zh: "装饰心形甜点" },
};

export const translateGameTerm = (term?: string | null, locale: SupportedLocale = "ko"): string => {
  if (!term) return "";
  if (term.includes("|")) {
    return term
      .split("|")
      .map((part) => translateGameTerm(part.trim(), locale))
      .join(" / ");
  }
  if (TERM_MAP[term]) return TERM_MAP[term][locale] || TERM_MAP[term].ko || term;
  if (LOCATION_TRANSLATIONS[term]) return LOCATION_TRANSLATIONS[term][locale] || term;
  return term;
};

export const translateShopCondition = (cond?: string | null, locale: SupportedLocale = "ko"): string => {
  if (!cond || cond === "—") return "—";
  if (locale === "zh") return cond;

  let out = cond;
  // Replace known location names first
  for (const [zhLoc, trans] of Object.entries(LOCATION_TRANSLATIONS)) {
    if (out.includes(zhLoc)) {
      out = out.replaceAll(zhLoc, trans[locale] || zhLoc);
    }
  }
  out = out.replaceAll("云岛", locale === "ko" ? "구름섬" : locale === "ja" ? "雲島" : "Cloud Island");

  if (locale === "ko") {
    out = out
      .replace(/环境等级达到(\d+)级/g, " 환경 레벨 $1 달성")
      .replace(/尚未购买“([^”]+)”/g, "‘$1’ 미구매")
      .replace(/曾购买“([^”]+)”/g, "‘$1’ 구매 이력")
      .replace(/推进心愿“([^”]+)”/g, "소원 ‘$1’ 진행")
      .replace(/开放“([^”]+)”/g, "‘$1’ 해금")
      .replace(/当前位于/g, "현재 위치: ")
      .replace(/，且/g, ", ")
      .replace(/稀有宝可金属/g, "레어 포켓메탈")
      .replace(/宝可金属/g, "포켓메탈")
      .replace(/叶子小窝套组/g, "나뭇잎 보금자리 키트")
      .replace(/叶子小屋套组/g, "나뭇잎 오두막 키트")
      .replace(/叶子小家套组/g, "나뭇잎 하우스 키트")
      .replace(/乐陶陶/g, "라쿠타오")
      .replace(/准备靓照吧！/g, "멋진 사진을 준비하자!");
  } else if (locale === "en") {
    out = out
      .replace(/环境等级达到(\d+)级/g, " Env Lv.$1+")
      .replace(/尚未购买“([^”]+)”/g, 'Before buying "$1"')
      .replace(/曾购买“([^”]+)”/g, 'After buying "$1"')
      .replace(/推进心愿“([^”]+)”/g, 'Progress wish "$1"')
      .replace(/开放“([^”]+)”/g, 'Unlock "$1"')
      .replace(/当前位于/g, "Located in ")
      .replace(/，且/g, ", ");
  } else if (locale === "ja") {
    out = out
      .replace(/环境等级达到(\d+)级/g, " 環境レベル$1以上")
      .replace(/尚未购买“([^”]+)”/g, "「$1」未購入")
      .replace(/曾购买“([^”]+)”/g, "「$1」購入済み")
      .replace(/，且/g, "・");
  }
  return out;
};
