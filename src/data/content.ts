import { FAQItem } from '../types';
import { MEMBER_FAQ_PLAIN, MEMBER_FAQ_PLAIN_EN } from './memberFaq';
export { VENUE_FAQS, VENUE_FAQ_PLAIN } from './venueFaq';
export { MEMBER_FAQS, MEMBER_FAQ_PLAIN } from './memberFaq';

// News articles are managed in Notion and served by /api/news (see functions/api/news.ts).

// 會員（消費者）常見問答。內容在 data/memberFaq.ts（來源：常見問題FAQ_消費者.docx）；
// 這裡轉成純文字，給搜尋引擎用的 FAQ 結構化資料使用（vite.config.ts 的 beat-prerender 讀 BEAT_PASS_FAQS）。
export const BEAT_PASS_FAQS: FAQItem[] = MEMBER_FAQ_PLAIN.map((f, i) => ({
  question: f.question,
  questionEn: MEMBER_FAQ_PLAIN_EN[i].question,
  answer: f.answer,
  answerEn: MEMBER_FAQ_PLAIN_EN[i].answer,
}));

export const VENUE_CATEGORIES = [
  { id: 'fitness', name: '體能訓練 / 健身', nameEn: 'Fitness & Conditioning', icon: 'Dumbbell' },
  { id: 'yoga', name: '瑜伽 / 伸展冥想', nameEn: 'Yoga & Mindfulness', icon: 'Sparkles' },
  { id: 'climbing', name: '抱石 / 室內攀岩', nameEn: 'Bouldering & Climbing', icon: 'Mountain' },
  { id: 'pilates', name: '器械皮拉提斯', nameEn: 'Reformer Pilates', icon: 'Activity' }
];

export const PHILOSOPHY_PRINCIPLES = [
  {
    en: 'TECHNOLOGY',
    zhTitle: '讓複雜的事情變得簡單。',
    enTitle: 'Simplify Complexity Through Engineering.',
    desc: '以技術化解繁雜的壁壘，把流暢直覺的體驗交到使用者與場館手中。',
    descEn: 'Dissolving friction with modern software, delivering intuitive and reliable experiences for users and venues.',
    number: '01'
  },
  {
    en: 'MOVEMENT',
    zhTitle: '讓人擁有更多選擇。',
    enTitle: 'Empower People with Freedom of Choice.',
    desc: '運動不再被固定時空侷限，自主決定今天在何處揮灑汗水。',
    descEn: 'Movement free from rigid contracts or fixed locations. You decide when and where to train.',
    number: '02'
  },
  {
    en: 'DESIGN',
    zhTitle: '讓科技自然融入生活。',
    enTitle: 'Seamlessly Integrate Technology into Daily Living.',
    desc: '不盲目堆疊功能，專注於美學、細節與現代人生活的真實連結。',
    descEn: 'No feature bloat. Focused strictly on aesthetics, kinetic details, and genuine connections to urban life.',
    number: '03'
  },
  {
    en: 'PARTNERSHIP',
    zhTitle: '創造長期且有價值的合作。',
    enTitle: 'Cultivate Sustainable Long-Term Partnerships.',
    desc: '與場館、品牌與企業同向而行，互信互惠，建立長青商業夥伴關係。',
    descEn: 'Moving hand-in-hand with venue owners and brands to establish enduring, mutually beneficial ecosystems.',
    number: '04'
  },
  {
    en: 'POSSIBILITY',
    zhTitle: '持續探索下一個可能。',
    enTitle: 'Relentlessly Explore What’s Next.',
    desc: '從運動出發，不設限於單一產品，向更寬廣的數位生態持續躍進。',
    descEn: 'Starting with fitness, expanding beyond a single product into an interconnected lifestyle ecosystem.',
    number: '05'
  }
];
