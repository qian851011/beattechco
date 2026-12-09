export type PageId = 'home' | 'about' | 'beat-pass' | 'partners' | 'news' | 'contact' | 'venue-system';

export type Language = 'zh-TW' | 'en';

export type NewsCategory = 'All' | 'Company' | 'BEAT PASS' | 'Partnership' | 'Commerce' | 'Technology';

export interface NewsItem {
  id: string;
  category: 'Company' | 'BEAT PASS' | 'Partnership' | 'Commerce' | 'Technology';
  categoryZh: string;
  date: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  content: string[];
  contentEn?: string[];
  cover?: string | null;
}

export interface FAQItem {
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

// privacy／terms／cookies／rights 是給用戶（會員）的；venue-policy／venue-privacy 是給場館（合作夥伴）的
export type LegalDocType = 'privacy' | 'terms' | 'cookies' | 'rights' | 'venue-policy' | 'venue-privacy';

export type CollaborationType = 
  | 'BEAT PASS 場館合作'
  | '品牌合作'
  | '企業合作'
  | '電商合作'
  | '技術合作'
  | '系統服務'
  | '其他';

export interface ContactFormData {
  companyName: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  collaborationType: CollaborationType;
  requirements: string;
  notes: string;
}
