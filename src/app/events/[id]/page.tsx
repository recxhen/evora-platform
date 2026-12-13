'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowRight, Image as ImageIcon, Footprints } from 'lucide-react';
import { useApp } from '@/context/AppContext';

function EventDetailContent() {
  const params = useParams();
  const { events } = useApp();
  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];
  const [activeTab, setActiveTab] = useState<'intro' | 'schedule' | 'rules'>('intro');

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* 麵包屑 */}
      <div className="text-xs text-gray-400 mb-4">
        探索活動 / {event.category} / <span className="text-gray-600">{event.title}</span>
      </div>

      {/* 頂部寬幅橫幅 Banner */}
      <div className="relative w-full h-56 md:h-64 rounded-3xl overflow-hidden bg-gray-100 flex items-center justify-center mb-8">
        <img
          src={event.bannerUrl}
          alt={event.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="flex flex-col items-center text-gray-400 text-xs gap-1">
          <ImageIcon className="w-7 h-7" />
          <span>橫幅素材路徑：{event.bannerUrl}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* 左側主要內容區 */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap gap-2 text-xs font-medium text-[#634AE2]">
            {event.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <h1 className="text-3xl font-black text-gray-900 mt-2">{event.title}</h1>
          <p className="text-sm text-gray-500 mt-1">主辦單位：{event.organizer}</p>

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

          {/* 活動時程進度軸 */}
          <div className="mt-8">
            <h2 className="text-base font-bold text-gray-900">活動時程</h2>
            <div className="mt-6 max-w-md">
              <div className="relative h-1.5 bg-gray-200 rounded-full">
                <div className="w-3/5 h-full bg-[#634AE2] rounded-full" />
                <Footprints className="w-5 h-5 text-[#634AE2] absolute -top-6 left-[55%]" />
              </div>
              <div className="flex justify-between text-xs font-medium text-gray-700 mt-3">
                <span>11.30 報名截止</span>
                <span>→</span>
                <span>12.05 媒合確認</span>
                <span>→</span>
                <span>12.19–20 現場挑戰</span>
              </div>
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
              {
                num: '01',
                title: '跨域共創',
                desc: '歡迎所有系所的學生，一起創造無限可能',
              },
              {
                num: '02',
                title: '導師陪跑',
                desc: '業界導師提供回饋，協助團隊聚焦問題與提案。',
              },
              {
                num: '03',
                title: '成果發表',
                desc: '完成原型與簡報，向評審展現團隊的創新實力。',
              },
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
        <aside className="bg-white rounded-3xl border border-gray-100 p-7 shadow-sm sticky top-28">
          <span className="text-xs font-semibold text-[#634AE2]">報名開放中</span>
          <h3 className="text-xl font-bold text-gray-900 mt-1">準備好迎接下一個挑戰？</h3>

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
            className="w-full bg-[#634AE2] hover:bg-[#5239D1] text-white font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <span>立即報名</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </aside>
      </div>
    </div>
  );
}

export default function EventDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入活動詳情中...</div>}>
      <EventDetailContent />
    </Suspense>
  );
}