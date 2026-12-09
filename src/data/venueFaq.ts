// 合作場館常見問答（來源：常見問題FAQ_合作場館.docx，加上 2026-12-09 確認的蜜月期說明）。只有 Q 與 A。
// 頁面（FaqAccordion）與搜尋引擎用的 FAQ 結構化資料都讀這一份；英文版（_EN）與中文版逐題對應、順序相同。

export type FaqInline = string | { b: string };
export type FaqBlock =
  | { t: 'p'; c: FaqInline[] }
  | { t: 'ul'; items: FaqInline[][] }
  | { t: 'ol'; items: FaqInline[][] }
  | { t: 'table'; head: string[]; rows: string[][] };
export interface FaqItem {
  cat: string; // 大類 id
  n: number; // 原檔的題號（答案裡的「見 Q3」會用到，所以保留原編號）
  q: string;
  a: FaqBlock[];
}
export interface FaqCategory {
  id: string;
  label: string;
}
export type VenueFaq = FaqItem;

// 大類（左邊的分類）。名稱依原檔的標題；原檔缺「二」的標題，暫用「課程、結算與撥款」，請確認或改名。
export const VENUE_FAQ_CATEGORIES: FaqCategory[] = [{ id: "cooperation", label: "合作方式" }, { id: "settlement", label: "課程、結算與撥款" }, { id: "entry", label: "入場、名額與冒用" }, { id: "account", label: "個資與後台" }, { id: "termination", label: "不可抗力、終止" }];
export const VENUE_FAQ_CATEGORIES_EN: FaqCategory[] = [{ id: "cooperation", label: "How the partnership works" }, { id: "settlement", label: "Classes, settlement & payouts" }, { id: "entry", label: "Entry, capacity & misuse" }, { id: "account", label: "Personal data & portal" }, { id: "termination", label: "Force majeure & termination" }];

