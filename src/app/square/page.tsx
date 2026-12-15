'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Copy, HelpCircle, Send, User, ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import {
  RECOMMENDED_TEAMS,
  RECOMMENDED_TEAMMATES,
  PERSONA_ROLES,
  getPersonaById,
  calculateUserPersona,
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';

const THEME_BG = {
  purple: 'bg-[#D8CCF8]',
  green: 'bg-[#D7E8BA]',
  orange: 'bg-[#F3D7B6]',
};

export default function SquarePage() {
  const { draft, registrations } = useApp();
  const [selectedEvent, setSelectedEvent] = useState('英雄實驗室創業競賽');
  const [selectedSkill, setSelectedSkill] = useState('全部專長');
  const [selectedPersonaId, setSelectedPersonaId] = useState('ALL');
  const [inviteCode, setInviteCode] = useState('');

  // 取得目前登入使用者的專屬 16 種角色之一（優先讀取剛做完的測驗答案，否則讀取報名紀錄）
  const myPersona = useMemo(() => {
    if (draft.quizAnswers && Object.keys(draft.quizAnswers).length > 0) {
      return calculateUserPersona(draft.quizAnswers);
    }
    const myRecord = registrations.find(
      (r) => r.participantName === draft.name || r.email === draft.email
    );
    return getPersonaById(myRecord?.personaId || '06');
  }, [draft.quizAnswers, draft.name, draft.email, registrations]);

  // 根據專長與 16 種競賽角色篩選隊友
  const filteredTeammates = RECOMMENDED_TEAMMATES.filter((mate) => {
    const matchSkill = selectedSkill === '全部專長' || mate.skills.includes(selectedSkill);
    const matchPersona = selectedPersonaId === 'ALL' || mate.personaId === selectedPersonaId;
    return matchSkill && matchPersona;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 pb-20">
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
            瀏覽同場競賽中正在尋找夥伴的隊伍與參賽者，依 16 種競賽角色尋找最合拍的隊友。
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
        {/* 左側：角色編號、名稱、金句、完整描述與核心特質 */}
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

          {/* 核心特質標籤 */}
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

        {/* 右側：白色互補角色卡片與合作補充 */}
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
            合作補充：每週 3–6 小時投入時間 ｜ 系統已依角色特質為你篩選下方團隊與隊友
          </div>
        </div>
      </div>

      {/* 篩選列：競賽、專長領域、16 種競賽角色 */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 mt-6 flex flex-wrap items-center gap-4 shadow-2xs">
        <div className="relative">
          <select
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-9 py-2 text-xs font-medium text-gray-700 outline-none cursor-pointer"
          >
            <option value="英雄實驗室創業競賽">英雄實驗室創業競賽</option>
            <option value="2026政大大胃王">2026政大大胃王</option>
            <option value="法國皇家 AI for Pets 創新徵件計畫">法國皇家 AI for Pets</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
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
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-2.5 pointer-events-none" />
        </div>

        {/* 16 種競賽角色篩選下拉選單 */}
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

      {/* 招募中的隊伍 */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">招募中的隊伍</h2>
            <p className="text-xs text-gray-400 mt-1">{RECOMMENDED_TEAMS.length} 組隊伍正在招募夥伴</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {RECOMMENDED_TEAMS.map((team, index) => (
            <div
              key={team.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col"
            >
              <div className={`${THEME_BG[team.themeColor]} p-6 flex items-start justify-between`}>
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
                  <h3 className="text-lg font-bold text-gray-900">{team.name}</h3>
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
                  href={`/events/hero-lab-2026/register/team/${team.id}`}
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
      </section>

      {/* 尋找隊友的參賽者（顯示 16 種競賽角色之一） */}
      <section className="mt-14">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">尋找隊友的參賽者</h2>
            <p className="text-xs text-gray-400 mt-1">
              共 {filteredTeammates.length} 位參賽者 ・ 皆已完成 16 種競賽角色測驗
            </p>
          </div>
        </div>

        {filteredTeammates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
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
                        <div className="text-lg font-black text-[#634AE2]">{mate.matchScore}%</div>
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
                        <h3 className="text-lg font-bold text-gray-900">{mate.name}</h3>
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
                      href={`/events/hero-lab-2026/register/teammate/${mate.id}?persona=${persona.id}`}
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
          <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center mt-5">
            <p className="text-sm text-gray-500">目前沒有符合此角色與專長條件的參賽者。</p>
            <button
              type="button"
              onClick={() => {
                setSelectedSkill('全部專長');
                setSelectedPersonaId('ALL');
              }}
              className="mt-3 text-xs font-semibold text-[#634AE2] hover:underline"
            >
              重設篩選條件
            </button>
          </div>
        )}
      </section>
    </div>
  );
}