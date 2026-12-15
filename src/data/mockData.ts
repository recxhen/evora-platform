import { EventItem, TeamItem, TeammateItem, RegistrationRecord, PersonaRoleItem } from '@/types';

// ============================================================================
// 0. EVORA｜16 種競賽隊友角色定義
// ============================================================================
export const PERSONA_ROLES: PersonaRoleItem[] = [
  {
    id: '01',
    name: '卷哥／卷姐',
    tagline: '既然都參加了，那就努力拿個名次吧！',
    description:
      '你對競賽成果有一定的追求，不滿足於只是完成作品。只要有機會讓提案變得更好，你就願意多花一些時間與心力，和隊友一起挑戰更高的目標。',
    traits: ['成果導向', '追求突破', '積極投入'],
    recommendedPartners: ['Deadline 警察', '沉默殺手', 'PITCH 霸主'],
  },
  {
    id: '02',
    name: 'CHILL GUY',
    tagline: '比起非贏不可，更享受一起完成一件事。',
    description:
      '你重視參賽過程中的體驗與收穫，不會只用名次衡量一場比賽的價值。你希望在合理的時間與壓力下，和隊友一起完成有意義的作品。',
    traits: ['經驗導向', '彈性合作', '重視平衡'],
    recommendedPartners: ['和事佬', '腦洞王', '斜槓青年'],
  },
  {
    id: '03',
    name: '未來CEO',
    tagline: '比賽會結束，但好點子不一定要停在這裡。',
    description:
      '對你而言，競賽不只是一次短期挑戰，更是探索未來可能性的機會。你希望找到值得深入發展的題目，也期待遇見能夠在賽後繼續並肩前進的夥伴。',
    traits: ['長期思考', '機會探索', '持續發展'],
    recommendedPartners: ['商業鬼才', '沉默殺手', '社牛'],
  },
  {
    id: '04',
    name: '斜槓青年',
    tagline: '每參加一次比賽，就想解鎖一項新技能。',
    description:
      '你對不同領域充滿好奇心，不喜歡將自己限制在單一專業。你願意嘗試不熟悉的任務，透過實際參與與隊友交流，逐步拓展自己的能力與視野。',
    traits: ['跨域學習', '勇於嘗試', '開放探索'],
    recommendedPartners: ['凱瑞王', '天選組長', '美感救星'],
  },
  {
    id: '05',
    name: '腦洞王',
    tagline: '別急著定案，說不定還有更有趣的做法！',
    description:
      '你喜歡跳脫既有框架，從不同角度思考問題。即使團隊已經有了初步方向，你仍願意探索其他可能性，為作品帶來新的想法與突破。',
    traits: ['創意發想', '開放思考', '突破框架'],
    recommendedPartners: ['人體 AI', '天選組長', '商業鬼才'],
  },
  {
    id: '06',
    name: '天選組長',
    tagline: '大家都有想法，而你知道怎麼讓大家一起前進。',
    description:
      '你習慣從團隊的整體目標出發，協助大家釐清方向、排列優先順序。當團隊陷入討論或猶豫不決時，你傾向主動推動決策，讓想法進入下一個執行階段。',
    traits: ['方向掌握', '決策推動', '團隊領導'],
    recommendedPartners: ['Deadline 警察', '沉默殺手', '腦洞王'],
  },
  {
    id: '07',
    name: 'Deadline 警察',
    tagline: '再好的點子，也要來得及交出去。',
    description:
      '你重視團隊的執行效率與交付品質，習慣掌握時程、確認分工及追蹤任務。你希望每個階段都有明確的成果，避免團隊在最後一刻陷入混亂。',
    traits: ['時程管理', '任務追蹤', '穩定執行'],
    recommendedPartners: ['腦洞王', 'PITCH 霸主', '美感救星'],
  },
  {
    id: '08',
    name: '單操玩家',
    tagline: '分工說清楚，剩下的就交給我。',
    description:
      '你偏好明確的任務範圍與自主作業空間。比起頻繁地共同討論，你更希望在確認目標後，按照自己的節奏完成工作，再與隊友整合成果。',
    traits: ['自主作業', '明確分工', '專注執行'],
    recommendedPartners: ['天選組長', 'Deadline 警察', '和事佬'],
  },
  {
    id: '09',
    name: '凱瑞王',
    tagline: '哪裡需要幫忙，就往哪裡補位。',
    description:
      '你不只關心自己負責的任務，也在意整個團隊能否順利完成作品。當隊友遇到困難或進度落後時，你傾向在能力與時間允許的情況下主動支援，協助團隊度過難關。',
    traits: ['主動補位', '彈性支援', '團隊責任感'],
    recommendedPartners: ['斜槓青年', 'PITCH 霸主', '未來CEO'],
  },
  {
    id: '10',
    name: '和事佬',
    tagline: '意見可以不同，但大家還是能一起前進。',
    description:
      '你重視團隊成員之間的理解與合作關係。面對意見分歧時，你傾向先了解彼此的想法與顧慮，再尋找能兼顧不同需求的解決方式，協助團隊建立共識。',
    traits: ['傾聽理解', '溝通協調', '共識建立'],
    recommendedPartners: ['卷哥／卷姐', '單操玩家', '腦洞王'],
  },
  {
    id: '11',
    name: '人體 AI',
    tagline: '與其一直猜，不如找點證據來看看。',
    description:
      '你習慣透過資料、案例與實際測試理解問題。當團隊對某個方向沒有把握時，你傾向蒐集資訊、整理分析，為討論與決策提供更具體的依據。',
    traits: ['資訊蒐集', '邏輯分析', '證據導向'],
    recommendedPartners: ['腦洞王', '商業鬼才', 'PITCH 霸主'],
  },
  {
    id: '12',
    name: '社牛',
    tagline: '團隊缺的資源，說不定聊一聊就找到了。',
    description:
      '你樂於與不同的人建立連結，也願意主動接觸團隊以外的資源。不論是尋找受訪者、請教業師，還是聯繫潛在合作夥伴，你都願意透過交流為團隊創造新的機會。',
    traits: ['對外溝通', '人際連結', '資源探索'],
    recommendedPartners: ['人體 AI', '沉默殺手', '未來CEO'],
  },
  {
    id: '13',
    name: '沉默殺手',
    tagline: '比起說要做什麼，你更喜歡直接做出來。',
    description:
      '你偏好透過實際行動展現自己的價值，對技術實作、工具應用或解決執行問題特別有興趣。你享受專注完成任務的過程，並希望將團隊的想法轉化為具體成果。',
    traits: ['技術實作', '專注投入', '問題解決'],
    recommendedPartners: ['天選組長', '美感救星', 'PITCH 霸主'],
  },
  {
    id: '14',
    name: '美感救星',
    tagline: '好的內容，值得被更好的方式呈現。',
    description:
      '你對視覺呈現與設計細節特別敏感，喜歡將抽象的想法轉化為具體、有吸引力的作品。無論是簡報、產品介面或影音內容，你都希望透過設計提升整體作品的質感與理解度。',
    traits: ['視覺思考', '設計表達', '細節掌握'],
    recommendedPartners: ['沉默殺手', '人體 AI', 'PITCH 霸主'],
  },
  {
    id: '15',
    name: '商業鬼才',
    tagline: '點子很棒，但市場真的需要嗎？',
    description:
      '你習慣從市場需求、使用者價值與商業可行性的角度思考問題。比起單純提出一個有趣的概念，你更想知道它能解決什麼問題、如何創造價值，以及未來是否有持續發展的可能。',
    traits: ['市場思維', '商業分析', '策略規劃'],
    recommendedPartners: ['腦洞王', '沉默殺手', '美感救星'],
  },
  {
    id: '16',
    name: 'PITCH 霸主',
    tagline: '不只要做得好，還要讓別人知道好在哪裡。',
    description:
      '你喜歡將複雜的資訊整理成清楚、有說服力的故事。你重視提案的邏輯、表達方式與聽眾反應，希望讓團隊的努力與作品價值被更多人理解。',
    traits: ['故事敘事', '提案表達', '觀點傳遞'],
    recommendedPartners: ['沉默殺手', '人體 AI', '美感救星'],
  },
];

