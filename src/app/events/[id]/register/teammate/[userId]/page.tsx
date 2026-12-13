'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Send, Maximize2, User } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { RECOMMENDED_TEAMMATES } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

function TeammateDetailContent() {
  const params = useParams();
  const router = useRouter();
  const { events, draft, addRegistration } = useApp();

  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const userId = Array.isArray(params?.userId) ? params.userId[0] : params?.userId;

  const event = events.find((e) => e.id === eventId) || events[0];
  const mate =
    RECOMMENDED_TEAMMATES.find((m) => m.id === userId) || RECOMMENDED_TEAMMATES[0];

  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [...prev, inputText]);
    setInputText('');
  };

  const handleApplyAndComplete = () => {
    addRegistration({
      ticketId: `EVT-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      participantName: draft.name,
      email: draft.email,
      school: draft.school,
      eventId: event.id,
      eventTitle: event.title,
      skills: draft.mySkills,
      collabType: 'WLPT',
      teamStatus: '等待隊長回覆',
      teamName: `${mate.name} 組隊邀請`,
      registeredAt: '2026-12-14 01:56',
    });
    router.push(
      `/events/${event.id}/register/complete?team=${encodeURIComponent(mate.name + '（組隊邀請）')}`
    );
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <div className="bg-[#D8CCF8] rounded-3xl p-7 flex flex-col justify-between overflow-hidden min-h-[460px]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold text-gray-700 uppercase">
                  {mate.id} / 正在找隊友
                </div>
                <h1 className="text-3xl font-black text-gray-900 mt-1">{mate.name}</h1>
                <p className="text-xs text-gray-700 mt-2">{mate.quote}</p>
              </div>

              <div className="bg-white rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xs shrink-0">
                <div>
                  <div className="text-[10px] text-gray-400">契合度</div>
                  <div className="text-xl font-black text-[#634AE2]">{mate.matchScore}%</div>
                </div>
                <div className="text-[10px] font-semibold text-[#634AE2] border-l border-gray-100 pl-2">
                  <div>專長互補</div>
                  <div>合作風格相近</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center translate-y-10 opacity-85">
              <User className="w-56 h-56 text-white fill-white" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden flex flex-col min-h-[460px]">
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
                  <div className="text-[11px] text-[#634AE2] font-medium">{mate.name}</div>
                  <div className="mt-1 bg-gray-200 rounded-2xl px-4 py-2.5 inline-flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-75" />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce delay-150" />
                  </div>
                </div>
              </div>

              {messages.map((m, idx) => (
                <div key={idx} className="text-right">
                  <span className="inline-block bg-[#634AE2] text-white text-xs px-4 py-2 rounded-2xl">
                    {m}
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
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="輸入文字"
                  className="flex-1 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  className="text-gray-500 hover:text-[#634AE2]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-900">關於我</h2>
              <p className="text-xs text-gray-600 leading-relaxed mt-3">{mate.about}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {mate.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F3F0FF] text-[#634AE2] text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h2 className="text-xl font-black text-gray-900">下定決心了嗎？</h2>
              <div className="text-xs text-gray-400 mt-4">我們正在尋找</div>
              <div className="text-sm font-bold text-[#634AE2] mt-1">
                UI／UX 設計 ・ 產品企劃
              </div>

              <div className="border-t border-gray-100 my-5" />

              <button
                type="button"
                onClick={handleApplyAndComplete}
                className="w-full bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <span>申請組隊並完成報名</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-gray-400 leading-relaxed mt-4">
                送出後將進入活動報名程序；入隊申請會在對方確認後成功。
                <br />
                我們會透過電子郵件通知你結果。
              </p>
            </div>
          </div>
        </div>

        <div className="text-xs text-gray-400 mt-4">參與活動：{event.title}</div>
      </div>
    </div>
  );
}

export default function TeammateDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入隊友資料中...</div>}>
      <TeammateDetailContent />
    </Suspense>
  );
}