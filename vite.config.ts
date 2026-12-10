import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, defineConfig, type Plugin } from 'vite';

const SITE = 'https://beattechco.com';
const SITE_NAME = 'BEAT Technology 比忒科技';

// 每個網址對應的頁面與搜尋引擎看到的標題、描述（標題沿用 App.tsx 原本的設定）
const ROUTES = [
  {
    page: 'home',
    file: 'index.html',
    url: `${SITE}/`,
    title: 'BEAT Technology 比忒科技｜科技 × 運動生活｜Technology That Moves',
    description:
      '比忒科技有限公司 (BEAT Technology Co., Ltd.) 官方企業網站。Technology That Moves. 用科技，讓人、商業與生活持續流動。旗下旗艦產品 BEAT PASS 跨場域運動體驗與多元數位生態。',
  },
  {
    page: 'about',
    file: 'about.html',
    url: `${SITE}/about`,
    title: '關於比忒科技與核心業務｜Technology That Moves｜BEAT Technology',
    description:
      '比忒科技是一家以科技、生活與產業創新為核心的科技公司。我們從 BEAT PASS 出發，持續拓展會員服務、運動場館、電子商務與數位科技之間的多元可能性。',
  },
  {
    page: 'beat-pass',
    file: 'beat-pass.html',
    url: `${SITE}/beat-pass`,
    title: 'BEAT PASS｜跨場域運動體驗｜比忒科技',
    description:
      'BEAT PASS 是比忒科技打造的跨場域運動會員服務。透過單一數位憑證，串聯多元運動空間，讓使用者依照自己的生活節奏、興趣與訓練需求，探索運動的無限可能。',
  },
  {
    page: 'partners',
    file: 'partners.html',
    url: `${SITE}/partners`,
    title: '合作夥伴｜運動場館・品牌・企業健康方案・技術需求合作｜比忒科技',
    description:
      '比忒科技的四種合作：運動場館加入 BEAT PASS、運動與生活品牌合作、企業員工運動福利（企業健康方案），以及替任何公司或個人開發網站、App 與系統的技術需求合作。',
    // 結構化資料：四種合作（文字與頁面上顯示的一致）
    ld: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '比忒科技合作方式',
        itemListElement: [
          ['運動場館合作', 'BEAT PASS 會員找到你的場館：QR Code 入場、線上預約、場館後台 BEAT Partner Portal。', '#venue', '運動場館合作'],
          ['品牌合作', '運動服飾、裝備、營養補給或生活用品品牌：接觸會員、活動合作、聯名商品、上架 BEAT 線上商店、內容合作與品牌曝光。', '#brand', '品牌合作'],
          ['企業健康方案', '以 BEAT PASS 作為員工運動福利，員工用同一張數位會員卡到不同場館運動；方案依公司人數與需求規劃。', '#wellness', '企業員工運動福利'],
          ['技術需求合作', '不限產業、不限規模：網站與網頁系統、App 開發、後台與內部系統、系統串接、流程數位化，從想法到上線並持續維運。', '#tech', '軟體與系統開發'],
        ].map(([name, description, hash, serviceType], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name,
            serviceType,
            description,
            url: `${SITE}/partners${hash}`,
            provider: { '@id': `${SITE}/#organization` },
            areaServed: { '@type': 'Country', name: 'Taiwan' },
          },
        })),
      },
    ],
  },
  {
    page: 'news',
    file: 'news.html',
    url: `${SITE}/news`,
    title: '最新消息與公告｜BEAT Technology 比忒科技',
    description: '即時掌握比忒科技（BEAT Technology）的最新動態、產品發表、跨界合作與科技研發進展。',
  },
  {
    page: 'contact',
    file: 'contact.html',
    url: `${SITE}/contact`,
    title: '商務合作洽詢｜BEAT Technology 比忒科技',
    description:
      '無論您是運動場館經營者、品牌代表、企業福委會或科技合作團隊，歡迎留下您的需求與聯絡方式，比忒科技商務拓展團隊將於 1-2 個工作日內竭誠與您聯繫。',
  },
  {
    page: 'venue-system',
    file: 'venue-system.html',
    url: `${SITE}/venue-system`,
    title: '場館合作方案與管理系統｜BEAT PASS 合作場館｜比忒科技',
    description:
      'BEAT PASS 場館合作方案：A 流量合作免月費、月約；B 系統營運合作每月 499 元，月繳或年繳，選擇年繳的前 150 間享首個年繳年度創始場館蜜月期。會員卡收入場館分 80%，點數抽成 A 6%、B 1～5%，每月結算、次月 10 日撥款。',
    // 結構化資料：服務、價格與常見問題（文字與頁面上顯示的一致）
    ld: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'BEAT PASS 場館管理系統',
        serviceType: '運動場館管理系統',
        url: `${SITE}/venue-system`,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: { '@type': 'Country', name: 'Taiwan' },
        audience: { '@type': 'BusinessAudience', audienceType: '健身房、瑜伽、抱石攀岩、皮拉提斯、拳擊、游泳與體能訓練場館，以及潛水店、衝浪店等器材租借業者' },
        description:
          'QR Code 數位核驗入場、線上課程預約與場館後台 BEAT Partner Portal，並為合作場館帶來新運動客源。',
        offers: [
          {
            '@type': 'Offer',
            name: 'A 方案｜流量合作',
            description: '免月費、月約，可隨時升級 B。課程與票券完整上架、8 個員工帳號、熱門曝光 60 天。會員卡抽成 20%、點數抽成 6%（未稅）。',
            price: 0,
            priceCurrency: 'TWD',
          },
          {
            '@type': 'Offer',
            name: 'B 方案｜系統營運合作',
            description: '每月 499 元，月繳或年繳，可隨時終止；選擇年繳的北中南各前 50 間（共 150 間）享創始場館蜜月期（限首個年繳年度），蜜月期間不能隨時終止，到期前 15 天可提出終止並依規定退費。完整財務報表、預約取消收益保障、不限員工帳號、專屬業務、熱門曝光 300 天。會員卡抽成 20%、點數抽成 1～5%（未稅）。',
            price: 499,
            priceCurrency: 'TWD',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: 499, priceCurrency: 'TWD', unitText: 'MONTH' },
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          ['BEAT PASS 適合哪些類型的場館？', '健身房、瑜伽、抱石攀岩、皮拉提斯、拳擊、游泳、體能訓練等運動場館與工作室，以及潛水店、衝浪店等提供器材租借的店家，都歡迎洽詢合作。'],
          ['場館需要更換原本的會員系統嗎？', 'BEAT PASS 主要服務透過 BEAT PASS 前來的會員，以 QR Code 核驗與 BEAT Partner Portal 運作。實際導入方式會依場館現況討論，歡迎透過合作洽詢表單聯絡我們。'],
          ['合作方式與費用怎麼計算？', 'A 方案（流量合作）免月費、月約；B 方案（系統營運合作）每月 499 元、年約，北中南各前 50 間（共 150 間）加贈 1 年試用期、試用期間隨時退費。兩個方案的會員卡收入都是平台留 20%、場館分 80%；點數抽成 A 方案 6%、B 方案 1～5%（未稅，另計金流費 1.5%）。詳細請看上方「兩種合作方案」。'],
          ['什麼時候撥款？怎麼撥？', '每月 1 日結算，次月 10 日左右撥款到場館帳戶。每日進場人次、預約與結算明細，隨時可以在 BEAT Partner Portal 查看。'],
          ['可以退出嗎？', 'A 方案是月約，隨時可以停止或升級 B。B 方案為一年約；前 150 間場館加贈 1 年試用期，試用期間可隨時終止，退還全部費用。終止前已經預約的會員，仍需要接待。'],
          ['目前有哪些地區的場館加入？', 'BEAT PASS 持續拓展雙北都會運動場域網絡，最新進度請見最新消息。'],
        ].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  },
] as const;

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

