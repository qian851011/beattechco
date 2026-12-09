// 消費者（會員）常見問答（來源：常見問題FAQ_消費者.docx）。文字照原檔；原檔缺第 13 題，題號 n 只當內部識別用，網頁上不顯示。
// 頁面（FaqAccordion）與搜尋引擎用的 FAQ 結構化資料都讀這一份；英文版（_EN）與中文版逐題對應、順序相同。
import type { FaqCategory, FaqInline, FaqItem } from './venueFaq';

export const MEMBER_FAQ_CATEGORIES: FaqCategory[] = [{ id: "c1", label: "BEAT PASS 是什麼" }, { id: "c2", label: "會員卡怎麼用" }, { id: "c3", label: "上課服務、點數與堂課券" }, { id: "c4", label: "暫停" }, { id: "c5", label: "退費" }, { id: "c6", label: "啾啾幣" }, { id: "c7", label: "本人使用與冒用" }, { id: "c8", label: "系統服務與條款變更" }, { id: "c9", label: "個人資料" }];
export const MEMBER_FAQ_CATEGORIES_EN: FaqCategory[] = [{ id: "c1", label: "What is BEAT PASS" }, { id: "c2", label: "Using your membership card" }, { id: "c3", label: "Class Service, points & class vouchers" }, { id: "c4", label: "Pausing" }, { id: "c5", label: "Refunds" }, { id: "c6", label: "Chiu Chiu Coin (啾啾幣)" }, { id: "c7", label: "Personal use & misuse" }, { id: "c8", label: "System service & changes to terms" }, { id: "c9", label: "Personal data" }];

