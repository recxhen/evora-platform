import { EventItem, TeamItem, TeammateItem, RegistrationRecord } from '@/types';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'hero-lab-2026',
    title: '英雄實驗室創業競賽',
    category: '商業競賽',
    tags: ['商業競賽', '跨域合作', '開放組隊'],
    organizer: '國立政治大學 X學院',
    deadline: '2026.11.30 (一) 23:59',
    dateRange: '2026.12.19 (六) — 12.20 (日)',
    location: '政治大學・藝文中心3F',
    eligibility: '政大在校生',
    teamSize: '3–5 人／隊，可個人報名媒合',
    fee: '免費參加',
    feeNote: '含兩日午餐',
    status: '報名中',
    bannerUrl: '/images/banner-hero-lab.jpg',
    headline: '把你的夢想，作為改變的起點。',
    description:
      '想幹嘛就幹嘛，與不同領域的夥伴一起探索真實需求。\n在兩天的挑戰中，從想法、原型到提案，打造能被看見的解決方案。',
    registeredCount: 128,
    targetCapacity: 150,
    teamsFormedCount: 26,
  },
  {
    id: 'nccu-big-eater-2026',
    title: '2026政大大胃王',
    category: '趣味活動',
    tags: ['趣味活動', '美食挑戰'],
    organizer: '政大學生會活動部',
    deadline: '2026.12.06 23:59',
    dateRange: '2026.12.12 (六)',
    location: '政治大學・四維堂',
    eligibility: '不限身分',
    teamSize: '個人報名或 2 人組隊',
    fee: 'NT$ 500',
    status: '報名中',
    bannerUrl: '/images/banner-eating.jpg',
    headline: '挑戰味蕾與食量的極限巔峰。',
    description: '集結校園最強大胃王，限定時間內完成多道政大周邊隱藏版美食挑戰。',
    registeredCount: 84,
    targetCapacity: 100,
    teamsFormedCount: 42,
  },
  {
    id: 'royal-canin-ai-2026',
    title: '法國皇家 AI for Pets 創新徵件計畫',
    category: '趣味活動',
    tags: ['趣味活動', 'AI應用', '百萬獎金'],
    organizer: '法國皇家 Royal Canin',
    deadline: '2027.01.06 17:00',
    dateRange: '2027.01.20 — 02.15',
    location: '政治大學・四維堂',
    eligibility: '全台大專院校學生',
    teamSize: '2–4 人／隊',
    fee: '免費參加',
    status: '報名中',
    bannerUrl: '/images/banner-royal-canin.jpg',
    headline: '為寵物創造更美好的世界。',
    description: '結合人工智慧與寵物健康照護，提出創新數位服務提案，角逐總獎金 NT$1,000,000。',
    registeredCount: 215,
    targetCapacity: 300,
    teamsFormedCount: 54,
  },
  {
    id: 'kouhu-photo-2026',
    title: '2026發現口湖之美攝影比賽',
    category: '藝術競賽',
    tags: ['藝術競賽', '地方創生', '攝影'],
    organizer: '雲林縣口湖鄉公所',
    deadline: '2026.12.19 17:00',
    dateRange: '2026.12.26 (六)',
    location: '政治大學・四維堂',
    eligibility: '社會大眾與學生皆可',
    teamSize: '個人參賽',
    fee: '免費參加',
    status: '報名中',
    bannerUrl: '/images/banner-kouhu.jpg',
    headline: '用鏡頭記錄海岸濕地的光影故事。',
    description: '捕捉口湖自然生態與人文風景，優秀作品將於巡迴展覽公開展出。',
    registeredCount: 63,
    targetCapacity: 120,
    teamsFormedCount: 63,
  },
];