// 根據 ID 取得角色完整資料
export function getPersonaById(id?: string): PersonaRoleItem {
  return PERSONA_ROLES.find((p) => p.id === id) || PERSONA_ROLES[5]; // 預設 06｜天選組長
}

// 根據問卷作答計算使用者專屬角色
export function calculateUserPersona(answers: Record<number, number[]>): PersonaRoleItem {
  const entries = Object.entries(answers);
  if (entries.length === 0) {
    return PERSONA_ROLES[5]; // 預設 06｜天選組長
  }

  const q1 = answers[1]?.[0];
  const q5Main = answers[5]?.[0];
  const q6Main = answers[6]?.[0];

  // 優先依據第 06 題主要分工任務映射對應專長角色
  if (q6Main === 3) return PERSONA_ROLES[12]; // 13｜沉默殺手（技術實作）
  if (q6Main === 2) return PERSONA_ROLES[13]; // 14｜美感救星（視覺設計）
  if (q6Main === 1) return PERSONA_ROLES[14]; // 15｜商業鬼才（商業企劃）
  if (q6Main === 4) return PERSONA_ROLES[15]; // 16｜PITCH 霸主（提案表達）
  if (q6Main === 0) return PERSONA_ROLES[10]; // 11｜人體 AI（使用者研究）

  // 其次依據第 05 題主要團隊角色映射
  if (q5Main === 0) return PERSONA_ROLES[5]; // 06｜天選組長
  if (q5Main === 1) return PERSONA_ROLES[4]; // 05｜腦洞王
  if (q5Main === 2) return PERSONA_ROLES[6]; // 07｜Deadline 警察
  if (q5Main === 3) return PERSONA_ROLES[8]; // 09｜凱瑞王
  if (q5Main === 4) return PERSONA_ROLES[11]; // 12｜社牛

  // 再次依據第 01 題參賽動機映射
  if (q1 === 0) return PERSONA_ROLES[0]; // 01｜卷哥／卷姐
  if (q1 === 1) return PERSONA_ROLES[3]; // 04｜斜槓青年
  if (q1 === 2) return PERSONA_ROLES[1]; // 02｜CHILL GUY
  if (q1 === 3) return PERSONA_ROLES[2]; // 03｜未來CEO

  const sum = entries.reduce((acc, [k, v]) => acc + Number(k) + (v[0] ?? 0), 0);
  return PERSONA_ROLES[sum % PERSONA_ROLES.length];
}

