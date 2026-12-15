'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Send, Maximize2, User } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { RECOMMENDED_TEAMS, calculateUserPersona } from '@/data/mockData';import { useApp } from '@/context/AppContext';


function TeamDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { events, draft, addRegistration } = useApp();

  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const teamId = Array.isArray(params?.teamId) ? params.teamId[0] : params?.teamId;

  const event = events.find((e) => e.id === eventId) || events[0];
  const team = RECOMMENDED_TEAMS.find((t) => t.id === teamId) || RECOMMENDED_TEAMS[0];

  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [...prev, { sender: draft.name, text: inputText }]);
    setInputText('');
  };

  const handleApplyAndComplete = () => {
  const userPersona = calculateUserPersona(draft.quizAnswers || {});
  addRegistration({
    ticketId: `EVT-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    participantName: draft.name,
    email: draft.email,
    school: draft.school,
    eventId: event.id,
    eventTitle: event.title,
    skills: draft.mySkills,
    collabType: 'WLPT',
    personaId: userPersona.id,
    teamStatus: '等待隊長回覆',
    teamName: team.name,
    registeredAt: '2026-12-15 17:20',
  });
  router.push(`/events/${event.id}/register/complete?team=${encodeURIComponent(team.name)}`);
};

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <Stepper currentStep={3} />

      <div className="max-w-5xl mx-auto">
        <Link
          href={`/events/${event.id}/register/match`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#634AE2] hover:underline mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回媒合結果</span>
        </Link>

        <div className="bg-[#D8CCF8] rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-semibold text-gray-700">
              TEAM {team.rank} / 正在招募隊友
            </div>
            <h1 className="text-3xl font-black text-gray-900 mt-1">{team.name}</h1>
            <p className="text-sm text-gray-700 mt-1.5">{team.slogan}</p>
          </div>

          <div className="bg-white rounded-2xl px-6 py-4 flex items-center gap-4 shadow-xs">
            <div>
              <div className="text-3xl font-black text-[#634AE2]">{team.matchScore}%</div>
              <div className="text-xs text-gray-400">與你的契合度</div>
            </div>
            <div className="text-xs font-semibold text-[#634AE2] border-l border-gray-100 pl-4 space-y-1">
              <div>專長互補</div>
              <div>合作風格相近</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-900">關於我們</h2>
              <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line mt-3">
                {team.about}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {team.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-[#F3F0FF] text-[#634AE2] text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">目前成員</h2>
                <span className="text-xs text-gray-400">
                  {team.currentMembers} / {team.maxMembers} 人 ・ 尚有{' '}
                  {team.maxMembers - team.currentMembers} 個名額
                </span>
              </div>

              <div className="mt-4 divide-y divide-gray-100 text-xs">
                <div className="flex justify-between text-gray-400 pb-2">
                  <span>成員</span>
                  <span>專長領域</span>
                </div>
                {team.members.map((m) => (
                  <div key={m.name} className="flex justify-between py-3">
                    <span className="font-medium text-gray-800">
                      {m.name} ・ {m.role}
                    </span>
                    <span className="text-[#634AE2] font-medium">{m.skill}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-gray-400 mt-4 pt-3 border-t border-gray-100">
                參與活動：{event.title}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col min-h-[420px]">
            <div className="bg-[#D8CCF8] px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-gray-900">聊一聊</h2>
                <p className="text-[11px] text-gray-600">在加入前先好好了解彼此</p>
              </div>
              <Maximize2 className="w-4 h-4 text-gray-700" />
            </div>

            <div className="flex-1 p-5 space-y-4 overflow-y-auto">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <User className="w-4 h-4 text-[#634AE2]" />
                </div>
                <div>
                  <div className="text-[11px] text-[#634AE2] font-medium">
                    {team.members[0].name}・隊長
                  </div>
                  <div className="mt-1 bg-gray-200 rounded-2xl px-4 py-2.5 inline-flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-150" />
                  </div>
                </div>
              </div>

              {messages.map((msg, i) => (
                <div key={i} className="text-right">
                  <span className="inline-block bg-[#634AE2] text-white text-xs px-4 py-2 rounded-2xl">
                    {msg.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center border border-gray-200 rounded-2xl px-4 py-2.5">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="輸入文字"
                  className="flex-1 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={handleSendMessage}
                  className="text-gray-500 hover:text-[#634AE2]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 p-6 h-fit">
            <h2 className="text-xl font-black text-gray-900">下定決心了嗎？</h2>
            <div className="text-xs text-gray-400 mt-4">我們正在尋找</div>
            <div className="text-sm font-bold text-[#634AE2] mt-1">
              {team.lookingForSkills.join(' ・ ')}
            </div>

            <div className="border-t border-gray-100 my-5" />

            <button
              type="button"
              onClick={handleApplyAndComplete}
              className="w-full bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <span>申請加入並完成報名</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-gray-400 leading-relaxed mt-4">
              送出後將完成活動報名；入隊申請由隊長審核。
              <br />
              我們會透過電子郵件通知你結果。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TeamDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入隊伍資料中...</div>}>
      <TeamDetailContent />
    </Suspense>
  );
}