export const RECOMMENDED_TEAMS: TeamItem[] = [
  {
    id: 'krusty-krab',
    rank: '01',
    name: '蟹堡王',
    slogan: '致力於將蟹肉做成最美味的蟹堡',
    about:
      '我們是比奇堡最頂尖的廚師團隊，想要一起在海底共創美味\n預計在明年取得米其林三星成就，尋找對美食有興趣的你',
    currentMembers: 3,
    maxMembers: 5,
    matchScore: 96,
    themeColor: 'purple',
    existingSkills: ['前端開發', '後端開發', '行銷策略'],
    lookingForSkills: ['UI／UX 設計', '產品企劃'],
    goalNote: '計畫在比其堡打造米其林三星的餐廳',
    tags: ['創新開發', '開放討論', '每週線下會議'],
    members: [
      { name: '珊迪', role: '隊長', skill: '前端開發' },
      { name: '章魚哥', role: '隊員', skill: '後端開發' },
      { name: '海綿寶寶', role: '隊員', skill: '行銷策略' },
    ],
  },
  {
    id: 'powerpuff',
    rank: '02',
    name: '飛天小女警',
    slogan: '打擊罪犯在所不惜',
    about: '小鎮村守護者聯盟，擅長快速原型開發與市場驗證，節奏明快且注重團隊默契。',
    currentMembers: 2,
    maxMembers: 5,
    matchScore: 91,
    themeColor: 'green',
    existingSkills: ['前端開發', '後端開發', '行銷策略'],
    lookingForSkills: ['UI／UX 設計', '產品企劃'],
    goalNote: '希望找到鋼鐵人一般的隊友',
    tags: ['高效執行', '目標導向'],
    members: [
      { name: '花花', role: '隊長', skill: '產品企劃' },
      { name: '泡泡', role: '隊員', skill: 'UI／UX 設計' },
    ],
  },
  {
    id: 'adventure-time',
    rank: '03',
    name: '探險活寶',
    slogan: '一切都是為了泡泡糖公主',
    about: '充滿天馬行空創意的團隊，喜歡從生活痛點切入，做出讓人眼睛一亮的互動提案。',
    currentMembers: 3,
    maxMembers: 5,
    matchScore: 88,
    themeColor: 'orange',
    existingSkills: ['前端開發', '後端開發', '行銷策略'],
    lookingForSkills: ['UI／UX 設計', '產品企劃'],
    goalNote: '打倒冰霸王，拯救泡泡糖',
    tags: ['腦力激盪', '彈性協作'],
    members: [
      { name: '阿寶', role: '隊長', skill: '行銷策略' },
      { name: '老皮', role: '隊員', skill: '前端開發' },
      { name: '艾薇爾', role: '隊員', skill: '後端開發' },
    ],
  },
];

export const RECOMMENDED_TEAMMATES: TeammateItem[] = [
  {
    id: 'yujin',
    rank: '01',
    name: '安宥真',
    typeCode: 'WDBT',
    quote: '白日依山盡 黃河入海流',
    about: '我對產品企劃、介面設計等領域很感興趣，希望能這場比賽中找到志同道合的朋友們',
    matchScore: 96,
    themeColor: 'purple',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['創新開發', '開放討論', '每週線下會議'],
  },
  {
    id: 'rei',
    rank: '02',
    name: '直井怜',
    typeCode: 'WDBT',
    quote: '把每個細節做到極致溫柔',
    about: '擅長使用者訪談與商業簡報視覺化，希望能負責產品故事線與 Pitch 呈現。',
    matchScore: 91,
    themeColor: 'green',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['簡報視覺', '用戶研究'],
  },
  {
    id: 'liz',
    rank: '03',
    name: 'Liz',
    typeCode: 'WDBR',
    quote: '穩紮穩打完成每一次交付',
    about: '有多次黑客松與商業競賽經驗，熟悉前後端串接與資料庫設計。',
    matchScore: 91,
    themeColor: 'orange',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['技術實作', '穩定交付'],
  },
];