// 為其他參賽者分配 16 種角色之一（使用確定性雜湊避免 SSR/CSR Hydration 不一致）
export function assignRandomPersonaForUser(userId: string, excludePersonaId?: string): PersonaRoleItem {
  const pool = excludePersonaId
    ? PERSONA_ROLES.filter((p) => p.id !== excludePersonaId)
    : PERSONA_ROLES;
  const seed = userId.split('').reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 3), 0);
  return pool[seed % pool.length];
}

// ============================================================================
// 1. 活動列表資料
// ============================================================================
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

// ============================================================================
// 2. 推薦隊伍資料
// ============================================================================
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
      { name: '珊迪', role: '隊長', skill: '前端開發', personaName: '沉默殺手' },
      { name: '章魚哥', role: '隊員', skill: '後端開發', personaName: '單操玩家' },
      { name: '海綿寶寶', role: '隊員', skill: '行銷策略', personaName: '社牛' },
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
      { name: '花花', role: '隊長', skill: '產品企劃', personaName: '天選組長' },
      { name: '泡泡', role: '隊員', skill: 'UI／UX 設計', personaName: '美感救星' },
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
      { name: '阿寶', role: '隊長', skill: '行銷策略', personaName: '卷哥／卷姐' },
      { name: '老皮', role: '隊員', skill: '前端開發', personaName: 'CHILL GUY' },
      { name: '艾薇爾', role: '隊員', skill: '後端開發', personaName: '腦洞王' },
    ],
  },
];

