export type UserRole = 'participant' | 'organizer';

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
  registeredCount: number; // 主辦方後台數據用
  targetCapacity: number;  // 主辦方後台數據用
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
  members: { name: string; role: string; skill: string }[];
}

export interface TeammateItem {
  id: string;
  rank: string;
  name: string;
  typeCode: string;
  quote: string;
  about: string;
  matchScore: number;
  themeColor: 'purple' | 'green' | 'orange';
  skills: string[];
  tags: string[];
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
  teamStatus: '已組隊' | '等待隊長回覆' | '個人媒合中';
  teamName?: string;
  registeredAt: string;
}