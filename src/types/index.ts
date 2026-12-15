export type UserRole = 'participant' | 'organizer';

export interface PersonaRoleItem {
  id: string; // '01' ~ '16'
  name: string; // 例如：'卷哥／卷姐'
  tagline: string; // 副標金句
  description: string; // 完整角色說明
  traits: string[]; // 核心特質（3 項）
  recommendedPartners: string[]; // 推薦互補角色名稱
}

export interface EventItem {
  id: string;
  title: string;
  category: '商業競賽' | '趣味活動' | '藝術競賽';
  tags: string[];
  organizer: string;
  deadline: string;
  dateRange: string;
  location: string;
  eligibility: string;
  teamSize: string;
  fee: string;
  feeNote?: string;
  status: '報名中' | '已截止';
  bannerUrl: string;
  headline: string;
  description: string;
  registeredCount: number;
  targetCapacity: number;
  teamsFormedCount: number;
}

export interface TeamItem {
  id: string;
  rank: string;
  name: string;
  slogan: string;
  about: string;
  currentMembers: number;
  maxMembers: number;
  matchScore: number;
  themeColor: 'purple' | 'green' | 'orange';
  existingSkills: string[];
  lookingForSkills: string[];
  goalNote: string;
  tags: string[];
  members: { name: string; role: string; skill: string; personaName?: string }[];
}

export interface TeammateItem {
  id: string;
  rank: string;
  name: string;
  typeCode: string;
  personaId: string; // 對應 16 種角色 ID ('01' ~ '16')
  school: string;
  quote: string;
  about: string;
  matchScore: number;
  themeColor: 'purple' | 'green' | 'orange';
  skills: string[];
  tags: string[];
  linkedinUrl?: string;
  portfolioUrl?: string;
  cvFileName?: string;
  completedEventsCount: number;
  endorsements: { label: string; count: number }[];
}

export interface RegistrationRecord {
  ticketId: string;
  participantName: string;
  email: string;
  school: string;
  eventId: string;
  eventTitle: string;
  skills: string[];
  collabType: string;
  personaId: string; // 對應 16 種角色 ID ('01' ~ '16')
  teamStatus: '已組隊' | '等待隊長回覆' | '個人媒合中';
  teamName?: string;
  registeredAt: string;
}
export interface TeammateReviewRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  teammateName: string;
  teammateRole: string;
  selectedTags: string[];
  comment?: string;
  createdAt: string;
}