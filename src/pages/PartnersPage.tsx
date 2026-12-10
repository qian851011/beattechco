import React, { useEffect } from 'react';
import { PageId, Language, CollaborationType } from '../types';
import { ArrowRight, Store, Building2, Cpu, Award } from 'lucide-react';

interface PartnersPageProps {
  onNavigate: (page: PageId, defaultCollaborationType?: CollaborationType) => void;
  language: Language;
}

export const PartnersPage: React.FC<PartnersPageProps> = ({ onNavigate, language }) => {
  const isEn = language === 'en';

  // 從頁尾連結進來（/partners#brand 等）時，自動捲到對應區塊
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141413] pt-24 pb-20">
      {/* PARTNERS HERO */}
      <section className="border-b border-[#E5E5DF] pb-12 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#FF9F1C] font-semibold uppercase tracking-wider">
              <span>PARTNERSHIP NETWORK</span>
              <span className="text-[#C4C4BC]">/</span>
              <span>{isEn ? 'Partnership Network' : '合作夥伴'}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#141413] tracking-tight leading-tight">
              Build With BEAT.
              <span className="block text-2xl sm:text-3xl font-medium text-[#5C5C58] mt-2">
                {isEn ? 'Work with BEAT.' : '與 BEAT 合作'}
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#6C6C66] leading-relaxed pt-2">
              {isEn
                ? 'We work with four kinds of partners: sports venues, brands, companies, and anyone who needs software built. Pick the one that fits you below.'
                : '我們和四種夥伴合作：運動場館、品牌、企業，以及有軟體與系統需求的公司或個人。找到適合你的那一種，直接聯絡我們。'}
            </p>
          </div>
        </div>
      </section>

      {/* 3 CORE PARTNER TRACKS */}
      <section className="py-12 sm:py-20 border-b border-[#E5E5DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* TRACK 1: VENUE PARTNERSHIP */}
          <div id="venue" className="scroll-mt-28 p-8 sm:p-12 bg-white border border-[#E5E5DF] shadow-sm relative">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#FF9F1C] font-semibold uppercase tracking-wider mb-2">
              <Store className="w-4 h-4 text-[#FF9F1C]" />
              <span>VENUE PARTNERSHIP</span>
              <span className="text-[#C4C4BC]">·</span>
              <span>{isEn ? 'Sports Venue Network' : '運動場館合作'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] mb-2">
              {isEn ? 'For sports venues' : '給運動場館'}
            </h2>
            <p className="text-xs sm:text-sm text-[#6C6C66] max-w-2xl leading-relaxed mb-8">
              {isEn
                ? 'When BEAT PASS members find your venue, it is the start of changing how people move. Join us and let’s get better together.'
                : 'BEAT PASS 會員找到你的場館，這將是改變運動生態的開始，加入我們，一起變得更好。'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 text-xs text-[#4A4A46]">
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'New visitors' : '新客人'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Members who want to try different workouts can find and book your venue.' : '想嘗試不同運動的會員，可以找到並預約你的場館。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'QR check-in' : 'QR Code 入場'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Scan the member’s phone at the front desk. No paper sign-in.' : '櫃檯掃會員手機上的 QR Code，不用紙本簽到。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Venue listing' : '場館介紹'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Your venue gets a listing in BEAT PASS and on our websites.' : '場館會有自己的介紹，出現在 BEAT PASS 和我們的網站上。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Venue backend' : '場館後台'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'See BEAT PASS check-ins and bookings in BEAT Partner Portal.' : '在 BEAT Partner Portal 查看 BEAT PASS 會員的入場與預約紀錄。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Joint events' : '一起辦活動'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Join trial classes and fitness challenges we run from time to time.' : '參加我們不定期舉辦的體驗課與運動挑戰。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Clear terms' : '條件寫清楚'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Fees, capacity, and settlement are set out in a written venue contract.' : '費用、名額與結算方式，都寫在場館合作契約裡。'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('contact', 'BEAT PASS 場館合作')}
              className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-bold uppercase tracking-wider text-[#141413] bg-[#FF9F1C] hover:bg-[#F08C00] active:scale-[0.97] hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer shadow-xs hover:shadow-lg hover:shadow-[#FF9F1C]/35 select-none touch-manipulation"
            >
              <span>{isEn ? 'Inquire Venue Partnership' : '場館合作洽詢'}</span>
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
            </button>
            <a
              href="/venue-system#plans"
              onClick={(e) => { e.preventDefault(); onNavigate('venue-system'); }}
              className="inline-block py-2 text-xs sm:text-sm font-bold text-[#141413] underline underline-offset-4 decoration-[#FF9F1C] hover:text-[#FF9F1C] transition-colors"
            >
              {isEn ? 'See plans, revenue share & terms' : '看合作方案、分潤與合約重點'}
            </a>
            </div>
          </div>

          {/* TRACK 2: BRAND PARTNERSHIP */}
          <div id="brand" className="scroll-mt-28 p-8 sm:p-12 bg-white border border-[#E5E5DF] shadow-sm relative">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#5C5C58] font-semibold uppercase tracking-wider mb-2">
              <Award className="w-4 h-4 text-[#5C5C58]" />
              <span>BRAND PARTNERSHIP</span>
              <span className="text-[#C4C4BC]">·</span>
              <span>{isEn ? 'Brand Partnership' : '品牌合作'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] mb-2">
              {isEn ? 'For sports and lifestyle brands' : '給運動與生活品牌'}
            </h2>
            <p className="text-xs sm:text-sm text-[#6C6C66] max-w-2xl leading-relaxed mb-8">
              {isEn
                ? 'If your brand makes sportswear, gear, nutrition or lifestyle products and wants to reach people who exercise regularly, we would like to talk.'
                : '如果你的品牌做運動服飾、裝備、營養補給或生活用品，想接觸有運動習慣的人，歡迎跟我們聊。'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 text-xs text-[#4A4A46]">
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Reach members' : '接觸會員'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Reach people who already exercise regularly.' : '接觸到本來就有固定運動習慣的人。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Events' : '活動合作'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Trial events and pop-ups, run together.' : '體驗活動、快閃，一起辦起來。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Co-branded products' : '聯名商品'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Develop co-branded products with BEAT.' : '和 BEAT 一起開發聯名商品。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Sell in the BEAT online shop' : '上架 BEAT 商店'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Sell your products in the BEAT online shop.' : '在 BEAT 線上商店販售你的商品。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Content' : '內容合作'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Interviews and articles on our websites and social channels.' : '在我們的網站與社群做專訪或文章。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Brand exposure' : '品牌曝光'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Send traffic from BEAT to your brand’s websites and turn it into your own members.' : '導流到你們品牌相關網站的連結，成為你的會員。'}
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('contact', '品牌合作')}
              className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-bold uppercase tracking-wider text-[#141413] bg-[#FF9F1C] hover:bg-[#F08C00] active:scale-[0.97] hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer shadow-xs hover:shadow-lg hover:shadow-[#FF9F1C]/35 select-none touch-manipulation"
            >
              <span>{isEn ? 'Inquire Brand Partnership' : '品牌合作洽詢'}</span>
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
            </button>
          </div>

          {/* TRACK 3: CORPORATE WELLNESS */}
          <div id="wellness" className="scroll-mt-28 p-8 sm:p-12 bg-white border border-[#E5E5DF] shadow-sm relative">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#5C5C58] font-semibold uppercase tracking-wider mb-2">
              <Building2 className="w-4 h-4 text-[#5C5C58]" />
              <span>CORPORATE WELLNESS</span>
              <span className="text-[#C4C4BC]">·</span>
              <span>{isEn ? 'Corporate Wellness' : '企業健康方案'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] mb-2">
              {isEn ? 'For companies that care about their people' : '給想照顧員工的企業'}
            </h2>
            <p className="text-xs sm:text-sm text-[#6C6C66] max-w-2xl leading-relaxed mb-8">
              {isEn
                ? 'If your company wants to get employees moving, BEAT PASS can serve as an employee fitness benefit. Let’s talk.'
                : '如果你的公司想讓員工動起來，可以用 BEAT PASS 作為員工運動福利，歡迎跟我們聊。'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 text-xs text-[#4A4A46]">
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Employee fitness benefit' : '員工運動福利'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'BEAT PASS memberships as an employee fitness benefit.' : '以 BEAT PASS 會員作為員工運動福利。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'One card, many sports' : '一張卡，多種運動'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Employees use one digital member card to train at different venues.' : '員工用同一張數位會員卡，到不同場館上課、運動。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Employees choose' : '員工自己選'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Everyone picks what they like and when, instead of one fixed activity for all.' : '每個人依自己的時間與喜好選運動，不用大家統一。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Company activities' : '企業運動活動'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Trial classes and wellness events for your company, planned together.' : '公司的運動體驗課、健康活動，可以和我們一起規劃。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Planned around your needs' : '依需求規劃'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Plans are discussed by headcount and needs; details and pricing are provided after we talk.' : '依公司人數與需求討論方案，洽談後再提供內容與報價。'}
                </div>
              </div>
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Start with a chat' : '先聊需求'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Not sure how to begin? Tell us about your company first.' : '不確定怎麼做也沒關係，先告訴我們公司的狀況。'}
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('contact', '企業合作')}
              className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-bold uppercase tracking-wider text-[#141413] bg-[#FF9F1C] hover:bg-[#F08C00] active:scale-[0.97] hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer shadow-xs hover:shadow-lg hover:shadow-[#FF9F1C]/35 select-none touch-manipulation"
            >
              <span>{isEn ? 'Inquire Corporate Wellness' : '企業健康方案洽詢'}</span>
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
            </button>
          </div>

          {/* TRACK 4: TECHNOLOGY PARTNERSHIP */}
          <div id="tech" className="scroll-mt-28 p-8 sm:p-12 bg-white border border-[#E5E5DF] shadow-sm relative">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-[#5C5C58] font-semibold uppercase tracking-wider mb-2">
              <Cpu className="w-4 h-4 text-[#5C5C58]" />
              <span>TECHNOLOGY PARTNERSHIP</span>
              <span className="text-[#C4C4BC]">·</span>
              <span>{isEn ? 'Enterprise Technology Partnership' : '企業技術合作'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] mb-2">
              {isEn ? 'Tech Project Collaboration' : '技術需求合作'}
            </h2>
            <p className="text-xs sm:text-sm text-[#6C6C66] max-w-2xl leading-relaxed mb-8">
              {isEn
                ? 'If you need any software to improve your daily life, or want to change how we live together, we would love to hear from you.'
                : '如果你需要任何科技軟體來改變、優化你的生活，或是我們可以一起改變生活型態，也歡迎與我們聯絡。'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 text-xs text-[#4A4A46]">
              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Websites & web systems' : '網站與網頁系統'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Company sites, campaign pages, member and order systems, built from design to launch.' : '公司官網、活動頁，以及會員、訂單等網頁系統，從設計做到上線。'}
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'App development' : 'App 開發'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Mobile and cross-platform apps. Our own BEAT PASS member app is built and run this way.' : '手機與跨平台 App。我們自己的 BEAT PASS 會員 App，就是這樣開發與維運的。'}
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Backends & internal tools' : '後台與內部系統'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Admin consoles, reports, permissions and data management that put your internal work online.' : '管理後台、報表、權限與資料管理，把內部作業搬到線上。'}
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'System integration' : '系統串接'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Connect your existing systems and third-party services so data does not need to be entered twice.' : '串接現有系統與第三方服務，讓資料不用重複輸入。'}
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'Going digital' : '流程數位化'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Turn paper forms, spreadsheets and manual steps into simple online workflows.' : '把紙本表單、手動整理與人工作業，改成簡單好用的線上流程。'}
                </div>
              </div>

              <div className="p-4 bg-[#FAF9F6] border border-[#E5E5DF]">
                <div className="font-bold text-[#141413] mb-1">
                  {isEn ? 'From idea to launch' : '從想法到上線'}
                </div>
                <div className="text-[#6C6C66]">
                  {isEn ? 'Still just an idea? Start by telling us the need. We help define the scope, build it, and keep it running after launch.' : '還只是個想法也可以。先告訴我們需求，我們協助釐清範圍、開發，並在上線後持續維運。'}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#6C6C66] leading-relaxed mb-8">
              {isEn
                ? 'For reference: the BEAT PASS member app, the BEAT Partner Portal venue backend and our websites are all built and run by us.'
                : '參考：BEAT PASS 會員 App、場館後台 BEAT Partner Portal 與官方網站，都是我們自己開發與維運。'}
            </p>

            <button
              onClick={() => onNavigate('contact', '技術合作')}
              className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 text-sm font-bold uppercase tracking-wider text-[#141413] bg-[#FF9F1C] hover:bg-[#F08C00] active:scale-[0.97] hover:-translate-y-0.5 transition-all duration-200 ease-out cursor-pointer shadow-xs hover:shadow-lg hover:shadow-[#FF9F1C]/35 select-none touch-manipulation"
            >
              <span>{isEn ? 'Inquire Tech Collaboration' : '技術合作洽詢'}</span>
              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white transition-transform duration-200 ease-out group-hover:translate-x-1.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