export const MEMBER_FAQS: FaqItem[] = [
  {
    "cat": "c1",
    "n": 1,
    "q": "BEAT PASS 是什麼？比忒科技有限公司（BEAT Technology Co., Ltd.）有經營健身房嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "BEAT PASS 是比忒科技有限公司（BEAT Technology Co., Ltd.）提供的跨場館系統，您可以用一張會員卡進出多家合作場館，並透過 App 預約場地與課程。本平台不經營實體場館，也不提供健身器材；各場館的設施、器材及現場安全由該場館負責，並應依法投保公共意外責任保險。"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 2,
    "q": "目前有哪些方案？",
    "a": [
      {
        "t": "table",
        "head": [
          "方案",
          "內容",
          "效期",
          "價格"
        ],
        "rows": [
          [
            "Space Pass 全平台通行會員卡",
            "合作場館標示之「指定空間」使用權，不含團體課、私人教練課",
            "30 日",
            "依購買頁面公告（例如 2,599 元，含稅）"
          ],
          [
            "跨場館上課服務",
            "以服務所含點數預約合作場館課程",
            "30 日",
            "依購買頁面公告（例如 1,000 元內含 100 點）"
          ],
          [
            "堂課券",
            "預約或兌換指定課程",
            "30 日",
            "依商品頁"
          ],
          [
            "組合方案（會員卡＋3 堂課券、會員卡＋5 堂課券）",
            "會員卡＋指定張數堂課券",
            "30 日",
            "依購買頁面公告"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "價格以您付款時購買頁面顯示的為準；之後調價不影響您已購買的方案。組合方案的價金會依會員卡與堂課券各自的單獨售價比例分攤並寫在訂單紀錄，退費時兩部分分別計算，您也可以只退其中一部分。"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 3,
    "q": "會綁約嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不會。所有方案都不綁約，隨時加入隨時退費，是否再次購買由您自行決定。"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 4,
    "q": "效期怎麼算？",
    "a": [
      {
        "t": "p",
        "c": [
          "自購買日起算，購買日為第 1 日，至到期日當天 23:59（臺北時間）止。例如 11 月 1 日購買 30 日方案，效期至 11 月 30 日 23:59。（使用條款第三部分第 3 點）"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 5,
    "q": "有入會費嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "目前不收取入會費。如日後收取入會費或其他一次性費用，總額不會超過月平均價格的二倍，並會在方案頁面事先揭露。"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 6,
    "q": "購買前可以先看合約嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以。條款及各方案內容隨時公開在網站及 App 購買頁面，付款前您享有至少三日的契約審閱期，本平台不會要求您拋棄審閱期。"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 7,
    "q": "未滿 18 歲可以使用嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以，但須由法定代理人（如父母）閱讀並同意使用條款及隱私權政策後，才能註冊使用。"
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 8,
    "q": "到場館怎麼報到？",
    "a": [
      {
        "t": "p",
        "c": [
          "出示 App 內的動態 QR Code，由場館掃描核銷即可。如果因系統問題掃不到，請依照現場場館指示，如有其他問題，請通知/訊息系統客服。"
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 9,
    "q": "一天可以去幾家？有次數限制嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "依照購買之方案內容規定。"
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 10,
    "q": "會員卡可以上團體課或私人教練課嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "會員卡不包含課程。您可以用「上課服務」的點數或堂課券預約。合作場館不得另外向您收取入場費或場地使用費；置物櫃、商品等其他現場消費，由您與場館自行結清。"
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 11,
    "q": "場館客滿怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "各場館會在系統設定同一時段的會員名額，並在 App 顯示。該時段額滿時無法預約或入場，您可以改選其他時段或其他合作場館。為了安全，場館有必要控制人流，場地不得超過最大安全容納人數。"
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 12,
    "q": "場館臨時關閉或退出平台，我的權益怎麼辦？",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            "場館因天災、停電、政府命令、設備維修、包場等原因暫停或調降名額時，本平台會在 App 公告並通知已預約者、取消受影響的預約；受影響預約的點數或堂課券全數返還。"
          ],
          [
            "任一場館退出或停業，您仍可使用其他合作場館。"
          ],
          [
            "可預約的合作場館總數比您購買時減少 20% 以上，您可以在知悉後 30 日內終止方案，扣除已使用價值後退還餘額，不收任何手續費。"
          ]
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 14,
    "q": "一堂課要幾點？",
    "a": [
      {
        "t": "p",
        "c": [
          "各課程所需點數，會在 App 預約頁面事先標示。如在系統上看到和現場實際不相同，請通知系統，我們會對此行為作出相應的措施。"
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 15,
    "q": "方案價格或點數會調整嗎？已經買的會受影響嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "本平台可以在後台調整會員卡、上課服務、堂課券及組合方案的價格、點數或堂數，但會先在購買頁面公告，且只適用於調整後的購買；您已購買的，依購買時的條件履行。"
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 16,
    "q": "預約了課程想取消，點數會退回嗎？",
    "a": [
      {
        "t": "table",
        "head": [
          "情形",
          "處理方式"
        ],
        "rows": [
          [
            "團體課：開課前超過 3 小時取消",
            "點數或堂課券全額返還"
          ],
          [
            "私人教練課：開課前超過 3 小時取消",
            "點數或堂課券全額返還"
          ],
          [
            "超過上述期限才取消，或未到",
            "依比例扣除：未滿 1.5 小時扣 80%；沒取消也沒到扣 100%。"
          ],
          [
            "場館取消課程、臨時關閉等非您造成的原因",
            "全額返還"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "扣除點數算到整數、小數點以下不扣；用堂課券預約的，返還部分改以點數返還（依該堂課券結算點數換算，最多 70 點）。扣除比例會在預約頁面先顯示。返還的點數或堂課券維持原有效期；已到期的依 「點數或堂課券過期了，會不會就沒了？」、「怎麼恢復使用待展延的點數或堂課券？」 處理。"
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 17,
    "q": "點數或堂課券過期了，會不會就沒了？",
    "a": [
      {
        "t": "p",
        "c": [
          "不會。到期時尚未使用的點數及堂課券會轉為「待展延」狀態，「待展延」狀態持續一年以上才會歸0，如有其他問題訊息系統客服。"
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 18,
    "q": "怎麼恢復使用待展延的點數或堂課券？",
    "a": [
      {
        "t": "p",
        "c": [
          "兩種方式擇一："
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            {
              "b": "付費展延："
            },
            " 支付「剩餘權益價值 × 20%」，自付款日起延長 30 日。例如剩 50 點、每點平均價格 10 元，展延費用為 50 × 10 × 20% = 100 元。"
          ],
          [
            {
              "b": "購買任一方案："
            },
            " 購買任一會員卡、上課服務或堂課券，待展延及尚在效期內的點數與堂課券，都會延長到新方案的到期日，不另收費。"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "付費展延後 7 日內未使用展延的權益，可申請全額退還展延費用。"
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 19,
    "q": "會員卡可以展延嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "會員卡不能付費展延；但依暫停規定或因平台問題順延的天數，會順延到期日。"
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 20,
    "q": "臨時有事可以暫停嗎？要附證明嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以，不用說明理由、不用附證明。在 App「會籍設定」自行申請："
        ]
      },
      {
        "t": "ul",
        "items": [
          [
            "自方案生效日起每 30 日為一個週期，每週期限申請 1 次，每次最長連續 8 日，未用完不累積。"
          ],
          [
            "自申請的次日起生效，可以提前恢復。"
          ],
          [
            "暫停期間不能入場及預約課程；會員卡、點數及堂課券的到期日依實際暫停日數順延，不另收費。"
          ]
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 21,
    "q": "出國、受傷、懷孕需要暫停更久怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "有下列事由之一，檢附證明或說明向客服申請，本平台會在 7 個工作日內辦理，不收費、不受 8 日限制，到期日依暫停日數順延："
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            "出國逾一個月"
          ],
          [
            "傷害、疾病或身體不適，不宜運動"
          ],
          [
            "懷孕、育嬰或侍親"
          ],
          [
            "服兵役"
          ],
          [
            "職務異動或遷居"
          ],
          [
            "其他事由（含天災、政府法令變更等不可抗力）"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "因傷病來不及事前申請的，可在事由發生後一個月內補申請。"
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 22,
    "q": "申請暫停時提供的診斷證明，你們會怎麼處理？",
    "a": [
      {
        "t": "p",
        "c": [
          "診斷證明屬於個資法的特種個人資料，本公司會在您上傳時取得您的同意，僅用於審核暫停申請，審核完成後 30 日內刪除。App 自助暫停則只記錄起訖日期，不詢問也不蒐集原因。"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 23,
    "q": "會員卡可以退費嗎？怎麼算？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以，每一筆訂單分開計算："
        ]
      },
      {
        "t": "table",
        "head": [
          "情形",
          "退費方式"
        ],
        "rows": [
          [
            "效期內從未入場",
            "全額退款，不收任何費用"
          ],
          [
            "購買日起 7 日內，已入場",
            "退還「已繳金額 − 已入場次數 × 各場館單次折算價」，收取金流相關手續費"
          ],
          [
            "購買日起第 8 日以後，已入場",
            "扣除已使用價值後，就剩餘金額收 20% 手續費及金流相關手續費，其餘退還"
          ],
          [
            "已使用價值達已繳金額",
            "不退費，本平台也不會向您追討超過已繳的部分"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "「單次折算價」是各合作場館在 App 及網站場館頁面事先公告的單次入場價格；調整後不適用於調整前已購買的會員卡。"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 24,
    "q": "上課服務和堂課券可以退費嗎？",
    "a": [
      {
        "t": "table",
        "head": [
          "情形",
          "退費方式"
        ],
        "rows": [
          [
            "購買日起 7 日內",
            "未使用者全額退款；已使用者扣除「已用點數 × 每點平均價格」或「已用堂數 × 每堂平均價格」後全數退還，收取金流相關手續費"
          ],
          [
            "購買日起第 8 日以後、效期內",
            "扣除已使用價值後，就剩餘金額收 20% 手續費及收取金流相關手續費，其餘退還"
          ],
          [
            "已到期、尚未展延",
            "不退費，但可隨時依「怎麼恢復使用待展延的點數或堂課券？」展延後使用"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "（使用條款第三部分第 5 點（二））"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 25,
    "q": "可以舉個退費計算的例子嗎？",
    "a": [
      {
        "t": "table",
        "head": [
          "情形",
          "已使用價值",
          "手續費",
          "應退金額"
        ],
        "rows": [
          [
            "會員卡未使用",
            "0",
            "0",
            "2,599"
          ],
          [
            "會員卡第 3 日，入場 2 次（單次折算價各 300 元）",
            "600",
            "0（7 日內）",
            "1,999"
          ],
          [
            "會員卡第 10 日，入場 3 次（單次折算價各 200 元）",
            "600",
            "400",
            "1,599"
          ],
          [
            "上課服務 1,000 元／100 點，第 12 日已使用 40 點",
            "400",
            "120",
            "480"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "金額四捨五入至元。本平台可以收取低於上述比例的手續費，或免收。必收取金流相關手續費。"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 26,
    "q": "什麼情況退費不收手續費？",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            "無使用的情況下，7 日內的退費"
          ],
          [
            "天災、戰亂、政府法令變更等不可抗力，或可預約的合作場館總數比購買時減少 20% 以上，您於知悉後 30 日內終止"
          ],
          [
            "本平台修改條款對您不利、您不同意而終止"
          ]
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 27,
    "q": "多久會收到退款？用什麼方式退？",
    "a": [
      {
        "t": "p",
        "c": [
          "本平台在受理申請的次日起 15 日內，依原付款方式退款。"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 28,
    "q": "會員卡可以轉讓或借給朋友嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不行。會員卡、點數及堂課券限本人使用，不得出借、轉讓或提供他人使用，也不能把動態 QR Code 或核銷畫面給別人代用。如果不想用了，可以依 「會員卡可以退費嗎？怎麼算？」、「上課服務和堂課券可以退費嗎？」 申請退費，或依 「臨時有事可以暫停嗎？要附證明嗎？」、「出國、受傷、懷孕需要暫停更久怎麼辦？」 暫停。"
        ]
      }
    ]
  },
  {
    "cat": "c6",
    "n": 29,
    "q": "啾啾幣是什麼？可以買嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "啾啾幣是本平台在您購買服務或完成活動時免費贈送的行銷獎勵，不能用錢購買或儲值，也不計入任何服務的價金。可以在系統內兌換活動票券、抵用券或優惠券，依各券條件在系統內使用。用券折抵方案時，退費依您實際付款的金額計算，折抵部分不返還、不折現。"
        ]
      }
    ]
  },
  {
    "cat": "c6",
    "n": 30,
    "q": "啾啾幣會過期嗎？可以退嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "效期為取得日起 180 日，取得日為第 1 日，到期日 23:59 自動歸零，不因點數或堂課券展延而延長。啾啾幣不得轉讓、折現、找零或退費；您退費時，也不會因為用過或沒用過啾啾幣而增減退費金額。"
        ]
      }
    ]
  },
  {
    "cat": "c7",
    "n": 31,
    "q": "場館為什麼要核對我的照片或證件？被認定冒用會怎樣？",
    "a": [
      {
        "t": "p",
        "c": [
          "為防止會員卡或點數被他人使用，場館報到時會核對 App 顯示的姓名及照片，必要時請您出示證件；拒絕核對者，場館可拒絕入場。場館只當場核對，不影印、不拍攝、不留存您的證件。"
        ]
      },
      {
        "t": "p",
        "c": [
          "經查證您的會員卡或點數由他人使用時："
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            "本平台會以 App 或電子郵件通知您查證結果及紀錄，您可在接獲通知後 7 日內提出說明。"
          ],
          [
            "說明不成立或逾期未說明，您須支付該次被使用服務的費用（場館公告的單次入場價或課程公告價），加上該價格 20% 的系統處理費。例如單次入場價 100 元，應付 100 + 20 = 120 元。"
          ],
          [
            "未支付者，本平台可暫停您的預約功能至付清為止，或於退費時從應退金額扣除。"
          ],
          [
            "經認定冒用二次以上，本平台會先勸告；勸告後再犯，本平台可終止方案，扣除已使用價值後退費，收取系統手續費用。"
          ],
          [
            "能證明是帳號遭盜用、且已先通知本平台者，不適用上述處理。"
          ]
        ]
      }
    ]
  },
  {
    "cat": "c7",
    "n": 32,
    "q": "帳號被盜用怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "請立即通知客服暫停相關權限。除可歸責於本平台的情形外，帳號遭他人使用的損害由您自行負責，所以請妥善保管帳號密碼。"
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 33,
    "q": "App 當機不能用，我的天數怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "可預期的維護會事先在 App 公告。方案期間因可歸責於本平台的原因，致您連續 24 小時以上無法使用，本平台會依無法使用的日數順延方案效期（含點數使用期間）。"
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 34,
    "q": "平台改條款要不要通知我？",
    "a": [
      {
        "t": "p",
        "c": [
          "要。修改條款會在生效日 30 日前以 App 推播、電子郵件或網站公告通知。"
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 35,
    "q": "改條款對我不利，我已經買的方案會受影響嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "涉及收費方式、價格、點數或堂數、退費、暫停、契約期間或可用場館範圍，且對您不利的修改，對已購買且還在效期內的方案不生效力，須經您個別同意才適用；您不同意的，可以終止方案，不負擔任何費用。"
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 36,
    "q": "我要怎麼刪除帳號？方案還沒用完怎麼辦？",
    "a": [
      {
        "t": "p",
        "c": [
          "可透過 App「刪除帳號」功能或聯繫客服申請。若仍有效期內的方案，本平台會先提示您並依 「會員卡可以退費嗎？怎麼算？」、「上課服務和堂課券可以退費嗎？」 辦理退費，退費完成前可能暫緩刪除，以確保您的退費權利。待展延的點數及堂課券、啾啾幣，帳號刪除後會失效，刪除前本平台會提示您。"
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 37,
    "q": "場館會看到我哪些資料？",
    "a": [
      {
        "t": "p",
        "c": [
          "只會看到完成預約與報到核對所需的資料：姓名、大頭照、方案效期及預約狀態，且僅限您實際預約或使用的場館。場館不得用於行銷，也不得提供給第三人。本公司不會出售您的個人資料。"
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 38,
    "q": "大頭照會拿來做臉部辨識嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "不會。大頭照僅供場館人工核對本人使用，本公司不以大頭照進行臉部辨識，也不作為生物特徵辨識使用。"
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 39,
    "q": "我可以查詢或刪除自己的資料嗎？",
    "a": [
      {
        "t": "p",
        "c": [
          "可以。您可以請求查詢、閱覽、製給複製本、補充、更正、停止蒐集處理利用或刪除。查詢、閱覽、複製本的請求於 15 日內決定准駁；補充、更正、停止或刪除的請求於 30 日內決定准駁，必要時各得延長一次並書面通知原因。製給複製本可能酌收必要成本費用。"
        ]
      }
    ]
  }
];

export const MEMBER_FAQS_EN: FaqItem[] = [
  {
    "cat": "c1",
    "n": 1,
    "q": "What is BEAT PASS? Does BEAT Technology Co., Ltd. run gyms?",
    "a": [
      {
        "t": "p",
        "c": [
          "BEAT PASS is a cross-venue system provided by BEAT Technology Co., Ltd. With one membership card you can enter many partner venues and book spaces and classes through the app. The Platform does not operate physical venues or provide fitness equipment. Each venue is responsible for its own facilities, equipment and on-site safety, and must carry public liability insurance as required by law."
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 2,
    "q": "What plans are available?",
    "a": [
      {
        "t": "table",
        "head": [
          "Plan",
          "What it includes",
          "Validity",
          "Price"
        ],
        "rows": [
          [
            "Space Pass all-platform membership card",
            "Right to use the “designated areas” marked by partner venues; does not include group classes or private coaching",
            "30 days",
            "As shown on the purchase page (for example NT$2,599, tax included)"
          ],
          [
            "Cross-venue Class Service",
            "Book partner-venue classes with the points included in the service",
            "30 days",
            "As shown on the purchase page (for example NT$1,000 for 100 points)"
          ],
          [
            "Class voucher",
            "Book or redeem designated classes",
            "30 days",
            "As shown on the product page"
          ],
          [
            "Bundles (membership card + 3 class vouchers, membership card + 5 class vouchers)",
            "Membership card plus the stated number of class vouchers",
            "30 days",
            "As shown on the purchase page"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "The price shown on the purchase page when you pay applies; later price changes do not affect plans you have already bought. For bundles, the price is split between the membership card and the class vouchers in proportion to their separate prices and recorded in your order; when you request a refund the two parts are calculated separately, and you can also refund only one part."
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 3,
    "q": "Is there a contract lock-in?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. No plan has a lock-in. You can join and get a refund at any time, and whether to buy again is up to you."
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 4,
    "q": "How is the validity period counted?",
    "a": [
      {
        "t": "p",
        "c": [
          "It starts on the purchase date, which counts as day 1, and ends at 23:59 (Taipei time) on the expiry date. For example, if you buy a 30-day plan on 1 November, it is valid until 23:59 on 30 November. (Terms of Use Part 3, item 3)"
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 5,
    "q": "Is there a joining fee?",
    "a": [
      {
        "t": "p",
        "c": [
          "There is currently no joining fee. If a joining fee or other one-time fee is introduced later, the total will not exceed twice the average monthly price and will be disclosed in advance on the plan page."
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 6,
    "q": "Can I read the contract before I buy?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. The terms and each plan’s details are always published on the website and on the app purchase page. You have a review period of at least three days before payment, and the Platform will not ask you to waive it."
        ]
      }
    ]
  },
  {
    "cat": "c1",
    "n": 7,
    "q": "Can I use it if I am under 18?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes, but a legal guardian (such as a parent) must read and agree to the Terms of Use and Privacy Policy before you register."
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 8,
    "q": "How do I check in at a venue?",
    "a": [
      {
        "t": "p",
        "c": [
          "Show the dynamic QR code in the app and the venue scans it. If it cannot be scanned because of a system problem, follow the venue’s instructions on site; for any other problem, please message or contact our customer support."
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 9,
    "q": "How many venues can I visit in a day? Is there a limit?",
    "a": [
      {
        "t": "p",
        "c": [
          "It follows the plan you purchased."
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 10,
    "q": "Can the membership card be used for group classes or private coaching?",
    "a": [
      {
        "t": "p",
        "c": [
          "The membership card does not include classes. You can book them with Class Service points or class vouchers. Partner venues may not charge you a separate entry or facility fee. Other on-site purchases such as lockers or products are settled between you and the venue."
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 11,
    "q": "What if a venue is full?",
    "a": [
      {
        "t": "p",
        "c": [
          "Each venue sets member spots for each time slot in the system and shows them in the app. When a slot is full you cannot book or enter; you can choose another time slot or another partner venue. For safety, venues need to control crowding and must not exceed their maximum safe capacity."
        ]
      }
    ]
  },
  {
    "cat": "c2",
    "n": 12,
    "q": "What happens to my benefits if a venue closes temporarily or leaves the platform?",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            "If a venue pauses or reduces spots because of natural disasters, power outages, government orders, equipment maintenance, private bookings or similar reasons, the Platform announces it in the app, notifies those who booked, and cancels the affected bookings. Points or class vouchers for the affected bookings are returned in full."
          ],
          [
            "If a venue leaves the platform or closes, you can still use the other partner venues."
          ],
          [
            "If the total number of bookable partner venues falls by 20% or more compared with when you bought, you can end your plan within 30 days of finding out, and the remaining balance is refunded after deducting the value already used, with no fee."
          ]
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 14,
    "q": "How many points does a class cost?",
    "a": [
      {
        "t": "p",
        "c": [
          "The points each class needs are shown in advance on the app booking page. If what you see in the system differs from what happens on site, please tell us and we will take appropriate action."
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 15,
    "q": "Can plan prices or points change? Will that affect what I already bought?",
    "a": [
      {
        "t": "p",
        "c": [
          "The Platform can adjust the prices, points or number of sessions of membership cards, Class Service, class vouchers and bundles in the back end, but it announces them on the purchase page first and they apply only to purchases made after the change. What you have already bought is honoured on the terms at the time of purchase."
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 16,
    "q": "If I cancel a booked class, are my points returned?",
    "a": [
      {
        "t": "table",
        "head": [
          "Situation",
          "Treatment"
        ],
        "rows": [
          [
            "Group class: cancelled more than 3 hours before start",
            "Points or class voucher returned in full"
          ],
          [
            "Private coaching class: cancelled more than 3 hours before start",
            "Points or class voucher returned in full"
          ],
          [
            "Cancelled after that deadline, or no-show",
            "Deducted in proportion: 80% if less than 1.5 hours before start; 100% if you neither cancel nor show up."
          ],
          [
            "Class cancelled by the venue, or a sudden closure or other cause not your fault",
            "Returned in full"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "Deducted points are rounded to a whole number, with nothing deducted below the decimal point. For bookings made with class vouchers, the returned part is returned as points instead (converted from that voucher’s settlement points, up to 70 points). The deduction rate is shown in advance on the booking page. Returned points or vouchers keep their original validity period; those already expired are handled under “If my points or class vouchers expire, are they gone?” and “How do I resume using points or class vouchers pending extension?”."
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 17,
    "q": "If my points or class vouchers expire, are they gone?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. Points and class vouchers not used by the expiry date become “pending extension”. They are only reset to zero after staying in “pending extension” for more than one year. If you have other questions, message customer support."
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 18,
    "q": "How do I resume using points or class vouchers pending extension?",
    "a": [
      {
        "t": "p",
        "c": [
          "Choose one of two ways:"
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            {
              "b": "Paid extension:"
            },
            " Pay “remaining value × 20%” and the validity is extended by 30 days from the payment date. For example, with 50 points remaining at an average of NT$10 per point, the extension fee is 50 × 10 × 20% = NT$100."
          ],
          [
            {
              "b": "Buy any plan:"
            },
            " When you buy any membership card, Class Service or class voucher, points and class vouchers pending extension or still valid are extended to the new plan’s expiry date at no extra charge."
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "If you have not used the extended benefits within 7 days after a paid extension, you can request a full refund of the extension fee."
        ]
      }
    ]
  },
  {
    "cat": "c3",
    "n": 19,
    "q": "Can the membership card be extended?",
    "a": [
      {
        "t": "p",
        "c": [
          "The membership card cannot be extended for a fee. However, days added under the pause rules or because of a Platform problem are added to the expiry date."
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 20,
    "q": "Can I pause if something comes up? Do I need proof?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes, with no reason or proof needed. Apply yourself in the app under “Membership settings”:"
        ]
      },
      {
        "t": "ul",
        "items": [
          [
            "Every 30 days from the plan start date is one cycle. You can apply once per cycle, for up to 8 consecutive days each time, and unused days do not carry over."
          ],
          [
            "It takes effect from the day after you apply, and you can resume early."
          ],
          [
            "During a pause you cannot enter venues or book classes. The expiry dates of the membership card, points and class vouchers are extended by the actual number of paused days, at no charge."
          ]
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 21,
    "q": "What if I need a longer pause for travel abroad, injury or pregnancy?",
    "a": [
      {
        "t": "p",
        "c": [
          "For any of the reasons below, send proof or an explanation to customer support. The Platform will process it within 7 working days, at no charge and without the 8-day limit, and the expiry date is extended by the number of paused days:"
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            "Travel abroad for more than one month"
          ],
          [
            "Injury, illness or physical discomfort that makes exercise unsuitable"
          ],
          [
            "Pregnancy, childcare or caring for a relative"
          ],
          [
            "Military service"
          ],
          [
            "Job change or relocation"
          ],
          [
            "Other reasons (including force majeure such as natural disasters or changes in government regulations)"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "If injury or illness left no time to apply in advance, you can apply within one month after it happens."
        ]
      }
    ]
  },
  {
    "cat": "c4",
    "n": 22,
    "q": "What do you do with the medical certificate I provide when applying for a pause?",
    "a": [
      {
        "t": "p",
        "c": [
          "A medical certificate is special-category personal data under the Personal Data Protection Act. We obtain your consent when you upload it, use it only to review the pause request, and delete it within 30 days after the review. A self-service pause in the app records only the start and end dates; we do not ask for or collect the reason."
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 23,
    "q": "Can I get a refund on the membership card? How is it calculated?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. Each order is calculated separately:"
        ]
      },
      {
        "t": "table",
        "head": [
          "Situation",
          "How the refund works"
        ],
        "rows": [
          [
            "Never entered a venue within the validity period",
            "Full refund, no fee of any kind"
          ],
          [
            "Within 7 days of purchase, already entered",
            "Refund of “amount paid − number of entries × each venue’s per-visit equivalent price”; payment-processing fees apply"
          ],
          [
            "From day 8 after purchase, already entered",
            "After deducting the used value, a 20% handling fee and payment-processing fees are charged on the remaining amount, and the rest is refunded"
          ],
          [
            "Used value has reached the amount paid",
            "No refund, and the Platform will not ask you to pay anything beyond what you have paid"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "The “per-visit equivalent price” is the single-entry price each partner venue publishes in advance in the app and on the venue page of the website. Changes do not apply to membership cards bought before the change."
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 24,
    "q": "Can I get a refund on Class Service and class vouchers?",
    "a": [
      {
        "t": "table",
        "head": [
          "Situation",
          "How the refund works"
        ],
        "rows": [
          [
            "Within 7 days of purchase",
            "Unused: full refund. Used: after deducting “points used × average price per point” or “sessions used × average price per session”, the rest is refunded in full; payment-processing fees apply"
          ],
          [
            "From day 8 after purchase, within the validity period",
            "After deducting the used value, a 20% handling fee and payment-processing fees are charged on the remaining amount, and the rest is refunded"
          ],
          [
            "Expired, not yet extended",
            "No refund, but you can extend and use them at any time under “How do I resume using points or class vouchers pending extension?”"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "(Terms of Use Part 3, item 5(2))"
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 25,
    "q": "Can you give an example of a refund calculation?",
    "a": [
      {
        "t": "table",
        "head": [
          "Situation",
          "Used value",
          "Fee",
          "Refund"
        ],
        "rows": [
          [
            "Membership card, unused",
            "0",
            "0",
            "2,599"
          ],
          [
            "Membership card, day 3, 2 entries (per-visit equivalent price NT$300 each)",
            "600",
            "0 (within 7 days)",
            "1,999"
          ],
          [
            "Membership card, day 10, 3 entries (per-visit equivalent price NT$200 each)",
            "600",
            "400",
            "1,599"
          ],
          [
            "Class Service NT$1,000 / 100 points, 40 points used on day 12",
            "400",
            "120",
            "480"
          ]
        ]
      },
      {
        "t": "p",
        "c": [
          "Amounts are rounded to the nearest dollar. The Platform may charge a lower handling fee than the rates above, or none. Payment-processing fees are always charged."
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 26,
    "q": "When is no handling fee charged on a refund?",
    "a": [
      {
        "t": "ul",
        "items": [
          [
            "A refund within 7 days when nothing has been used"
          ],
          [
            "Force majeure such as natural disasters, war or changes in government regulations, or the total number of bookable partner venues falling by 20% or more compared with when you bought, and you terminate within 30 days of finding out"
          ],
          [
            "The Platform changes the terms in a way unfavourable to you, you do not agree, and you terminate"
          ]
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 27,
    "q": "How long until I get my refund, and how is it paid?",
    "a": [
      {
        "t": "p",
        "c": [
          "The Platform refunds you using the original payment method within 15 days after the day it accepts your request."
        ]
      }
    ]
  },
  {
    "cat": "c5",
    "n": 28,
    "q": "Can I transfer the membership card or lend it to a friend?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. Membership cards, points and class vouchers are for the holder only. They may not be lent, transferred or given to anyone else, and you may not let anyone else use your dynamic QR code or check-in screen. If you no longer want to use them, you can request a refund under “Can I get a refund on the membership card? How is it calculated?” and “Can I get a refund on Class Service and class vouchers?”, or pause under “Can I pause if something comes up? Do I need proof?” and “What if I need a longer pause for travel abroad, injury or pregnancy?”."
        ]
      }
    ]
  },
  {
    "cat": "c6",
    "n": 29,
    "q": "What is Chiu Chiu Coin (啾啾幣)? Can I buy it?",
    "a": [
      {
        "t": "p",
        "c": [
          "Chiu Chiu Coin is a free marketing reward the Platform gives when you buy a service or complete an activity. It cannot be bought or topped up with money and is not part of the price of any service. You can exchange it in the system for event tickets, discount coupons or vouchers, and use them in the system according to each coupon’s conditions. When a coupon reduces the price of a plan, refunds are calculated on the amount you actually paid; the discounted part is not returned or paid out in cash."
        ]
      }
    ]
  },
  {
    "cat": "c6",
    "n": 30,
    "q": "Does Chiu Chiu Coin expire? Can it be refunded?",
    "a": [
      {
        "t": "p",
        "c": [
          "It is valid for 180 days from the day you get it, with that day counted as day 1, and is automatically reset to zero at 23:59 on the expiry date. Extending points or class vouchers does not extend it. Chiu Chiu Coin cannot be transferred, redeemed for cash, exchanged for change or refunded; when you get a refund, the refund amount does not go up or down depending on whether you used Chiu Chiu Coin."
        ]
      }
    ]
  },
  {
    "cat": "c7",
    "n": 31,
    "q": "Why do venues check my photo or ID? What happens if I’m found to be misusing my card?",
    "a": [
      {
        "t": "p",
        "c": [
          "To prevent membership cards or points being used by someone else, the venue checks the name and photo shown in the app at check-in and may ask you to show ID if necessary. If you refuse to be checked, the venue may refuse entry. The venue only checks on the spot and does not photocopy, photograph or keep your ID."
        ]
      },
      {
        "t": "p",
        "c": [
          "If it is verified that your membership card or points were used by someone else:"
        ]
      },
      {
        "t": "ol",
        "items": [
          [
            "The Platform notifies you of the result and records by app or email, and you can submit an explanation within 7 days after receiving the notice."
          ],
          [
            "If the explanation is not accepted or you do not respond in time, you must pay for the service that was used (the single-entry price or class price the venue published), plus a 20% system handling fee on that price. For example, with a single-entry price of NT$100, you pay 100 + 20 = NT$120."
          ],
          [
            "If you do not pay, the Platform may pause your booking function until it is paid, or deduct it from your refund."
          ],
          [
            "If misuse is confirmed two or more times, the Platform first gives you a warning; if it happens again after the warning, the Platform may terminate your plan and refund after deducting the used value, and charge a system handling fee."
          ],
          [
            "If you can prove your account was taken over and you notified the Platform first, the above does not apply."
          ]
        ]
      }
    ]
  },
  {
    "cat": "c7",
    "n": 32,
    "q": "What if my account is taken over?",
    "a": [
      {
        "t": "p",
        "c": [
          "Please contact customer support right away to suspend the related access. Except where it is attributable to the Platform, you are responsible for damage caused by someone else using your account, so please keep your account password safe."
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 33,
    "q": "The app is down. What happens to my days?",
    "a": [
      {
        "t": "p",
        "c": [
          "Foreseeable maintenance is announced in the app in advance. If, during your plan, you cannot use the service for 24 consecutive hours or more for reasons attributable to the Platform, the Platform extends your plan’s validity (including the period for using points) by the number of days you could not use it."
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 34,
    "q": "Will you tell me when the terms change?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. Changes to the terms are notified 30 days before they take effect by app push notification, email or a notice on the website."
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 35,
    "q": "If a change to the terms is unfavourable to me, will it affect a plan I already bought?",
    "a": [
      {
        "t": "p",
        "c": [
          "Unfavourable changes involving charging methods, prices, points or number of sessions, refunds, pauses, the contract period or the range of usable venues do not take effect for plans you have already bought and that are still valid, unless you agree individually. If you do not agree, you can terminate the plan without paying any fee."
        ]
      }
    ]
  },
  {
    "cat": "c8",
    "n": 36,
    "q": "How do I delete my account? What if I haven’t used up my plan?",
    "a": [
      {
        "t": "p",
        "c": [
          "You can apply through the app’s “Delete account” function or by contacting customer support. If you still have a valid plan, the Platform will notify you first and process your refund under “Can I get a refund on the membership card? How is it calculated?” and “Can I get a refund on Class Service and class vouchers?”, and deletion may be postponed until the refund is completed to protect your refund rights. Points and class vouchers pending extension, and Chiu Chiu Coin, become invalid after the account is deleted, and the Platform will remind you before deletion."
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 37,
    "q": "What information can venues see about me?",
    "a": [
      {
        "t": "p",
        "c": [
          "Only what is needed to complete your booking and check-in verification: name, profile photo, plan validity and booking status, and only for the venue you actually booked or used. Venues may not use it for marketing or give it to third parties. The company does not sell your personal data."
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 38,
    "q": "Will my profile photo be used for facial recognition?",
    "a": [
      {
        "t": "p",
        "c": [
          "No. The profile photo is only for venue staff to manually check that you are the user. The company does not use profile photos for facial recognition or biometric identification."
        ]
      }
    ]
  },
  {
    "cat": "c9",
    "n": 39,
    "q": "Can I look up or delete my own data?",
    "a": [
      {
        "t": "p",
        "c": [
          "Yes. You can request to inquire, review, obtain a copy, supplement, correct, stop the collection, processing or use of, or delete your data. Requests to inquire, review or obtain a copy are decided within 15 days; requests to supplement, correct, stop or delete are decided within 30 days. Each period may be extended once if necessary, with written notice of the reason. A necessary cost may be charged for providing a copy."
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

export const MEMBER_FAQ_PLAIN = toPlain(MEMBER_FAQS);
export const MEMBER_FAQ_PLAIN_EN = toPlain(MEMBER_FAQS_EN);
