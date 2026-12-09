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