type HeadInfo = { title: string; description: string; url: string };

function setHead(html: string, r: HeadInfo): string {
  const t = escapeAttr(r.title);
  const d = escapeAttr(r.description);
  return html
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_m, a, b) => `${a}${d}${b}`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => `${a}${t}${b}`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => `${a}${d}${b}`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, (_m, a, b) => `${a}${r.url}${b}`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_m, a, b) => `${a}${t}${b}`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_m, a, b) => `${a}${d}${b}`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_m, a, b) => `${a}${r.url}${b}`);
}

type NewsArticle = {
  id: string;
  date: string;
  title: string;
  summary: string;
  content: string[];
  categoryZh?: string;
  cover?: string | null;
};

// build 時從線上 API 取得最新消息（失敗就回傳 null，只略過文章頁，不影響其他頁面）
async function fetchNews(): Promise<NewsArticle[] | null> {
  const url = process.env.BEAT_NEWS_URL || `${SITE}/api/news`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: any = await res.json();
    if (data?.status !== 'ok' || !Array.isArray(data.articles)) throw new Error(`status ${data?.status}`);
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    // 排程中（日期在今天之後）的文章不預先輸出，到當天才公開
    return (data.articles as NewsArticle[]).filter((a) => a && a.id && a.title && String(a.date || '').slice(0, 10) <= today);
  } catch (err) {
    console.warn('[beat-prerender] 無法取得最新消息，略過文章頁：', err);
    return null;
  }
}