// ============================================================================
// 【合作風格小測驗題庫】
// - id: 題號 (1 ~ 8)
// - page: 該題顯示在第幾頁 (對應設計稿 04 ~ 04.4 共 5 頁)
// - maxSelect: 最多可選幾項 (預設 1 為單選；第5題可選2項、第6題可選3項)
// - question: 題目標題（可使用 \n 換行）
// - options: 選項清單，日後直接修改這裡的文字即可
// ============================================================================
export interface QuizQuestionItem {
  id: number;
  page: number;
  maxSelect: number;
  question: string;
  options: string[];
}

export const QUIZ_QUESTIONS: QuizQuestionItem[] = [
  // -------------------- 第 1 頁：第 01、02 題 --------------------
  {
    id: 1,
    page: 1,
    maxSelect: 1, // 單選
    question: '挑選團隊時，你發現很難同時滿足所有期待。以下四種合作方向，你最不願意放棄哪一個？',
    options: [
      '爭取名次。團隊有明確的得獎目標與計畫。',
      '做出成果並練到能力。即使不是最有勝算的選項，也希望自己能實際參與、有所成長。',
      '完成一次參賽經驗。希望任務與結束時間清楚，比完能留下作品，並有餘裕安排其他事情。',
      '找到值得繼續的夥伴或題目。即使不完全符合這次評選方向，仍希望有賽後延續的可能。',
    ],
  },
  {
    id: 2,
    page: 1,
    maxSelect: 1, // 單選
    question:
      '距離交件剩三天，目前作品已符合要求。隊友提出新方向，可能讓作品更有競爭力，但還沒有證據，需要每人再投入約六小時重做。\n假設你能挪出這六小時，但必須取消原本安排的休息或活動，你最接近哪個選擇？',
    options: [
      '願意嘗試大改，接受可能最後沒有比原版更好的風險。',
      '先用一小時檢查新方向是否站得住腳，有依據再決定要不要重做。',
      '不重做整體，選最有幫助的部分，在原版上做有限度的改善。',
      '維持原方向，將剩餘時間用於檢查與演練，確保穩定交件。',
    ],
  },

  // -------------------- 第 2 頁：第 03、04 題 --------------------
  {
    id: 3,
    page: 2,
    maxSelect: 1, // 單選
    question:
      '第一次開會，大家要排出未來一個月的工作量。你打開行事曆，扣掉上課、工作、社團及必要休息。\n假設你能挪出這六小時，但必須取消原本安排的休息或活動，你最接近哪個選擇？',
    options: [
      '不到 3 小時。',
      '3 小時以上、不到 6 小時。',
      '6 小時以上、不到 10 小時。',
      '10 小時以上。',
    ],
  },
  {
    id: 4,
    page: 2,
    maxSelect: 1, // 單選
    question:
      '團隊請你在下次會議前「弄清楚學生到底有沒有這個需求」，但目前沒有方法、格式或範例。假設主題是你熟悉的，你最接近哪種做法？',
    options: [
      '自己拆解問題、決定做法並開始執行，帶著結果回來討論。',
      '先提出執行方式和預計成果，和隊友確認後再做。',
      '希望先確認具體步驟、交付格式與完成標準，再依約執行。',
      '希望先和有經驗的隊友一起做一輪，再接手其中一部分。',
    ],
  },

  // -------------------- 第 3 頁：第 05 題（最多可選 2 項） --------------------
  {
    id: 5,
    page: 3,
    maxSelect: 2, // 複選（一個主要角色 + 最多一個次要角色）
    question:
      '提案方向還沒收斂、交件細節沒人檢查、原型有問題、缺少訪談對象，兩位隊友也因分工有些不愉快。\n大家決定各自認領一件事。依你過去的經驗，你最有把握先處理哪一件？\n請選一個主要角色，也可再選一個次要角色。',
    options: [
      '帶方向：整理大家的意見，協助確定優先順序、分工與決策。',
      '顧執行：列出待辦、檢查缺漏，追蹤期限，確保細節真的完成。',
      '解技術：找出原型或工具的問題，評估可行方法並處理。',
      '找資源：聯繫可能提供資訊、訪談、指導或合作機會的人。',
      '促進合作：讓沒說話的人能表達，釐清誤會，協助隊友重新進入合作狀態。',
      '目前不確定：希望先承擔一項明確任務，透過合作了解自己適合的角色。',
    ],
  },

  // -------------------- 第 4 頁：第 06 題（最多可選 3 項） --------------------
  {
    id: 6,
    page: 4,
    maxSelect: 3, // 複選（一個主要項目 + 最多兩個次要項目）
    question:
      '下週要向指導老師展示進度。以下工作中，依你目前的能力，哪一項是你最有把握實際參與製作的？\n選一個主要項目，可加選最多兩個次要項目；下一題會詢問主要項目的熟練程度。',
    options: [
      '使用者研究：訪談或問卷設計、資料整理與需求分析。',
      '商業企劃：市場與競爭分析、商業模式、基本財務估算。',
      '設計製作：視覺設計、簡報編排、介面設計或影音製作。',
      '技術實作：程式、可操作原型、資料分析或工具整合。',
      '內容表達：提案文字、簡報故事、口頭提案或問答準備。',
      '其他：________。',
    ],
  },

  // -------------------- 第 5 頁：第 07、08 題 --------------------
  {
    id: 7,
    page: 5,
    maxSelect: 1, // 單選
    question: '延續上一題的「主要項目」。假設團隊請你負責在期限內交付，你過去的實際經驗最接近哪一種？',
    options: [
      '還沒做過完整成果，需要教學或有人帶著一起做。',
      '曾完成部分工作，能參考範例製作，但遇到問題時需要協助。',
      '曾獨立完成類似成果，能自行安排步驟、處理常見問題並交付。',
      '曾在獨立完成之外，協助他人修改或解決問題，也能檢查成果品質。',
    ],
  },
  {
    id: 8,
    page: 5,
    maxSelect: 1, // 單選
    question:
      '你認為提案該服務大學生，隊友認為上班族更適合。大家重複各自的理由，討論沒有進展，距離必須決定方向還有兩天。\n你最希望接下來怎麼進行？',
    options: [
      '安排一次限時討論，大家輪流說明理由，最後依現場投票的方式決定。',
      '各自先寫下想法與依據，讓大家讀完、思考後再討論。',
      '先約定判斷標準，分頭找資料或做小測試，再比較結果。',
      '先釐清彼此真正擔心的事，確認沒有誤解，再回到方向選擇。',
    ],
  },
];

export const INITIAL_REGISTRATIONS: RegistrationRecord[] = [
  {
    ticketId: 'EVT-2026-00128',
    participantName: '張員瑛',
    email: 'yuaningchang@mail.com',
    school: '國立政治大學',
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    skills: ['UI／UX 設計', '產品企劃'],
    collabType: 'WLPT',
    teamStatus: '等待隊長回覆',
    teamName: '蟹堡王',
    registeredAt: '2026-11-18 14:22',
  },
  {
    ticketId: 'EVT-2026-00127',
    participantName: '安宥真',
    email: 'yujin@mail.com',
    school: '國立政治大學',
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    skills: ['前端開發', '行銷策略'],
    collabType: 'WDBT',
    teamStatus: '已組隊',
    teamName: '張員瑛小隊',
    registeredAt: '2026-11-18 11:05',
  },
  {
    ticketId: 'EVT-2026-00126',
    participantName: '珊迪',
    email: 'sandy@bikini.com',
    school: '國立臺灣大學',
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    skills: ['前端開發'],
    collabType: 'WDBR',
    teamStatus: '已組隊',
    teamName: '蟹堡王',
    registeredAt: '2026-11-17 19:40',
  },
];