// ============================================================================
// 3. 推薦隊友資料（含 LinkedIn、作品集、CV、過往正向認證與 16 種角色 ID）
// ============================================================================
export const RECOMMENDED_TEAMMATES: TeammateItem[] = [
  {
    id: 'yujin',
    rank: '01',
    name: '安宥真',
    typeCode: 'WDBT',
    personaId: '16', // 16｜PITCH 霸主
    school: '國立政治大學 企業管理學系',
    quote: '白日依山盡 黃河入海流',
    about: '我對產品企劃、介面設計等領域很感興趣，希望能這場比賽中找到志同道合的朋友們',
    matchScore: 96,
    themeColor: 'purple',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['創新開發', '開放討論', '每週線下會議'],
    linkedinUrl: 'https://www.linkedin.com',
    portfolioUrl: 'https://www.figma.com',
    cvFileName: 'An_Yujin_Resume_2026.pdf',
    completedEventsCount: 3,
    endorsements: [
      { label: '準時交付', count: 5 },
      { label: '簡報神隊友', count: 4 },
      { label: '回應迅速', count: 3 },
    ],
  },
  {
    id: 'rei',
    rank: '02',
    name: '直井怜',
    typeCode: 'WDBT',
    personaId: '14', // 14｜美感救星
    school: '國立政治大學 廣告學系',
    quote: '把每個細節做到極致溫柔',
    about: '擅長使用者訪談與商業簡報視覺化，希望能負責產品故事線與 Pitch 呈現。',
    matchScore: 91,
    themeColor: 'green',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['簡報視覺', '用戶研究'],
    linkedinUrl: 'https://www.linkedin.com',
    portfolioUrl: 'https://www.behance.net',
    completedEventsCount: 2,
    endorsements: [
      { label: '視覺美感佳', count: 4 },
      { label: '善於傾聽', count: 3 },
    ],
  },
  {
    id: 'liz',
    rank: '03',
    name: 'Liz',
    typeCode: 'WDBR',
    personaId: '13', // 13｜沉默殺手
    school: '國立臺灣大學 資訊工程學系',
    quote: '穩紮穩打完成每一次交付',
    about: '有多次黑客松與商業競賽經驗，熟悉前後端串接與資料庫設計。',
    matchScore: 91,
    themeColor: 'orange',
    skills: ['前端開發', '後端開發', '行銷策略'],
    tags: ['技術實作', '穩定交付'],
    portfolioUrl: 'https://github.com',
    cvFileName: 'Liz_Tech_CV.pdf',
    completedEventsCount: 4,
    endorsements: [
      { label: '技術救援王', count: 6 },
      { label: '準時交付', count: 5 },
    ],
  },
];

