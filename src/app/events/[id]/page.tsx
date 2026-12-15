'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, Image as ImageIcon, Sparkles, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const TIMELINE_STEPS = [
  {
    date: '11.30',
    title: '報名截止',
    desc: '填寫資料與合作風格測驗',
    status: 'completed' as const,
  },
  {
    date: '12.05',
    title: '隊友媒合確認',
    desc: '查看推薦團隊並發送組隊邀請',
    status: 'current' as const,
  },
  {
    date: '12.19 — 12.20',
    title: '現場挑戰與提案',
    desc: '政大藝文中心 3F 兩日黑客松',
    status: 'upcoming' as const,
  },
];

function EventDetailContent() {
  const params = useParams();
  const { events } = useApp();
  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];
  const [activeTab, setActiveTab] = useState<'intro' | 'schedule' | 'rules'>('intro');

  return (
    <div className="w-full pb-16">
      {/* 1. 全螢幕滿版 Banner（緊貼 Navbar 下方，左右 100% 滿版無留白） */}
      <div className="relative w-full h-64 sm:h-80 md:h-[360px] bg-gray-900 overflow-hidden">
        <img
          src={event.bannerUrl}
          alt={event.title}
          className="w-full h-full object-cover object-center block"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 text-xs gap-1 -z-10">
          <ImageIcon className="w-7 h-7" />
          <span>橫幅素材路徑：{event.bannerUrl}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>

      {/* 下方主要版心容器 */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="text-xs text-gray-400 mb-5">
          探索活動 / {event.category} / <span className="text-gray-600">{event.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* 左側主要內容區 */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 text-xs font-medium text-[#634AE2]">
              {event.tags.map((tag) => (
                <span key={tag} className="bg-[#F3F0FF] px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-black text-gray-900 mt-3">{event.title}</h1>
            <p className="text-sm text-gray-500 mt-1">主辦單位：{event.organizer}</p>

            {/* 主視覺區快速引導條 */}
            <div className="mt-6 bg-gradient-to-r from-[#231B38] to-[#3B2C63] text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9F99D]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>個人報名即可啟動 AI 隊友媒合</span>
                </div>
                <p className="text-xs text-gray-200 mt-1">
                  只需 2 分鐘填寫專長與合作風格測驗，系統自動為你配對最合拍的團隊。
                </p>
              </div>
              <Link
                href={`/events/${event.id}/register`}
                className="shrink-0 bg-[#D9F99D] hover:bg-[#c8f07d] text-gray-900 font-bold text-xs px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition shadow-xs"
              >
                <span>立即報名並找隊友</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 分頁籤 */}
            <div className="flex items-center gap-8 border-b border-gray-200 mt-8 text-sm">
              {[
                { key: 'intro', label: '活動介紹' },
                { key: 'schedule', label: '活動時程' },
                { key: 'rules', label: '參賽須知' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`pb-3 font-medium transition relative ${
                    activeTab === tab.key
                      ? 'text-[#634AE2] font-semibold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.key && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#634AE2]" />
                  )}
                </button>
              ))}
            </div>

            {/* 活動時程進度條（水平線精準穿過三個圓圈正中央） */}
            <div className="mt-8 bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-bold text-gray-900">活動時程與目前進度</h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#634AE2] bg-[#EDE9FE] px-3 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#634AE2] animate-ping" />
                  <span>目前階段：隊友媒合確認中</span>
                </span>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 桌面版橫向進度連線底軌：top-9 (36px) = 卡片 p-4 (16px) + 圓圈半徑 (20px)，精準穿過圓心 */}
                <div className="hidden md:block absolute top-9 -translate-y-1/2 left-[16.66%] right-[16.66%] h-1 bg-gray-200 rounded-full z-0">
                  <div className="w-1/2 h-full bg-[#634AE2] rounded-full" />
                </div>

                {TIMELINE_STEPS.map((step) => {
                  const isCompleted = step.status === 'completed';
                  const isCurrent = step.status === 'current';

                  return (
                    <div
                      key={step.title}
                      className={`relative z-10 flex flex-col items-start md:items-center text-left md:text-center p-4 rounded-2xl transition ${
                        isCurrent
                          ? 'border border-[#634AE2]/35 shadow-2xs'
                          : 'bg-transparent'
                      }`}
                    >
                      {/* 節點圓圈 */}
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${
                          isCompleted
                            ? 'bg-[#634AE2] text-white'
                            : isCurrent
                              ? 'bg-[#634AE2] text-white ring-4 ring-[#EDE9FE]'
                              : 'bg-white border-2 border-gray-300 text-gray-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-4 h-4" /> : isCurrent ? 'NOW' : '03'}
                      </div>

                      {/* 狀態標籤 */}
                      <span
                        className={`mt-3 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          isCompleted
                            ? 'bg-gray-100 text-gray-600'
                            : isCurrent
                              ? 'bg-[#634AE2] text-white'
                              : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        {isCompleted ? '已完成' : isCurrent ? '目前進行中' : '即將開始'}
                      </span>

                      <div className="text-xs font-bold text-[#634AE2] mt-2">{step.date}</div>
                      <div className="text-sm font-bold text-gray-900 mt-0.5">{step.title}</div>
                      <p className="text-xs text-gray-500 mt-1">{step.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 活動核心標語與描述 */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900">{event.headline}</h2>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line mt-3">
                {event.description}
              </p>
            </div>

            {/* 01 / 02 / 03 特色卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              {[
                { num: '01', title: '跨域共創', desc: '歡迎所有系所的學生，一起創造無限可能' },
                { num: '02', title: '導師陪跑', desc: '業界導師提供回饋，協助團隊聚焦問題與提案。' },
                { num: '03', title: '成果發表', desc: '完成原型與簡報，向評審展現團隊的創新實力。' },
              ].map((item) => (
                <div
                  key={item.num}
                  className="bg-white rounded-2xl border border-gray-100 p-5 shadow-2xs"
                >
                  <span className="text-xs font-bold text-[#634AE2]">{item.num}</span>
                  <h3 className="text-base font-bold text-gray-900 mt-1">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mt-2">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 右側懸浮報名資訊卡片 */}
          <aside className="bg-white rounded-3xl border-2 border-[#634AE2]/25 p-7 shadow-md sticky top-28">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EDE9FE] text-xs font-bold text-[#634AE2]">
              <span className="w-2 h-2 rounded-full bg-[#634AE2] animate-pulse" />
              <span>報名開放中</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mt-2.5">準備好迎接下一個挑戰？</h3>

            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-xs text-gray-400">活動日期</dt>
                <dd className="font-semibold text-gray-800 mt-0.5">{event.dateRange}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">活動地點</dt>
                <dd className="font-semibold text-gray-800 mt-0.5">{event.location}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">參賽資格</dt>
                <dd className="font-semibold text-gray-800 mt-0.5">{event.eligibility}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">組隊方式</dt>
                <dd className="font-semibold text-gray-800 mt-0.5">{event.teamSize}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-400">報名截止</dt>
                <dd className="font-semibold text-gray-800 mt-0.5">{event.deadline}</dd>
              </div>
            </dl>

            <div className="border-t border-gray-100 my-6 pt-5">
              <div className="text-2xl font-black text-gray-900">{event.fee}</div>
              {event.feeNote && <div className="text-xs text-gray-400 mt-0.5">{event.feeNote}</div>}
            </div>

            <Link
              href={`/events/${event.id}/register`}
              className="w-full bg-[#634AE2] hover:bg-[#5239D1] text-white font-bold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 transition shadow-lg shadow-[#634AE2]/25"
            >
              <span>立即報名（前往填寫資料）</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function EventDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入活動詳情中...</div>
      }
    >
      <EventDetailContent />
    </Suspense>
  );
}