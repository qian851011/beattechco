// 官網最新消息 ↔ beatpasstw.com 文章的延伸閱讀（站與站互相連結，幫助 SEO／AEO）
// 用文章中文標題的開頭比對（新文章還沒有 id 也能先設定）。
// 新增 beatpasstw.com 文章後，在這裡補上對應即可；網址請用 beatpasstw.com 上的正式網址。

export interface RelatedLink {
  url: string;
  zh: string;
  en: string;
}

const BP = 'https://beatpasstw.com';

const L = {
  hyrox: { url: `${BP}/hyrox-physiology-explained/`, zh: 'HYROX 到底在考什麼體能？用運動生理學拆解 8 公里跑步與 8 個功能站', en: 'What Does HYROX Really Test? 8 km of Running and 8 Stations, Explained (in Chinese)' },
  popup: { url: `${BP}/beat-pass-weekend-pop-up/`, zh: 'BEAT PASS 週末快閃運動：每個週末，認識一項新運動', en: 'BEAT PASS Weekend Pop-up Sports: A New Sport Every Weekend (in Chinese)' },
  pickleball: { url: `${BP}/pickleball-beginner-guide/`, zh: '匹克球新手入門：規則怎麼打、球拍怎麼挑、雙北去哪裡打', en: 'Pickleball for Beginners: Rules, Paddles and Where to Play in Greater Taipei (in Chinese)' },
  inline: { url: `${BP}/inline-skating-beginner-guide/`, zh: '直排輪新手入門：第一雙鞋怎麼挑、護具怎麼戴、台北哪裡溜', en: 'Inline Skating for Beginners: First Skates, Protective Gear and Where to Skate in Taipei (in Chinese)' },
  skate: { url: `${BP}/skateboard-beginner-guide/`, zh: '滑板新手入門：第一塊板怎麼挑、要買哪些護具、去哪裡練', en: 'Skateboarding for Beginners: Your First Board, Protective Gear and Where to Practice (in Chinese)' },
  surfBasics: { url: `${BP}/surfing-beginner-guide/`, zh: '衝浪初學：衝浪入門、陸上自主訓練、安全與禮儀，第一次衝浪要花多少錢', en: 'Surfing for Beginners: Basics, Land Training, Safety, Etiquette and First-Time Costs (in Chinese)' },
  surfSpots: { url: `${BP}/where-to-surf-this-weekend/`, zh: '這周末就去衝浪：11 月去哪裡衝？全台新手與進階浪點整理', en: 'Go Surfing This Weekend: Beginner and Advanced Surf Spots Around Taiwan (in Chinese)' },
  shopVenues: { url: `${BP}/beat-pass-shop-for-venues/`, zh: '如果你是運動場館：把場館商品放上 BEAT PASS 商城，這樣開始', en: 'For Sports Venues: How to List Your Merchandise on the BEAT PASS Shop (in Chinese)' },
  shopBrands: { url: `${BP}/beat-pass-shop-for-brands/`, zh: '如果你是品牌：進駐 BEAT PASS 商城，讓商品出現在運動者身邊', en: 'For Brands: Put Your Products in Front of Active People on the BEAT PASS Shop (in Chinese)' },
  shopWho: { url: `${BP}/beat-pass-shop-who-can-join/`, zh: '誰可以和 BEAT PASS 線上商城合作？運動場館與運動品牌都歡迎', en: 'Who Can Partner with the BEAT PASS Online Shop? Venues and Sports Brands Welcome (in Chinese)' },
  shopBuy: { url: `${BP}/beat-pass-shop-what-to-buy/`, zh: '在 BEAT PASS 商城可以買到什麼？從運動服、裝備到場館選品', en: 'What You Can Buy on the BEAT PASS Shop: Activewear, Gear and Venue Picks (in Chinese)' },
  taipei: { url: `${BP}/beat-pass-taipei-venue-expansion/`, zh: 'BEAT PASS 擴大雙北運動場域合作：瑜伽、抱石、皮拉提斯與專業體能訓練', en: 'BEAT PASS Expands Across Greater Taipei: Yoga, Bouldering, Pilates and Strength Training (in Chinese)' },
  joinMap: { url: `${BP}/join-beat-pass-taiwan-sports-map/`, zh: '邀請全台運動場館與運動品牌加入 BEAT PASS，一起繪製台灣更好的運動地圖', en: 'Join BEAT PASS: Venues and Sports Brands Across Taiwan, Mapping Better Sport Together (in Chinese)' },
} satisfies Record<string, RelatedLink>;

// [官網文章中文標題開頭, 延伸閱讀]
const MAP: [string, RelatedLink[]][] = [
  ['瑜珈、皮拉提斯教室怎麼選系統', [L.taipei, L.shopVenues]],
  ['不想綁約也能規律運動', [L.hyrox, L.popup, L.pickleball]],
  ['第一次去抱石館要準備什麼', [L.taipei, L.inline, L.skate]],
  ['運動場館管理系統怎麼選', [L.shopVenues, L.joinMap]],
  ['運動場館的離峰時段怎麼填滿', [L.popup, L.shopVenues]],
  ['潛水店、衝浪店也能加入 BEAT PASS', [L.surfBasics, L.surfSpots, L.shopVenues]],
  ['BEAT PASS 場館合作方案', [L.joinMap, L.shopVenues, L.shopWho]],
  ['不只看重量，也看速度', [L.hyrox]],
  ['BEAT PASS 合作場館擴大招募', [L.joinMap, L.taipei]],
  ['鏡頭也能當助教', [L.taipei]],
  ['皮拉提斯、瑜珈場館如何與 BEAT 合作', [L.taipei, L.shopVenues]],
  ['今天該練重還是練輕', [L.hyrox]],
  ['從海洋到身體的優雅', [L.shopBrands, L.shopBuy]],
  ['企業想開運動課', [L.popup]],
  ['不只提供系統', [L.joinMap, L.popup]],
  ['台北健身不想綁約怎麼選', [L.taipei, L.hyrox]],
  ['BEAT PASS 擴大雙北運動場域合作', [L.taipei]],
  ['BEAT PASS 線上商城展開概念性探索', [L.shopWho, L.shopBuy]],
];

const norm = (s: string) => s.replace(/ /g, ' ').trim();

export function relatedLinksFor(title: string): RelatedLink[] {
  const t = norm(title || '');
  const hit = MAP.find(([prefix]) => t.startsWith(norm(prefix)));
  return hit ? hit[1] : [];
}