// ============================================================================
// 4. 合作風格小測驗題庫（共 8 題，分 5 頁顯示）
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
    maxSelect: 1,
    question: '這次參賽，你最想獲得什麼？',
    options: [
      '爭取名次。',
      '學會新技能。',
      '累積參賽經驗。',
      '為賽後繼續發展專案找方向或夥伴。',
    ],
  },
  {
    id: 2,
    page: 1,
    maxSelect: 1,
    question: '離交件剩三天。作品已符合要求，但隊友提出一個可能更好的方向。你會怎麼做？',
    options: [
      '採用新方向，大幅重做。',
      '先花一小時驗證新方向，再決定要不要大改。',
      '保留原架構，只改最有幫助的部分。',
      '維持原版，把時間留給檢查和演練。',
    ],
  },

  // -------------------- 第 2 頁：第 03、04 題 --------------------
  {
    id: 3,
    page: 2,
    maxSelect: 1,
    question: '包含開會和完成任務，你每週能穩定投入多少時間？',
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
    maxSelect: 1,
    question: '距離交件還有一個月，團隊已經確定提案方向。你最希望接下來如何合作？',
    options: [
      '固定時間實體碰面，一起討論並完成工作，過程中隨時調整方向。',
      '確認各自的分工後，獨立完成任務，在約定時間整合成果。',
      '依照各階段的任務需求，彈性安排共同討論、協作或獨立作業。',
    ],
  },

  // -------------------- 第 3 頁：第 05 題（最多可選 2 項） --------------------
  {
    id: 5,
    page: 3,
    maxSelect: 2,
    question: '在團隊裡，你最想扮演哪些角色？\n請選一個主要角色和一個次要角色。',
    options: [
      '帶方向｜釐清目標、做出決策。',
      '想點子｜提出創意、探索不同解法。',
      '顧進度｜安排分工、追蹤進度與整合成果。',
      '解問題｜找出問題、協助排除執行障礙。',
      '找資源｜建立對外連結、爭取合作機會。',
    ],
  },

  // -------------------- 第 4 頁：第 06 題（最多可選 2 項） --------------------
  {
    id: 6,
    page: 4,
    maxSelect: 2,
    question: '如果現在要分工，你最想接哪些任務？\n請選一個主要項目和一個次要項目。',
    options: [
      '使用者研究｜做訪談或問卷，找出使用者的需求。',
      '商業企劃｜分析市場與競品，規劃商業模式。',
      '視覺設計｜設計介面、簡報版面或影音。',
      '技術實作｜寫程式、串接工具，做出能操作的原型。',
      '提案表達｜寫提案、安排簡報故事，準備上台與問答。',
    ],
  },

  // -------------------- 第 5 頁：第 07、08 題 --------------------
  {
    id: 7,
    page: 5,
    maxSelect: 1,
    question: '距離交件剩一週，一位隊友未能如期完成任務，已經影響到團隊的後續進度。你會怎麼做？',
    options: [
      '主動分擔對方尚未完成的工作，確保團隊能如期交件。',
      '和對方確認遇到的困難，一起重新協調任務分工與交付時間。',
      '持續追蹤對方的進度並提醒交付期限，同時優先完成自己負責的工作。',
    ],
  },
  {
    id: 8,
    page: 5,
    maxSelect: 1,
    question: '團隊對提案方向有分歧時，你最希望大家先怎麼做？',
    options: [
      '先談做法｜直接討論各方案的優缺點，儘快決定下一步。',
      '先聽顧慮｜了解每位隊友在意或擔心什麼，再找大家都能接受的做法。',
      '先找證據｜大家分頭查資料或做小測試，再根據結果判斷哪個方案較可行。',
    ],
  },
];

// ============================================================================
// 5. 主辦方後台與「我的報名」紀錄資料
// ============================================================================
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
    personaId: '06', // 06｜天選組長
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
    personaId: '16', // 16｜PITCH 霸主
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
    personaId: '13', // 13｜沉默殺手
    teamStatus: '已組隊',
    teamName: '蟹堡王',
    registeredAt: '2026-11-17 19:40',
  },
];
// ============================================================================
// 6. 已參加過且已結束的比賽紀錄（供「我的報名」頁面回顧與評價隊友）
// ============================================================================
export interface PastEventParticipation {
  id: string;
  eventId: string;
  eventTitle: string;
  category: string;
  dateRange: string;
  location: string;
  teamName: string;
  awardNote?: string;
  teammates: {
    name: string;
    role: string;
    personaId: string;
  }[];
}

export const PAST_PARTICIPATED_EVENTS: PastEventParticipation[] = [
  {
    id: 'past-2026-fall-case',
    eventId: 'nccu-case-2026-fall',
    eventTitle: '2026 政大商業個案分析大賽',
    category: '商業競賽',
    dateRange: '2026.10.17 (六) — 10.18 (日)',
    location: '政治大學・商學院玉山國際廳',
    teamName: '深夜不睡覺小隊',
    awardNote: '決賽佳作獎',
    teammates: [
      { name: '安宥真', role: '商業分析・簡報提案', personaId: '16' },
      { name: '直井怜', role: '視覺設計・使用者研究', personaId: '14' },
      { name: 'Liz', role: '數據建模・技術原型', personaId: '13' },
    ],
  },
  {
    id: 'past-2026-summer-hack',
    eventId: 'taipei-youth-hack-2026',
    eventTitle: '2026 青年智慧城市黑客松',
    category: '商業競賽',
    dateRange: '2026.08.22 (六) — 08.23 (日)',
    location: '松山文創園區・多功能展演廳',
    teamName: '木柵線第一排',
    awardNote: '完賽認證',
    teammates: [
      { name: '金秋天', role: '專案管理・時程控管', personaId: '07' },
      { name: '張瑞', role: '前端互動開發', personaId: '05' },
    ],
  },
];