export const VENUE_FAQS: FaqItem[] = [
  {
    "cat": "cooperation",
    "n": 1,
    "q": "加入 BEAT PASS 後，會員可以在我的場館做什麼？",
    "a": [
      {
        "t": "p",
        "c": [
          "會員持「Space Pass 會員卡」可使用您在系統標示的指定空間；會員卡不包含團體課、私人教練課及其他額外服務。會員要上課時，可用上課服務的點數、堂課券預約，或以您給予的會員折扣價付費。（合約第一條第二項、第五條第二項第 2 款）"
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 2,
    "q": "可以向會員另外收入場費或場地費嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不行。會員參加課程時，您僅能收取課程費用，不得另收入場費、場地使用費或類似名目費用；以點數或堂課券預約者，不得再另外收費，也不得要求會員以現金換回點數或堂課券。"
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 3,
    "q": "系統費用多少？A、B 方案差在哪？",
    "a": [
      {
        "t": "p",
        "c": [
          "兩方案的系統功能完全相同（課程與票券上架、會員私訊、即時人流顯示、QR Code 掃碼入場、跨館入場、月結對帳單）。主要差別："
        ]
      },
      {
        "t": "table",
        "head": [
          "項目",
          "A 方案（流量合作）",
          "B 方案（系統營運合作）"
        ],
        "rows": [
          [
            "系統費用",
            "免費",
            "固定 499 元／月（含稅）；年繳 5,988 元"
          ],
          [
            "合約",
            "月約，可隨時升級 B",
            "月繳或年繳，可隨時終止"
          ],
          [
            "點數、堂課券抽成（未稅）",
            "6%",
            "低於 6%（雙方議定）"
          ],
          [
            "報表匯出",
            "需申請，3 個工作天內寄出",
            "後台隨時自行匯出"
          ],
          [
            "客服回覆",
            "24 小時內",
            "2 小時內"
          ],
          [
            "預約取消收益保障",
            "無",
            "有（場館得該堂課程價值 35%）"
          ],
          [
            "電商分潤",
            "無",
            "1%～5%"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "曝光次數、帳號數、據點數等其他細節見合約附件一（A 方案）或附件二（B 方案）。A、B 方案適用同一份合約（共通主約＋方案附件），線上申請時勾選方案即可；之後升級或降級只要在後台申請，不用重新簽約（合約第二條第四、五項）。"
        ]
      },
      {
        "t": "p",
        "c": [
          "B 方案可隨時終止，不收違約金，於當月計費期間屆滿時生效；但創始場館蜜月期間不能隨時終止，見下一題。月繳當月費用不退；年繳當月費用不退，剩餘完整月份按每月 499 元退還；退款的信用卡或轉帳金流費用，在蜜月期內申請者由場館負擔，蜜月期結束後申請者由平台負擔。B 方案也可以隨時降級為 A，自申請之次月 1 日起適用 A，費用比照上述方式處理。（合約第二條第五項、附件二第七點）"
        ]
      },
      {
        "t": "p",
        "c": [
          "B 方案扣款失敗時，請於收到通知後 7 日內更新；逾期未繳清，平台可暫停後台與收客功能至結清為止，暫停期間已完成預約的會員仍須接待。（合約附件二第三點）"
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 4,
    "q": "什麼是創始場館蜜月期？",
    "a": [
      {
        "t": "p",
        "c": [
          "只有 ",
          {
            "b": "B 方案選擇年繳"
          },
          "的場館，在首個年繳年度內可享蜜月期，且限定前 150 間（北、中、南各前 50 間）；A 方案及 B 方案月繳不適用（蜜月期僅限首年採年繳）。蜜月期內平台免收平台服務費：會員卡分潤以未稅實收淨額 100% 取代 80%（金流手續費由平台負擔）；點數及堂課券抽成以 0% 計算（金流及轉帳手續費由平台負擔）。蜜月期長度由業務於簽約時填寫，且不超過首個年繳年度；中途終止時，已享有的優惠不會被追回。（合約附件二第四點）"
        ]
      },
      {
        "t": "p",
        "c": [
          {
            "b": "蜜月期間不能隨時終止。"
          },
          " 要等到蜜月期到期前 15 天才可以提出終止，依規定退費；平台會在蜜月期到期前 15 天以電子郵件通知您。沒有提出終止的，蜜月期結束後依規定開始收款。"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 7,
    "q": "每堂課要幾點，誰決定？",
    "a": [
      {
        "t": "p",
        "c": [
          "由您在後台設定（1 點＝新臺幣 10 元換算），並由平台在 App 課程頁面公告；調整時須於生效 7 日前公告，且不適用於調整前已完成的預約。（合約第三條第二項第 7 款）"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 8,
    "q": "會員取消課程或沒到，我拿得到錢嗎？",
    "a": [
      {
        "t": "table",
        "head": [
          "情形",
          "處理"
        ],
        "rows": [
          [
            "會員於免費取消期限前取消（團體課及私人教練課均為開課前 3 小時）",
            "不結算，點數或堂課券全數返還會員"
          ],
          [
            "場館取消課程，或因可歸責於場館之事由未能上課",
            "不結算，全數返還會員"
          ],
          [
            "A 方案：會員逾期取消或未到",
            "不結算，全數返還會員（A 方案不適用預約取消收益保障）"
          ],
          [
            "B 方案：會員逾期取消或未到，且您選擇「全額返還」",
            "不結算，全數返還會員"
          ],
          [
            "B 方案：會員逾期取消或未到，且您選擇「不返還」",
            "場館取得該堂課程價值的 35%"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "B 方案場館須在課程頁面事先公告逾期取消規則，未公告視為同意全額返還。"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 10,
    "q": "什麼時候撥款？",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            {
              "b": "每月 1 日結算"
            },
            "前一個月的應付金額（會員卡分潤、點數及堂課券結算等），列在後台。"
          ],
          [
            {
              "b": "每月 10 日前，由場館在後台申請撥款"
            },
            "；平台收到申請後 ",
            {
              "b": "1 至 10 個工作天內"
            },
            "撥款。"
          ],
          [
            {
              "b": "最低申請金額 500 元"
            },
            "；未達 500 元或當月沒有申請，款項累積到下個月再申請，不計利息。"
          ],
          [
            "所有撥款金額（會員卡、點數、堂課券、電商分潤）一律以",
            {
              "b": "未稅金額"
            },
            "計算；會開統一發票的場館，平台另加 5% 營業稅一起撥付，免用統一發票商號及個人不另加稅。"
          ],
          [
            "撥款以平台已實際收到金流業者撥付的款項為限；金流業者遲延時，平台會通知您，並於收到款項後 7 個銀行營業日內撥付。可歸責於平台的遲延不適用此順延。"
          ],
          [
            "匯款手續費（含跨行轉帳費）：A 方案由場館負擔，自撥款金額中扣除並列明；B 方案由平台負擔。"
          ]
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 11,
    "q": "已經撥給我的錢，會員之後退費，會被扣回嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不會。撥款後才發生的會員退款（會員卡、上課服務、堂課券都一樣），一律由平台全額吸收，不向場館扣回；但場館有不實核銷或冒用情形者，平台得扣回該部分款項。"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 12,
    "q": "發票怎麼開？",
    "a": [
      {
        "t": "p",
        "c": [
          "會員款項由平台收取並開立發票予消費者。會開統一發票的場館，以結算金額（未稅）為銷售額另加 5% 營業稅開立三聯式統一發票予平台，平台連同稅額一起撥付（例如結算 537 元，發票 537＋稅 27，平台撥付 564 元，A 方案再扣匯費）；免用統一發票商號提供蓋店章的收據；個人或未辦營業登記者出具簽名領據，平台依法辦理扣繳及扣取健保補充保費。"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 13,
    "q": "「單次折算價」是什麼？可以隨時改嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "單次折算價是您填在附件三的單次入場價格，用於會員辦理會員卡退費時計算已使用價值，不得高於您對外公告的單次入場價。調整須於生效 30 日前通知平台，且不適用於調整前已售出的會籍。"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 14,
    "q": "幫忙推廣商城商品有分潤嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "僅 B 方案適用，A 方案沒有電商分潤。平台商城開放場館推廣功能後（開放前 30 日通知），B 方案場館於使用您的推薦碼、選擇在您場館取貨等情形，依附件二第六點取得訂單實收金額（未稅）1%～5% 的推廣分潤，無須負擔庫存與物流。以推薦碼推薦時，須告知顧客您可獲得分潤，不得為不實宣傳。"
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 15,
    "q": "會員怎麼報到？可以人工補登嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "會員出示 App 動態 QR Code，由您掃描核銷，以系統回傳結果為準。每位會員每日限在您場館核銷 1 次、全平台每日最多 3 家，由系統控管。核銷失敗時，請先讓會員進場，再於後台提出補登申請並說明原因；平台與您核對無誤後完成補登，該次入場照常結算，並以電子郵件通知您結果（可能原因：該會員今日已在您場館核銷過，或今日已用滿 3 家）；請記錄時間、錯誤訊息及必要識別資訊，不得自行承諾會員退款或修改結算。"
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 16,
    "q": "會員名額一定要開多少？",
    "a": [
      {
        "t": "p",
        "c": [
          "不用。您在附件三填寫的最大容留人數，是系統控管安全上限用的，不代表要全部開放。開放哪些指定空間、時段及多少會員名額，由您在後台自行設定，只要不超過最大容留人數即可；調整後，已完成預約的會員仍須接待。關閉連續逾 7 日者須事先通知平台。場館整體在場人數符合法定容留人數，仍由場館負責。（合約第五條第二項第 5 款）"
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 17,
    "q": "一定要核對會員身分嗎？發現冒用怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "是。報到或上課時須核對 App 顯示的姓名及照片；有疑義可請會員出示證件，拒絕者可拒絕入場。發現非本人使用時應拒絕入場，並於 24 小時內以電子郵件檢附紀錄（如時間、現場照片或說明）通報。平台向該會員收取冒用費用後，將相當於您單次入場公告價或課程公告價的金額撥付給您。"
        ]
      },
      {
        "t": "p",
        "c": [
          {
            "b": "未核對的後果："
          },
          " 未核對致非本人入場或上課者，該次不計入有效進場、不列入分潤，損失由場館自行負擔，平台另向會員收取的冒用費用也不撥付給您。 "
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 18,
    "q": "會員在場館鬧事或違規，可以拒絕他嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以要求其離場並拒絕日後入場，但須於發生後 12 小時內通知平台；平台確認後可註記違規或終止該會員權限。"
        ]
      }
    ]
  },
  {
    "cat": "account",
    "n": 19,
    "q": "後台帳號可以共用嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不行。每一帳號限一人使用；請指定一名主帳號管理人開設及停用員工子帳號，員工離職或調職須於 3 日內停用或調整權限，建議開啟兩步驟驗證。"
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 20,
    "q": "颱風、停電、政府命令停業怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "請於知悉後 24 小時內透過後台關閉或調降會員名額，並以電子郵件通知平台事由及預估期間；平台會暫停預約並通知會員。不可抗力期間雙方均不負違約責任，B 方案場館全部無法營業期間的系統月費按日數比例免收（向平台申請，以平台電子郵件通知為準）。持續逾 30 日者，任一方可通知終止。"
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 21,
    "q": "合約多久？要怎麼終止？",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            {
              "b": "A 方案："
            },
            " 月約，期滿自動續約；場館可隨時通知終止，於當月屆滿時生效，不收任何費用。平台終止須 60 日前通知。"
          ],
          [
            {
              "b": "B 方案："
            },
            " 月繳或年繳，期滿自動續期；場館可隨時終止，不收違約金（費用處理見 Q3）；創始場館蜜月期間例外，要等到蜜月期到期前 15 天才可提出終止（見 Q4）。平台終止須 60 日前通知，年繳按日數比例退費。"
          ],
          [
            "終止後，平台結算全部應付金額，場館申請撥款不受 500 元最低金額限制；終止前已完成預約的會員仍須接待。"
          ]
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 22,
    "q": "平台要改後台政策或個資告知事項，會通知嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "會。附件一、附件二、附件四、附件五修訂須於生效 30 日前通知；內容對場館不利者，場館可依合約終止。"
        ]
      }
    ]
  }
];

export const VENUE_FAQS_EN: FaqItem[] = [
  {
    "cat": "cooperation",
    "n": 1,
    "q": "What can members do at my venue after I join BEAT PASS?",
    "a": [
      {
        "t": "p",
        "c": [
          "Members holding a “Space Pass” membership card can use the designated areas you mark in the system. The card does not include group classes, private coaching or other extra services. To take a class, members can book with Class Service points or class vouchers, or pay at the member discount price you offer. (Contract Art. 1(2), Art. 5(2)(ii))"
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 2,
    "q": "Can I charge members an extra entry or facility fee?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. When members join a class you may only charge the class fee. You may not add an entry fee, facility fee or anything similar. If a member books with points or a class voucher, you may not charge anything on top, and you may not ask members to exchange points or vouchers back for cash."
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 3,
    "q": "What does the system cost? How do Plans A and B differ?",
    "a": [
      {
        "t": "p",
        "c": [
          "Both plans have exactly the same system features (listing classes and vouchers, member messaging, live occupancy display, QR-code check-in, cross-venue entry and a monthly statement). The main differences are:"
        ]
      },
      {
        "t": "table",
        "head": [
          "Item",
          "Plan A (Traffic Partnership)",
          "Plan B (System & Operations Partnership)"
        ],
        "rows": [
          [
            "System fee",
            "Free",
            "Fixed NT$499 per month (tax included); NT$5,988 if paid annually"
          ],
          [
            "Contract",
            "Month-to-month; upgrade to B any time",
            "Monthly or annual billing; terminate any time"
          ],
          [
            "Commission on points and class vouchers (before tax)",
            "6%",
            "Below 6% (agreed by both sides)"
          ],
          [
            "Report export",
            "By request, sent within 3 working days",
            "Export yourself from the portal any time"
          ],
          [
            "Support response",
            "Within 24 hours",
            "Within 2 hours"
          ],
          [
            "Cancellation income protection",
            "None",
            "Yes (the venue receives 35% of the class value)"
          ],
          [
            "Shop revenue share",
            "None",
            "1%–5%"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "Other details such as exposure counts, number of accounts and number of locations are in Schedule 1 (Plan A) or Schedule 2 (Plan B) of the contract. Plans A and B use the same contract (a common master agreement plus a plan schedule); you just tick your plan when applying online. Upgrading or downgrading later only needs a request in the portal, with no new contract (Contract Art. 2(4) and (5))."
        ]
      },
      {
        "t": "p",
        "c": [
          "Plan B can be terminated at any time with no penalty, effective at the end of the current billing period; during the founding-venue honeymoon period, however, it cannot be terminated at any time (see the next question). With monthly billing, the current month’s fee is not refunded. With annual billing, the current month’s fee is not refunded and the remaining full months are refunded at NT$499 per month. Card or transfer fees on a refund are paid by the venue if the request is made during the honeymoon period, and by the Platform if it is made after the honeymoon period ends. You can also downgrade Plan B to Plan A at any time; Plan A applies from the 1st of the month after your request, and fees are handled in the same way as above. (Contract Art. 2(5), Schedule 2 item 7)"
        ]
      },
      {
        "t": "p",
        "c": [
          "If a Plan B payment fails, please update your payment details within 7 days of the notice. If it is still unpaid after that, the Platform may suspend your portal and customer-booking functions until it is settled. Members who already booked during the suspension must still be served. (Contract Schedule 2 item 3)"
        ]
      }
    ]
  },
  {
    "cat": "cooperation",
    "n": 4,
    "q": "What is the founding-venue honeymoon period?",
    "a": [
      {
        "t": "p",
        "c": [
          "Only venues that choose ",
          {
            "b": "annual billing on Plan B"
          },
          " can get the honeymoon period, during the first annual contract year, and it is limited to the first 150 venues (the first 50 each in northern, central and southern Taiwan). Plan A and monthly-billed Plan B are not eligible (the honeymoon period is only for a first year on annual billing). During the honeymoon period the Platform waives its platform service fee: membership-card revenue share is calculated at 100% of net received revenue before tax instead of 80% (payment-processing fees are paid by the Platform), and commission on points and class vouchers is 0% (payment and transfer fees are paid by the Platform). The length of the honeymoon period is filled in by our sales representative when you sign and does not exceed the first annual contract year. If the contract is ended partway, benefits already enjoyed are not recovered. (Contract Schedule 2 item 4)"
        ]
      },
      {
        "t": "p",
        "c": [
          {
            "b": "The contract cannot be terminated at any time during the honeymoon period."
          },
          " You can only request termination from 15 days before the honeymoon period ends, and a refund is made under the contract terms. The Platform emails you 15 days before the honeymoon period ends. If you do not request termination, billing starts under the contract terms once the honeymoon period ends."
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 7,
    "q": "How many points does a class cost, and who decides?",
    "a": [
      {
        "t": "p",
        "c": [
          "You set it in the portal (1 point = NT$10), and the Platform announces it on the class page in the app. Changes must be announced 7 days before they take effect and do not apply to bookings completed before the change. (Contract Art. 3(2)(vii))"
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 8,
    "q": "If a member cancels a class or doesn’t show up, do I still get paid?",
    "a": [
      {
        "t": "table",
        "head": [
          "Situation",
          "Treatment"
        ],
        "rows": [
          [
            "Member cancels before the free-cancellation deadline (3 hours before start for both group and private classes)",
            "Not settled; points or class vouchers are returned to the member in full"
          ],
          [
            "Venue cancels the class, or the class cannot take place for reasons attributable to the venue",
            "Not settled; fully returned to the member"
          ],
          [
            "Plan A: member cancels late or does not show up",
            "Not settled; fully returned to the member (cancellation income protection does not apply to Plan A)"
          ],
          [
            "Plan B: member cancels late or does not show up, and you chose “full return”",
            "Not settled; fully returned to the member"
          ],
          [
            "Plan B: member cancels late or does not show up, and you chose “no return”",
            "The venue receives 35% of the class value"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "Plan B venues must announce their late-cancellation rule on the class page in advance; if none is announced, full return is deemed agreed."
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 10,
    "q": "When do I get paid?",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            {
              "b": "On the 1st of each month"
            },
            ", the Platform settles the previous month’s payable amounts (membership-card revenue share, points and class-voucher settlement, etc.) and lists them in the portal."
          ],
          [
            {
              "b": "By the 10th of each month, the venue requests the payout in the portal"
            },
            "; the Platform pays ",
            {
              "b": "within 1 to 10 working days"
            },
            " after receiving the request."
          ],
          [
            {
              "b": "The minimum request is NT$500."
            },
            " If the amount is below NT$500, or you do not request that month, it carries over to the next month with no interest."
          ],
          [
            "All payout amounts (membership cards, points, class vouchers, shop revenue share) are calculated ",
            {
              "b": "before tax"
            },
            ". Venues that issue uniform invoices receive an additional 5% business tax from the Platform; businesses exempt from uniform invoices and individuals do not receive extra tax."
          ],
          [
            "Payouts are limited to funds the Platform has actually received from the payment provider. If the provider is late, the Platform notifies you and pays within 7 banking days after receiving the funds. This extension does not apply to delays attributable to the Platform."
          ],
          [
            "Transfer fees (including inter-bank fees): paid by the venue on Plan A, deducted from the payout and itemised; paid by the Platform on Plan B."
          ]
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 11,
    "q": "If a member later gets a refund for money already paid to me, will it be clawed back?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. Member refunds that happen after payout (membership cards, Class Service and class vouchers alike) are fully absorbed by the Platform and not deducted from the venue. However, if a venue has made false check-ins or allowed unauthorized use, the Platform may recover that part."
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 12,
    "q": "How do I issue invoices?",
    "a": [
      {
        "t": "p",
        "c": [
          "The Platform collects member payments and issues invoices to consumers. Venues that issue uniform invoices issue a triplicate uniform invoice to the Platform for the settled amount (before tax) plus 5% business tax, and the Platform pays the tax together with the amount (for example, if the settled amount is NT$537, the invoice is 537 + tax 27, and the Platform pays NT$564; on Plan A the transfer fee is then deducted). Businesses exempt from uniform invoices provide a receipt with the shop stamp. Individuals or unregistered businesses provide a signed receipt, and the Platform handles withholding tax and supplementary health-insurance premium as required by law."
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 13,
    "q": "What is the “per-visit equivalent price”? Can I change it any time?",
    "a": [
      {
        "t": "p",
        "c": [
          "The per-visit equivalent price is the single-entry price you enter in Schedule 3. It is used to calculate the used value when a member requests a membership-card refund, and it may not be higher than the single-entry price you publish. Changes must be notified to the Platform 30 days before they take effect and do not apply to memberships sold before the change."
        ]
      }
    ]
  },
  {
    "cat": "settlement",
    "n": 14,
    "q": "Do I earn a share for helping promote shop products?",
    "a": [
      {
        "t": "p",
        "c": [
          "Plan B only; Plan A has no shop revenue share. Once the Platform shop opens the venue promotion feature (30 days’ notice beforehand), Plan B venues earn a promotion share of 1%–5% of the order’s actual received amount (before tax) under Schedule 2 item 6, for example when your referral code is used or the customer chooses pickup at your venue, with no inventory or logistics to handle. When recommending with a referral code, you must tell customers that you can earn a share and may not make false claims."
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 15,
    "q": "How do members check in? Can I add a check-in manually?",
    "a": [
      {
        "t": "p",
        "c": [
          "Members show the dynamic QR code in the app and you scan it; the result returned by the system is final. Each member can check in at your venue once per day and at up to 3 venues per day across the platform, as controlled by the system. If a check-in fails, let the member in first, then submit a manual-entry request in the portal with the reason. Once the Platform and you have confirmed it, the entry is completed, that visit is settled as normal, and we email you the result (possible reasons: the member already checked in at your venue today, or has already used all 3 venues today). Please record the time, the error message and any necessary identifying details, and do not promise members refunds or change settlements yourself."
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 16,
    "q": "Do I have to open a minimum number of member spots?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. The maximum occupancy you enter in Schedule 3 is the safety limit used by the system and does not mean you must open all of it. You set in the portal which designated areas, time slots and how many member spots to open, as long as it does not exceed the maximum occupancy. After you make changes, members who have already booked must still be served. Closing for more than 7 consecutive days requires advance notice to the Platform. The venue remains responsible for keeping total occupancy within the legal limit. (Contract Art. 5(2)(v))"
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 17,
    "q": "Do I have to verify member identity? What if I find unauthorized use?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. At check-in or class, verify the name and photo shown in the app. If in doubt you can ask the member to show ID, and you may refuse entry if they decline. If someone else is using the account, refuse entry and report it by email within 24 hours with a record (such as the time, an on-site photo or a description). After the Platform collects the misuse fee from the member, it pays you an amount equal to your published single-entry price or class price."
        ]
      },
      {
        "t": "p",
        "c": [
          {
            "b": "If you do not verify:"
          },
          " if someone other than the member enters or takes a class because the venue did not verify, that visit does not count as a valid check-in and is excluded from revenue share. The venue bears the loss, and the misuse fee the Platform separately collects from the member is not paid to you either."
        ]
      }
    ]
  },
  {
    "cat": "entry",
    "n": 18,
    "q": "Can I refuse a member who causes trouble or breaks the rules at my venue?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. You can ask them to leave and refuse future entry, but you must notify the Platform within 12 hours of the incident. After confirming, the Platform can record the violation or terminate that member’s access."
        ]
      }
    ]
  },
  {
    "cat": "account",
    "n": 19,
    "q": "Can portal accounts be shared?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. Each account is for one person only. Please designate one main account administrator to create and disable staff sub-accounts. When staff leave or change roles, disable or adjust their access within 3 days. We recommend turning on two-step verification."
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 20,
    "q": "What if there is a typhoon, power outage or government-ordered closure?",
    "a": [
      {
        "t": "p",
        "c": [
          "Within 24 hours of finding out, close or reduce member spots through the portal and email the Platform the reason and expected duration; the Platform will pause bookings and notify members. During force majeure neither side is liable for breach, and for Plan B venues the monthly system fee is waived pro rata for the days the whole venue cannot operate (apply to the Platform; the Platform’s email notice governs). If it continues for more than 30 days, either side can give notice to terminate."
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 21,
    "q": "How long is the contract, and how do I end it?",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            {
              "b": "Plan A:"
            },
            " Month-to-month, renewing automatically at the end of each term. The venue can give notice to terminate at any time, effective at the end of the current month, with no charge. The Platform must give 60 days’ notice to terminate."
          ],
          [
            {
              "b": "Plan B:"
            },
            " Monthly or annual billing, renewing automatically at the end of each term. The venue can terminate at any time with no penalty (for how fees are handled, see Q3), except during the founding-venue honeymoon period, when you can only request termination from 15 days before it ends (see Q4). The Platform must give 60 days’ notice to terminate; annual billing is refunded pro rata by days."
          ],
          [
            "After termination, the Platform settles all amounts payable, and the venue’s payout request is not subject to the NT$500 minimum. Members who booked before termination must still be served."
          ]
        ]
      }
    ]
  },
  {
    "cat": "termination",
    "n": 22,
    "q": "Will the Platform notify me when it changes portal policies or data notices?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. Revisions to Schedules 1, 2, 4 and 5 must be notified 30 days before they take effect. If a revision is unfavourable to the venue, the venue may terminate under the contract."
        ]
      }
    ]
  }
];

const inlineText = (c: FaqInline[]) => c.map((x) => (typeof x === 'string' ? x : x.b)).join('');
const toPlain = (list: FaqItem[]): { question: string; answer: string }[] =>
  list.map((f) => ({
    question: f.q,
    answer: f.a
      .map((b) => {
        if (b.t === 'p') return inlineText(b.c);
        if (b.t === 'ul') return b.items.map((i) => '・' + inlineText(i)).join('\n');
        if (b.t === 'ol') return b.items.map((i, k) => `${k + 1}. ` + inlineText(i)).join('\n');
        return [b.head, ...b.rows].map((r) => r.join('｜')).join('\n');
      })
      .join('\n'),
  }));

// 純文字版（給 FAQ 結構化資料用）
export const VENUE_FAQ_PLAIN = toPlain(VENUE_FAQS);
export const VENUE_FAQ_PLAIN_EN = toPlain(VENUE_FAQS_EN);
