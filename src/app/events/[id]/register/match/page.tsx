'use client';

import React, { Suspense, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Copy, ArrowUpRight, HelpCircle, ChevronDown, User, Sparkles } from 'lucide-react';
import Stepper from '@/components/Stepper';
import {
  RECOMMENDED_TEAMS,
  RECOMMENDED_TEAMMATES,
  PERSONA_ROLES,
  calculateUserPersona,
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';

const THEME_BG = {
  purple: 'bg-[#D8CCF8]',
  green: 'bg-[#D7E8BA]',
  orange: 'bg-[#F3D7B6]',
};

function MatchResultContent() {
  const params = useParams();
  const { draft } = useApp();
  const eventId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

  // 依據使用者的測驗作答取得對應的 16 種角色之一
  const myPersona = useMemo(
    () => calculateUserPersona(draft.quizAnswers || {}),
    [draft.quizAnswers]
  );

  // 為其他參賽者隨機分配 16 種角色之一（確保不與自身完全重複，且每位都有獨特角色）
  const teammatesWithRandomPersona = useMemo(() => {
    const otherPool = PERSONA_ROLES.filter((p) => p.id !== myPersona.id);
    return RECOMMENDED_TEAMMATES.map((mate, index) => {
      // 使用確定性雜湊從角色池中挑選，避免 SSR/CSR 渲染不一致
      const seed = mate.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), index * 7);
      const assignedPersona = otherPool[seed % otherPool.length];
      return { ...mate, assignedPersona };
    });
  }, [myPersona.id]);

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <Stepper currentStep={3} />

      <div className="flex flex-wrap items-center gap-4 mt-4">
        <h1 className="text-3xl font-black text-gray-900">隊友一生一起走，那些日子不再有</h1>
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
        根據你的專長與合作風格，為你揭曉專屬競賽角色與合拍夥伴。
      </p>

      {/* 頂部紫色專屬 16 種角色分析卡片 */}
      <div className="bg-[#EDE9FE]/80 border border-[#634AE2]/20 rounded-3xl p-7 md:p-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* 左側：你的角色名稱、標語與完整介紹 */}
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

        {/* 右側：推薦互補角色與合作補充 */}
        <div className="lg:col-span-5 lg:border-l lg:border-purple-200 lg:pl-8 space-y-4">
          <div className="bg-white/80 rounded-2xl p-5">
            <div className="text-xs font-semibold text-gray-500">你可以優先認識的互補角色</div>
            <div className="flex flex-wrap gap-2 mt-2.5">
              {myPersona.recommendedPartners.map((partner) => (
                <span
                  key={partner}
                  className="px-3 py-1.5 rounded-xl bg-[#F3F0FF] text-[#634AE2] text-xs font-bold"
                >
                  {partner}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mt-3">
              這些角色能與你的「{myPersona.traits[0]}」形成互補，在分工與節奏上更容易達成默契。
            </p>
          </div>

          <div className="text-[11px] text-gray-500">
            合作補充：每週 3–6 小時投入時間 ｜ 系統已依角色特質為你篩選下方團隊與隊友
          </div>
        </div>
      </div>

      {/* 為你推薦的隊伍 */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">為你推薦的隊伍</h2>
            <p className="text-xs text-gray-400 mt-1">3 組推薦 ・ 同一活動內優先媒合</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-gray-100 px-3.5 py-2 rounded-xl text-xs font-medium text-gray-700"
          >
            <span>排序：契合度優先</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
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
                  href={`/events/${eventId}/register/team/${team.id}`}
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

      {/* 為你推薦的隊友（每位隊友皆隨機分配並顯示 16 種角色之一） */}
      <section className="mt-14">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">為你推薦的隊友</h2>
            <p className="text-xs text-gray-400 mt-1">3 組推薦 ・ 已依 16 種競賽角色完成互補配對</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 bg-gray-100 px-3.5 py-2 rounded-xl text-xs font-medium text-gray-700"
          >
            <span>排序：契合度優先</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {teammatesWithRandomPersona.map((mate, index) => (
            <div
              key={mate.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col"
            >
              <div
                className={`${THEME_BG[mate.themeColor]} p-6 relative h-52 flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between z-10">
                  <div>
                    <span className="text-4xl font-black text-gray-900">{mate.rank}</span>
                  </div>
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
                      {mate.assignedPersona.name}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">「{mate.assignedPersona.tagline}」</p>

                  <div className="text-[11px] text-gray-400 mt-3">現有專長</div>
                  <div className="text-xs font-medium text-gray-800 mt-1">
                    {mate.skills.join(' ・ ')}
                  </div>
                </div>

                <Link
                  href={`/events/${eventId}/register/teammate/${mate.id}?persona=${mate.assignedPersona.id}`}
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
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <HelpCircle className="w-4 h-4 text-[#634AE2]" />
            <span>找好隊友了？</span>
            <input
              type="text"
              placeholder="輸入隊友序號"
              className="border border-gray-200 rounded-full px-4 py-1.5 text-xs outline-none focus:border-[#634AE2]"
            />
          </div>

          <Link
            href={`/events/${eventId}/register`}
            className="text-xs font-medium text-[#634AE2] hover:underline inline-flex items-center gap-1"
          >
            <span>重新調整偏好</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function MatchResultPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入媒合結果中...</div>}>
      <MatchResultContent />
    </Suspense>
  );
}