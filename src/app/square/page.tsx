'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Copy,
  HelpCircle,
  Send,
  User,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Trophy,
  Calendar,
  MapPin,
} from 'lucide-react';
import {
  RECOMMENDED_TEAMS,
  RECOMMENDED_TEAMMATES,
  PERSONA_ROLES,
  getPersonaById,
  calculateUserPersona,
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { TeamItem, TeammateItem } from '@/types';

const THEME_BG = {
  purple: 'bg-[#D8CCF8]',
  green: 'bg-[#D7E8BA]',
  orange: 'bg-[#F3D7B6]',
};

// 【2026政大大胃王】專屬招募隊伍與參賽者資料
const BIG_EATER_TEAMS: TeamItem[] = [
  {
    id: 'nccu-storm-eaters',
    rank: '01',
    name: '政大暴風吸入聯盟',
    slogan: '目標十分鐘完食三碗巨無霸滷肉飯',
    about: '我們正在尋找食量驚人、節奏穩定的夥伴，一起挑戰四維堂大胃王雙人接力賽！',
    currentMembers: 1,
    maxMembers: 2,
    matchScore: 95,
    themeColor: 'orange',
    existingSkills: ['快食節奏控制', '耐辣挑戰'],
    lookingForSkills: ['甜食收尾專精', '大胃王接力隊友'],
    goalNote: '挑戰冠軍獎金與政大美食街免費餐券',
    tags: ['趣味挑戰', '食量擔當'],
    members: [{ name: '李瑞', role: '隊長', skill: '快食節奏控制', personaName: '卷哥／卷姐' }],
  },
  {
    id: 'zhinan-foodies',
    rank: '02',
    name: '指南山快樂吃貨組',
    slogan: '吃得開心最重要，順便把獎品帶回家',
    about: '比起硬拼速度，我們更享受把政大周邊隱藏版美食一次吃遍的樂趣！',
    currentMembers: 1,
    maxMembers: 2,
    matchScore: 89,
    themeColor: 'green',
    existingSkills: ['甜點胃擔當', '氣氛帶動'],
    lookingForSkills: ['鹹食主力隊友'],
    goalNote: '輕鬆完賽並紀錄美食挑戰 Vlog',
    tags: ['享受過程', '歡樂組隊'],
    members: [{ name: '金秋天', role: '隊長', skill: '甜點胃擔當', personaName: 'CHILL GUY' }],
  },
];

const BIG_EATER_TEAMMATES: TeammateItem[] = [
  {
    id: 'gaeul-eater',
    rank: '01',
    name: '金秋天',
    typeCode: 'CHILL',
    personaId: '02', // 02｜CHILL GUY
    school: '國立政治大學 傳播學院',
    quote: '甜點永遠有第二個胃可以裝',
    about: '平常就喜歡探索文山區美食，希望找一位能負責鹹食主餐的搭檔一起報名雙人賽！',
    matchScore: 94,
    themeColor: 'green',
    skills: ['甜點胃擔當', '影音紀錄', '氣氛帶動'],
    tags: ['快樂參賽', '美食探索'],
    completedEventsCount: 2,
    endorsements: [
      { label: '準時交付', count: 4 },
      { label: '團隊氣氛王', count: 5 },
    ],
  },
  {
    id: 'leeseo-eater',
    rank: '02',
    name: '李瑞',
    typeCode: 'WIN',
    personaId: '01', // 01｜卷哥／卷姐
    school: '國立政治大學 國際經營與貿易學系',
    quote: '既然要吃，就要吃到四維堂第一名！',
    about: '已經研究過歷屆大胃王配水與進食策略，尋找同樣想衝刺名次的戰友。',
    matchScore: 90,
    themeColor: 'orange',
    skills: ['快食節奏控制', '策略分配'],
    tags: ['目標導向', '高效執行'],
    completedEventsCount: 1,
    endorsements: [{ label: '執行力滿分', count: 3 }],
  },
];

interface EventSquareSection {
  eventId: string;
  eventTitle: string;
  category: string;
  dateRange: string;
  location: string;
  badgeColor: string;
  teams: TeamItem[];
  teammates: TeammateItem[];
}

const EVENT_SECTIONS: EventSquareSection[] = [
  {
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    category: '商業競賽',
    dateRange: '2026.12.19 (六) — 12.20 (日)',
    location: '政治大學・藝文中心3F',
    badgeColor: 'bg-[#EDE9FE] text-[#634AE2]',
    teams: RECOMMENDED_TEAMS,
    teammates: RECOMMENDED_TEAMMATES,
  },
  {
    eventId: 'nccu-big-eater-2026',
    eventTitle: '2026政大大胃王',
    category: '趣味活動',
    dateRange: '2026.12.12 (六)',
    location: '政治大學・四維堂',
    badgeColor: 'bg-[#FEF3C7] text-[#D97706]',
    teams: BIG_EATER_TEAMS,
    teammates: BIG_EATER_TEAMMATES,
  },
];

export default function SquarePage() {
  const { draft, registrations } = useApp();
  const [selectedEventId, setSelectedEventId] = useState('ALL');
  const [selectedSkill, setSelectedSkill] = useState('全部專長');
  const [selectedPersonaId, setSelectedPersonaId] = useState('ALL');
  const [inviteCode, setInviteCode] = useState('');

  // 取得目前登入使用者的專屬 16 種角色之一
  const myPersona = useMemo(() => {
    if (draft.quizAnswers && Object.keys(draft.quizAnswers).length > 0) {
      return calculateUserPersona(draft.quizAnswers);
    }
    const myRecord = registrations.find(
      (r) => r.participantName === draft.name || r.email === draft.email
    );
    return getPersonaById(myRecord?.personaId || '06');
  }, [draft.quizAnswers, draft.name, draft.email, registrations]);

  // 依選擇的競賽分區過濾
  const visibleSections = EVENT_SECTIONS.filter(
    (sec) => selectedEventId === 'ALL' || sec.eventId === selectedEventId
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 pb-24">
      {/* 頂部標題與邀請碼複製 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-3xl font-black text-gray-900">隊友廣場</h1>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText('QEF2RIJ492M6')}
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600"
            >
              <span>個人序號: QEF2RIJ492M6</span>
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            依不同競賽分區瀏覽正在招募夥伴的隊伍與參賽者，搭配 16 種競賽角色找到最合拍的隊友。
          </p>
        </div>

        {/* 輸入隊友序號快速組隊 */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-2 shadow-2xs">
          <HelpCircle className="w-4 h-4 text-[#634AE2]" />
          <input
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="輸入隊友序號快速邀請"
            className="text-xs outline-none w-40"
          />
          <button
            type="button"
            onClick={() => {
              if (inviteCode.trim()) {
                alert(`已向序號 ${inviteCode} 發送組隊邀請！`);
                setInviteCode('');
              }
            }}
            className="bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1 transition"
          >
            <span>邀請</span>
            <Send className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* 頂部橫幅：YOUR EVORA PERSONA ・ 你的競賽角色圖卡 */}
      <div className="bg-[#EDE9FE]/80 border border-[#634AE2]/20 rounded-3xl p-7 md:p-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#634AE2] uppercase bg-white/80 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YOUR EVORA PERSONA ・ 你的競賽角色</span>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mt-3">
            {myPersona.id}｜{myPersona.name}
          </h2>
          <p className="text-sm font-bold text-[#634AE2] mt-1.5">「{myPersona.tagline}」</p>

          <p className="text-xs text-gray-700 leading-relaxed mt-3">{myPersona.description}</p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-xs font-bold text-gray-500">核心特質：</span>
            {myPersona.traits.map((trait) => (
              <span
                key={trait}
                className="px-3 py-1 rounded-full bg-[#634AE2] text-white text-xs font-semibold"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-purple-200 lg:pl-8 space-y-4">
          <div className="bg-white/85 rounded-2xl p-5">
            <div className="text-xs font-semibold text-gray-500">你可以優先認識的互補角色</div>
            <div className="flex flex-wrap gap-2 mt-2.5">
              {myPersona.recommendedPartners.map((partner) => (
                <button
                  key={partner}
                  type="button"
                  onClick={() => {
                    const target = PERSONA_ROLES.find((p) => p.name === partner);
                    if (target) setSelectedPersonaId(target.id);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#F3F0FF] hover:bg-[#E0D7FF] text-[#634AE2] text-xs font-bold transition cursor-pointer"
                  title="點擊直接篩選此互補角色"
                >
                  {partner}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mt-3">
              這些角色能與你的「{myPersona.traits[0]}」形成互補，點擊上方互補角色可直接篩選對應隊友。
            </p>
          </div>

          <div className="text-[11px] text-gray-500">
            合作補充：每週 3–6 小時投入時間 ｜ 系統已依競賽分區與角色特質整理下方名單
          </div>
        </div>
      </div>

      {/* 全域篩選列：競賽分區、專長領域、16 種競賽角色 */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mt-6 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="appearance-none bg-gray-900 text-white rounded-xl pl-4 pr-9 py-2 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="ALL">全部競賽分區（2 場比賽）</option>
              <option value="hero-lab-2026">僅看：英雄實驗室創業競賽</option>
              <option value="nccu-big-eater-2026">僅看：2026政大大胃王</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-white absolute right-3 top-2.5 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-9 py-2 text-xs font-medium text-gray-700 outline-none cursor-pointer"
            >
              <option value="全部專長">全部專長領域</option>
              <option value="UI／UX 設計">UI／UX 設計</option>
              <option value="產品企劃">產品企劃</option>
              <option value="前端開發">前端開發</option>
              <option value="後端開發">後端開發</option>
              <option value="行銷策略">行銷策略</option>
              <option value="甜點胃擔當">甜點胃擔當</option>
              <option value="快食節奏控制">快食節奏控制</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={selectedPersonaId}
              onChange={(e) => setSelectedPersonaId(e.target.value)}
              className="appearance-none bg-[#F3F0FF] border border-[#634AE2]/30 rounded-xl pl-4 pr-9 py-2 text-xs font-semibold text-[#634AE2] outline-none cursor-pointer"
            >
              <option value="ALL">全部 16 種競賽角色</option>
              {PERSONA_ROLES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id}｜{p.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#634AE2] absolute right-3 top-2.5 pointer-events-none" />
          </div>
        </div>

        {(selectedEventId !== 'ALL' || selectedSkill !== '全部專長' || selectedPersonaId !== 'ALL') && (
          <button
            type="button"
            onClick={() => {
              setSelectedEventId('ALL');
              setSelectedSkill('全部專長');
              setSelectedPersonaId('ALL');
            }}
            className="text-xs font-semibold text-[#634AE2] hover:underline"
          >
            重設全部篩選
          </button>
        )}
      </div>

      {/* 依競賽劃分的招募大區塊 */}
      <div className="space-y-16 mt-10">
        {visibleSections.map((section, sectionIdx) => {
          const filteredTeammates = section.teammates.filter((mate) => {
            const matchSkill = selectedSkill === '全部專長' || mate.skills.includes(selectedSkill);
            const matchPersona = selectedPersonaId === 'ALL' || mate.personaId === selectedPersonaId;
            return matchSkill && matchPersona;
          });

          return (
            <section
              key={section.eventId}
              className={sectionIdx > 0 ? 'pt-12 border-t-2 border-dashed border-gray-200' : ''}
            >
              {/* 競賽分區標頭橫幅 */}
              <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${section.badgeColor}`}
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      <span>競賽專區 0{sectionIdx + 1}</span>
                    </span>
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-md">
                      {section.category}
                    </span>
                  </div>

                  <h2 className="text-2xl font-black text-gray-900">{section.eventTitle}</h2>

                  <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500 pt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#634AE2]" />
                      <span>{section.dateRange}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#634AE2]" />
                      <span>{section.location}</span>
                    </span>
                  </div>
                </div>

                <Link
                  href={`/events/${section.eventId}`}
                  className="bg-[#F3F0FF] hover:bg-[#E0D7FF] text-[#634AE2] text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 transition"
                >
                  <span>查看比賽詳情</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* 該比賽的「招募中的隊伍」 */}
              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">
                    【{section.eventTitle}】招募中的隊伍（{section.teams.length}）
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                  {section.teams.map((team, index) => (
                    <div
                      key={team.id}
                      className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col"
                    >
                      <div
                        className={`${THEME_BG[team.themeColor]} p-6 flex items-start justify-between`}
                      >
                        <div>
                          <div className="text-4xl font-black text-gray-900">{team.rank}</div>
                          <div className="text-[11px] font-semibold text-gray-700 mt-1">
                            TEAM / {team.currentMembers} / {team.maxMembers} 人
                          </div>
                        </div>
                        <div className="bg-white rounded-2xl px-3.5 py-2 text-center shadow-2xs">
                          <div className="text-lg font-black text-[#634AE2]">{team.matchScore}%</div>
                          <div className="text-[10px] text-gray-400">契合度</div>
                        </div>
                      </div>

                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">{team.name}</h4>
                          <p className="text-xs text-gray-500 mt-1">{team.slogan}</p>

                          <div className="mt-4">
                            <div className="text-[11px] text-gray-400">現有專長</div>
                            <div className="text-xs font-medium text-gray-800 mt-1">
                              {team.existingSkills.join(' ・ ')}
                            </div>
                          </div>

                          <div className="mt-4">
                            <div className="text-xs font-semibold text-[#634AE2]">
                              尋找 {team.lookingForSkills.join('、')}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">{team.goalNote}</div>
                          </div>
                        </div>

                        <Link
                          href={`/events/${section.eventId}/register/team/${team.id}`}
                          className={`mt-6 w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                            index === 0
                              ? 'bg-[#634AE2] text-white hover:bg-[#5239D1]'
                              : 'bg-[#EDE9FE] text-[#634AE2] hover:bg-[#E0D7FF]'
                          }`}
                        >
                          <span>認識隊伍</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 該比賽的「尋找隊友的參賽者」 */}
              <div className="mt-9">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">
                    【{section.eventTitle}】尋找隊友的參賽者（{filteredTeammates.length}）
                  </h3>
                </div>

                {filteredTeammates.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                    {filteredTeammates.map((mate, index) => {
                      const persona = getPersonaById(mate.personaId);

                      return (
                        <div
                          key={mate.id}
                          className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col"
                        >
                          <div
                            className={`${THEME_BG[mate.themeColor]} p-6 relative h-52 flex flex-col justify-between`}
                          >
                            <div className="flex items-start justify-between z-10">
                              <span className="text-4xl font-black text-gray-900">{mate.rank}</span>
                              <div className="bg-white rounded-2xl px-3.5 py-2 text-center shadow-2xs">
                                <div className="text-lg font-black text-[#634AE2]">
                                  {mate.matchScore}%
                                </div>
                                <div className="text-[10px] text-gray-400">契合度</div>
                              </div>
                            </div>
                            <div className="flex justify-center translate-y-6 opacity-80">
                              <User className="w-32 h-32 text-white fill-white" />
                            </div>
                          </div>

                          <div className="p-6 flex-1 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-lg font-bold text-gray-900">{mate.name}</h4>
                                <span className="text-xs font-bold text-[#634AE2] bg-[#F3F0FF] px-2.5 py-1 rounded-lg">
                                  {persona.name}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">「{persona.tagline}」</p>

                              {/* 核心特質標籤 */}
                              <div className="flex flex-wrap gap-1.5 mt-3">
                                {persona.traits.map((trait) => (
                                  <span
                                    key={trait}
                                    className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[11px] font-medium"
                                  >
                                    #{trait}
                                  </span>
                                ))}
                              </div>

                              <div className="text-[11px] text-gray-400 mt-4">現有專長</div>
                              <div className="text-xs font-medium text-gray-800 mt-1">
                                {mate.skills.join(' ・ ')}
                              </div>
                            </div>

                            <Link
                              href={`/events/${section.eventId}/register/teammate/${mate.id}?persona=${persona.id}`}
                              className={`mt-6 w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                                index === 0
                                  ? 'bg-[#634AE2] text-white hover:bg-[#5239D1]'
                                  : 'bg-[#EDE9FE] text-[#634AE2] hover:bg-[#E0D7FF]'
                              }`}
                            >
                              <span>認識隊友</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl border border-gray-100 p-8 text-center mt-4">
                    <p className="text-xs text-gray-500">
                      此競賽目前沒有符合「{selectedSkill}」或指定角色篩選的參賽者。
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}