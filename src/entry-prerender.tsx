// 只在 build 時使用：把每個頁面先輸出成 HTML，讓搜尋引擎與 AI 不執行 JavaScript 也讀得到內容。
// 瀏覽器實際載入的仍是 main.tsx，畫面與互動完全不變。
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import type { LegalDocType, NewsItem, PageId } from './types';
import type { NotionLegalDoc } from './components/LegalModal';

export function render(
  page: PageId,
  opts: { news?: NewsItem[]; articleId?: string | null; legal?: LegalDocType | null; legalDocs?: Record<string, NotionLegalDoc> } = {}
): string {
  return renderToString(
    <App
      initialPage={page}
      initialNews={opts.news}
      initialArticleId={opts.articleId ?? null}
      initialLegal={opts.legal ?? null}
      initialLegalDocs={opts.legalDocs}
    />
  );
}

// build 時產生 BEAT PASS 頁的 FAQ 結構化資料用（與頁面上顯示的問答相同）
export { BEAT_PASS_FAQS } from './data/content';
// 場館常見問答（純文字版）：build 時用來產生 /venue-system 與首頁的 FAQ 結構化資料
export { VENUE_FAQ_PLAIN } from './data/venueFaq';
