'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Copy, HelpCircle, Send, User, ArrowUpRight, ChevronDown } from 'lucide-react';
import { RECOMMENDED_TEAMS, RECOMMENDED_TEAMMATES } from '@/data/mockData';

const THEME_BG = {
  purple: 'bg-[#D8CCF8]',
  green: 'bg-[#D7E8BA]',
  orange: 'bg-[#F3D7B6]',
};

export default function TeammateSquarePage() {
  const [chatInput, setChatInput] = useState('我想要退出');
  const [chatHistory, setChatHistory] = useState<{ sender: string; text: string }[]>([]);

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatHistory((prev) => [...prev, { sender: '張員瑛', text: chatInput }]);
    setChatInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      {/* 合作風格摘要卡 */}
      <div className="bg-[#EDE9FE]/70 rounded-3xl p-7 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <span className="text-[11px] font-bold tracking-wider text-[#634AE2] uppercase">
            YOUR COLLABORATION STYLE
          </span>
          <h1 className="text-2xl font-black text-gray-900 mt-1">你的參賽類型：WLPT</h1>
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

      {/* 我的隊伍 */}
      <section>
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-2xl font-black text-gray-900">我的隊伍</h2>
          <span className="inline-flex items-center gap-1 text-xs text-gray-400">
            個人序號: QEF2RIJ492M6 <Copy className="w-3.5 h-3.5" />
          </span>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <HelpCircle className="w-4 h-4 text-[#634AE2]" />
            <span>找好隊友了？</span>
            <input
              type="text"
              placeholder="輸入隊友序號"
              className="border border-gray-200 rounded-full px-4 py-1 text-xs outline-none"
            />
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1">邀請不同的隊友一起加入吧！</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
          {[
            { name: '張員瑛', code: 'WLPT', role: '隊長' },
            { name: '安宥真', code: 'WDBT', role: '隊員' },
          ].map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs"
            >
              <div className="bg-[#D8CCF8] h-48 flex items-end justify-center overflow-hidden">
                <User className="w-40 h-40 text-white fill-white translate-y-4" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name} / {member.code}
                  </h3>
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-[#EDE9FE] text-[#634AE2] rounded-full">
                    {member.role}
                  </span>
                </div>
                <div className="text-[11px] text-gray-400 mt-3">現有專長</div>
                <div className="text-xs font-medium text-gray-800 mt-1">
                  前端開發 ・ 後端開發 ・ 行銷策略
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 隊伍聊天室 */}
      <section className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs">
        <div className="bg-[#D8CCF8] px-6 py-4">
          <h2 className="text-base font-bold text-gray-900">隊伍聊天室</h2>
        </div>

        <div className="p-6 min-h-[200px] space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
              <User className="w-4 h-4 text-[#634AE2]" />
            </div>
            <div>
              <div className="text-xs text-[#634AE2] font-medium">安宥真・隊員</div>
              <div className="mt-1 bg-gray-200 rounded-2xl px-4 py-2.5 inline-flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-75" />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-150" />
              </div>
            </div>
          </div>

          {chatHistory.map((msg, i) => (
            <div key={i} className="text-right">
              <span className="inline-block bg-[#634AE2] text-white text-xs px-4 py-2 rounded-2xl">
                {msg.text}
              </span>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center border border-gray-200 rounded-2xl px-4 py-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              className="flex-1 text-xs outline-none"
            />
            <button
              type="button"
              onClick={handleSendChat}
              className="text-gray-500 hover:text-[#634AE2]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 為你推薦的隊伍 */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">為你推薦的隊伍</h2>
            <p className="text-xs text-gray-400 mt-1">3 組推薦 ・ 同一活動內優先媒合</p>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3.5 py-2 rounded-xl text-xs text-gray-700">
            排序：契合度優先 <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {RECOMMENDED_TEAMS.map((team, index) => (
            <div
              key={team.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs"
            >
              <div className={`${THEME_BG[team.themeColor]} p-6 flex items-start justify-between`}>
                <div>
                  <div className="text-4xl font-black text-gray-900">{team.rank}</div>
                  <div className="text-[11px] font-semibold text-gray-700 mt-1">
                    TEAM / {team.currentMembers} / {team.maxMembers} 人
                  </div>
                </div>
                <div className="bg-white rounded-2xl px-3.5 py-2 text-center">
                  <div className="text-lg font-black text-[#634AE2]">{team.matchScore}%</div>
                  <div className="text-[10px] text-gray-400">契合度</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">{team.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{team.slogan}</p>
                <Link
                  href={`/events/hero-lab-2026/register/team/${team.id}`}
                  className={`mt-6 w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    index === 0 ? 'bg-[#634AE2] text-white' : 'bg-[#EDE9FE] text-[#634AE2]'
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

      {/* 為你推薦的隊友 */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">為你推薦的隊友</h2>
            <p className="text-xs text-gray-400 mt-1">3 組推薦 ・ 同一活動內優先媒合</p>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-gray-100 px-3.5 py-2 rounded-xl text-xs text-gray-700">
            排序：契合度優先 <ChevronDown className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          {RECOMMENDED_TEAMMATES.map((mate, index) => (
            <div
              key={mate.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-2xs"
            >
              <div className={`${THEME_BG[mate.themeColor]} p-6 relative h-48 flex flex-col justify-between`}>
                <div className="flex items-start justify-between z-10">
                  <span className="text-4xl font-black text-gray-900">{mate.rank}</span>
                  <div className="bg-white rounded-2xl px-3.5 py-2 text-center">
                    <div className="text-lg font-black text-[#634AE2]">{mate.matchScore}%</div>
                    <div className="text-[10px] text-gray-400">契合度</div>
                  </div>
                </div>
                <div className="flex justify-center translate-y-6 opacity-80">
                  <User className="w-28 h-28 text-white fill-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">
                  {mate.name} / {mate.typeCode}
                </h3>
                <Link
                  href={`/events/hero-lab-2026/register/teammate/${mate.id}`}
                  className={`mt-6 w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    index === 0 ? 'bg-[#634AE2] text-white' : 'bg-[#EDE9FE] text-[#634AE2]'
                  }`}
                >
                  <span>認識隊友</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}