type QA = [string, string];
const faqLd = (pairs: QA[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pairs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
const ldScript = (x: unknown) => `    <script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`;

// 文章裡「Q：… / A：…」的問答，轉成 FAQ 結構化資料（文字與頁面顯示的一致）
function articleFaq(a: NewsArticle): QA[] {
  const lines = (a.content || []).map((p) => String(p).trim());
  const pairs: QA[] = [];
  for (let i = 0; i < lines.length - 1; i++) {
    const q = lines[i].match(/^Q\s*[：:]\s*(.+)$/i);
    const ans = lines[i + 1].match(/^A\s*[：:]\s*(.+)$/i);
    if (q && ans) {
      pairs.push([q[1], ans[1]]);
      i++;
    }
  }
  return pairs;
}

type LegalDoc = { titleZh?: string; updated?: string; paragraphsZh?: string[] };

// build 時取得法律文件（失敗就用網站內建的文字，不影響其他頁面）
async function fetchLegal(): Promise<Record<string, LegalDoc>> {
  try {
    const res = await fetch(process.env.BEAT_LEGAL_URL || `${SITE}/api/legal`, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: any = await res.json();
    return data?.docs && typeof data.docs === 'object' ? data.docs : {};
  } catch (err) {
    console.warn('[beat-prerender] 無法取得法律文件，改用內建文字：', err);
    return {};
  }
}

const LEGAL_PAGES = [
  { type: 'privacy', file: 'privacy.html', title: '隱私權保護政策', fallback: '比忒科技隱私權政策：說明我們蒐集哪些個人資料、使用目的、保護方式，以及您可以行使的權利。' },
  { type: 'terms', file: 'terms.html', title: '平台服務條款', fallback: '比忒科技平台服務條款：使用官網、BEAT PASS 與其他數位服務時，雙方的權利與義務。' },
  // 場館（合作夥伴）端：內容在 src/data/venueLegal.ts
  { type: 'venue-policy', file: 'venue-policy.html', title: '商家後台使用政策', fallback: 'BEAT PASS 商家後台使用政策（場館合作契約附件四）：合作場館使用商家後台的帳號管理、會員資料使用、禁止行為與資料事故處理規範。' },
  { type: 'venue-privacy', file: 'venue-privacy.html', title: '合作夥伴個人資料告知事項', fallback: '比忒科技對合作場館負責人、授權代表、聯絡人員、商家後台使用人員及收款人的個人資料告知事項：蒐集目的、資料類別、利用期間、利用對象與您的權利。' },
] as const;

const articleUrl = (a: NewsArticle) => `${SITE}/news/${encodeURIComponent(a.id)}`;

function articleDescription(a: NewsArticle): string {
  const s = (a.summary || '').trim();
  const text = s.length >= 20 ? s : (a.content || []).join('').trim();
  return text.length > 120 ? `${text.slice(0, 118)}…` : text;
}

// 把文章資料嵌入頁面，瀏覽器載入時可直接顯示，不必等 API
const newsDataScript = (news: NewsArticle[]) =>
  `<script>window.__BEAT_NEWS__=${JSON.stringify(news).replace(/</g, '\\u003c')}</script>`;

// build 完成後，把每個頁面預先輸出成靜態 HTML（about.html → /about）。
// 任何一步失敗都只會略過預先輸出，網站照常以原本的方式運作，不會讓部署失敗。
function prerenderPages(): Plugin {
  let root = process.cwd();
  let outDir = 'dist';
  return {
    name: 'beat-prerender-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const ssrOut = path.resolve(root, '.beat-prerender-ssr');
      try {
        await build({
          configFile: false,
          root,
          logLevel: 'warn',
          plugins: [react()],
          build: { ssr: 'src/entry-prerender.tsx', outDir: ssrOut, emptyOutDir: true, copyPublicDir: false },
        });
        const entry = (await fs.readdir(ssrOut)).find((f) => /^entry-prerender\.(m?js)$/.test(f));
        if (!entry) throw new Error('SSR entry not found');
        const mod = await import(pathToFileURL(path.join(ssrOut, entry)).href);
        const template = await fs.readFile(path.join(outDir, 'index.html'), 'utf8');
        const emptyRoot = '<div id="root"></div>';
        if (!template.includes(emptyRoot)) throw new Error('empty #root not found in index.html');

        const news = await fetchNews();
        const pages = new Map<string, string>();
        for (const r of ROUTES) {
          const appHtml: string = r.page === 'news' && news ? mod.render('news', { news }) : mod.render(r.page);
          if (!appHtml || appHtml.length < 200) throw new Error(`empty render for ${r.page}`);
          const withApp = template.replace(emptyRoot, `<div id="root">${appHtml}</div>`);
          // 首頁的標題與描述沿用 index.html 原本的設定
          let html = r.page === 'home' ? withApp : setHead(withApp, r);
          let ldList: any[] = 'ld' in r && r.ld ? (r.ld as any[]).map((x) => ({ ...x })) : [];
          if (r.page === 'beat-pass' && Array.isArray(mod.BEAT_PASS_FAQS)) {
            const memberQa = (mod.BEAT_PASS_FAQS as { question: string; answer: string }[]).map((f) => [f.question, f.answer] as QA);
            const existing = ldList.find((x) => x['@type'] === 'FAQPage');
            if (existing) existing.mainEntity = [...existing.mainEntity, ...faqLd(memberQa).mainEntity];
            else ldList.push(faqLd(memberQa));
          }
          // 場館常見問答（data/venueFaq.ts）：/venue-system 取代舊的手寫版，首頁（預設「場館」分頁）一併提供
          const venueQa: QA[] = Array.isArray(mod.VENUE_FAQ_PLAIN)
            ? (mod.VENUE_FAQ_PLAIN as { question: string; answer: string }[]).map((f) => [f.question, f.answer] as QA)
            : [];
          if (venueQa.length && r.page === 'venue-system') {
            ldList = ldList.filter((x) => x['@type'] !== 'FAQPage');
            ldList.push(faqLd(venueQa));
          }
          if (venueQa.length && r.page === 'home') ldList.push(faqLd(venueQa));
          if (ldList.length) html = html.replace('</head>', `${ldList.map(ldScript).join('\n')}\n  </head>`);
          if (r.page === 'news' && news) html = html.replace('</body>', `${newsDataScript(news)}\n  </body>`);
          pages.set(r.file, html);
        }
        for (const [file, html] of pages) await fs.writeFile(path.join(outDir, file), html);

        // 有了 404.html，不存在的網址會正確回傳 404（不再全部回 200）
        const notFound = pages
          .get('index.html')!
          .replace(/<meta name="robots"[^>]*>\s*/g, '')
          .replace(/\s*<link rel="canonical"[^>]*>/, '')
          .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
        await fs.writeFile(path.join(outDir, '404.html'), notFound);
        console.log(`[beat-prerender] 已預先輸出 ${pages.size} 個頁面與 404.html`);

        // 法律文件獨立網址（用戶：/privacy、/terms；場館：/venue-policy、/venue-privacy）：內容與原本的法律視窗相同，並加進 sitemap
        try {
          const legalDocs = await fetchLegal();
          const sitemapPath = path.join(outDir, 'sitemap.xml');
          let sitemap = await fs.readFile(sitemapPath, 'utf8');
          for (const lp of LEGAL_PAGES) {
            const doc = legalDocs[lp.type];
            const url = `${SITE}/${lp.type}`;
            const firstText = (doc?.paragraphsZh || []).map((x) => String(x).replace(/^#+\s*/, '').trim()).find((x) => x.length >= 20);
            const description = firstText ? (firstText.length > 120 ? `${firstText.slice(0, 118)}…` : firstText) : lp.fallback;
            const appHtml: string = mod.render('home', { legal: lp.type, legalDocs });
            const html = setHead(template.replace(emptyRoot, `<div id="root">${appHtml}</div>`), {
              title: `${doc?.titleZh || lp.title}｜${SITE_NAME}`,
              description,
              url,
            });
            await fs.writeFile(path.join(outDir, lp.file), html);
            if (!sitemap.includes(`<loc>${url}</loc>`)) {
              sitemap = sitemap.replace('</urlset>', `  <url><loc>${url}</loc>${doc?.updated ? `<lastmod>${doc.updated}</lastmod>` : ''}<priority>0.3</priority></url>\n</urlset>`);
            }
          }
          await fs.writeFile(sitemapPath, sitemap);
          console.log('[beat-prerender] 已輸出 /privacy、/terms、/venue-policy、/venue-privacy');
        } catch (err) {
          console.warn('[beat-prerender] 略過法律文件頁（其他頁面不受影響）：', err);
        }

        // 每篇最新消息各自輸出一頁（news/<id>.html → /news/<id>），並加進 sitemap
        if (news && news.length) {
          try {
            await fs.mkdir(path.join(outDir, 'news'), { recursive: true });
            for (const a of news) {
              const appHtml: string = mod.render('news', { news, articleId: a.id });
              const head: HeadInfo = {
                title: `${a.title}｜BEAT Technology 比忒科技`,
                description: articleDescription(a),
                url: articleUrl(a),
              };
              const ld = {
                '@context': 'https://schema.org',
                '@type': 'NewsArticle',
                headline: a.title,
                description: head.description,
                datePublished: a.date,
                dateModified: a.date,
                inLanguage: 'zh-TW',
                mainEntityOfPage: head.url,
                image: a.cover || `${SITE}/og-image.png`,
                author: { '@id': `${SITE}/#organization` },
                publisher: { '@id': `${SITE}/#organization` },
              };
              const html = setHead(template.replace(emptyRoot, `<div id="root">${appHtml}</div>`), head)
                .replace(/(<meta property="og:type" content=")[^"]*(")/, (_m, x, y) => `${x}article${y}`)
                // 有封面就用文章自己的分享圖
                .replace(/(<meta property="og:image" content=")[^"]*(")/, (_m, x, y) => (a.cover ? `${x}${escapeAttr(a.cover)}${y}` : _m))
                .replace(/(<meta name="twitter:image" content=")[^"]*(")/, (_m, x, y) => (a.cover ? `${x}${escapeAttr(a.cover)}${y}` : _m))
                .replace(/\s*<meta property="og:image:(width|height)" content="[^"]*"\s*\/?>/g, (m) => (a.cover ? '' : m))
                .replace(
                  '</head>',
                  `${[ld, ...(articleFaq(a).length ? [faqLd(articleFaq(a))] : [])].map(ldScript).join('\n')}\n  </head>`
                )
                .replace('</body>', `${newsDataScript(news)}\n  </body>`);
              await fs.writeFile(path.join(outDir, 'news', `${a.id}.html`), html);
            }
            const sitemapPath = path.join(outDir, 'sitemap.xml');
            const sitemap = await fs.readFile(sitemapPath, 'utf8');
            const extra = news
              .map((a) => `  <url><loc>${articleUrl(a)}</loc><lastmod>${a.date}</lastmod><priority>0.6</priority></url>`)
              .join('\n');
            await fs.writeFile(sitemapPath, sitemap.replace('</urlset>', `${extra}\n</urlset>`));
            console.log(`[beat-prerender] 已預先輸出 ${news.length} 篇最新消息文章，並加入 sitemap`);
          } catch (err) {
            console.warn('[beat-prerender] 略過最新消息文章頁（其他頁面不受影響）：', err);
          }
        }
      } catch (err) {
        console.warn('[beat-prerender] 略過預先輸出（網站仍可正常運作）：', err);
      } finally {
        await fs.rm(ssrOut, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), prerenderPages()],
});
