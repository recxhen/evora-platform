'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Copy, ArrowUpRight, HelpCircle, ChevronDown, User } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { RECOMMENDED_TEAMS, RECOMMENDED_TEAMMATES } from '@/data/mockData';

const THEME_BG = {
  purple: 'bg-[#D8CCF8]',
  green: 'bg-[#D7E8BA]',
  orange: 'bg-[#F3D7B6]',
};

function MatchResultContent() {
  const params = useParams();
  const eventId = Array.isArray(params?.id) ? params.id[0] : (params?.id as string);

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
        根據你的專長與合作風格，為你找到這些合拍的團隊。
      </p>

      <div className="bg-[#EDE9FE]/70 rounded-3xl p-7 mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#634AE2] uppercase">
            YOUR COLLABORATION STYLE
          </span>
          <h2 className="text-2xl font-black text-gray-900 mt-1">你的參賽類型：WLPT</h2>
          <p className="text-xs text-gray-600 mt-2">
            爭取名次、協調方向、擅長提案、喜歡直接討論。
          </p>
        </div>

        <div className="lg:border-l lg:border-purple-200 lg:pl-8">
          <div className="text-xs text-gray-500">你可以優先認識</div>
          <div className="text-sm font-bold text-[#634AE2] mt-1">
            WDBT／WDBR
            <br />
            同樣以名次為優先，並能補上實作與交付角色。實際是否適合，還要確認技能缺口與可投入時間。
          </div>
          <div className="text-[11px] text-gray-400 mt-2">
            合作補充：每週 3–6 小時投入時間 ｜ 提案技能可獨立交付 ｜ 願有限度追加修改時間
          </div>
        </div>
      </div>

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

      <section className="mt-14">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">為你推薦的隊友</h2>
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
          {RECOMMENDED_TEAMMATES.map((mate, index) => (
            <div
              key={mate.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs flex flex-col"
            >
              <div className={`${THEME_BG[mate.themeColor]} p-6 relative h-52 flex flex-col justify-between`}>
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
                  <h3 className="text-lg font-bold text-gray-900">
                    {mate.name} / {mate.typeCode}
                  </h3>
                  <div className="text-[11px] text-gray-400 mt-3">現有專長</div>
                  <div className="text-xs font-medium text-gray-800 mt-1">
                    {mate.skills.join(' ・ ')}
                  </div>
                </div>

                <Link
                  href={`/events/${eventId}/register/teammate/${mate.id}`}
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