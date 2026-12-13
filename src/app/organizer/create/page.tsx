'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EventItem } from '@/types';

export default function CreateEventPage() {
  const router = useRouter();
  const { addEvent } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'商業競賽' | '趣味活動' | '藝術競賽'>('商業競賽');
  const [organizer, setOrganizer] = useState('國立政治大學 X學院');
  const [dateRange, setDateRange] = useState('2027.01.15 (五) — 01.16 (六)');
  const [deadline, setDeadline] = useState('2026.12.30 (三) 23:59');
  const [location, setLocation] = useState('政治大學・藝文中心3F');
  const [teamSize, setTeamSize] = useState('3–5 人／隊，可個人報名媒合');
  const [targetCapacity, setTargetCapacity] = useState(120);
  const [fee, setFee] = useState('免費參加');
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newEvent: EventItem = {
      id: `custom-event-${Date.now()}`,
      title,
      category,
      tags: [category, '跨域合作', '開放組隊'],
      organizer,
      deadline,
      dateRange,
      location,
      eligibility: '大專院校在校生',
      teamSize,
      fee,
      status: '報名中',
      bannerUrl: '/images/banner-hero-lab.jpg',
      headline: headline || '開啟你的下一場創新挑戰。',
      description: description || '歡迎來自不同領域的同學組隊參與，共同打造解決方案。',
      registeredCount: 1,
      targetCapacity: Number(targetCapacity) || 100,
      teamsFormedCount: 0,
    };

    addEvent(newEvent);
    router.push('/organizer');
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <Link
        href="/organizer"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#634AE2] hover:underline mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>返回主辦方數據總覽</span>
      </Link>

      <h1 className="text-3xl font-black text-gray-900">建立新比賽與媒合活動</h1>
      <p className="text-sm text-gray-500 mt-1">
        發布後將同步上架至「探索活動」首頁，並自動開啟參賽者心理測驗與隊友媒合功能。
      </p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-7 space-y-6">
          <h2 className="text-base font-bold text-gray-900">01 活動基本資訊</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1.5">活動名稱 *</label>
              <input
                type="text"
                required
                placeholder="例如：2027 政大數位創新黑客松"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">活動類別 *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as typeof category)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              >
                <option value="商業競賽">商業競賽</option>
                <option value="趣味活動">趣味活動</option>
                <option value="藝術競賽">藝術競賽</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">主辦單位 *</label>
              <input
                type="text"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">活動日期 *</label>
              <input
                type="text"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">報名截止時間 *</label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">活動地點 *</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">預計招收人數上限</label>
              <input
                type="number"
                value={targetCapacity}
                onChange={(e) => setTargetCapacity(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">組隊人數規則</label>
              <input
                type="text"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">報名費用</label>
              <input
                type="text"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 space-y-4">
            <h2 className="text-base font-bold text-gray-900">02 活動簡介文案</h2>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">主視覺標語</label>
              <input
                type="text"
                placeholder="例如：把你的夢想，作為改變的起點。"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1.5">詳細說明</label>
              <textarea
                rows={4}
                placeholder="描述競賽內容、評選標準與工作坊資源..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl p-3.5 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#634AE2] hover:bg-[#5239D1] text-white text-sm font-semibold px-8 py-3.5 rounded-xl transition"
            >
              <span>立即發布比賽</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 右側提示欄 */}
        <aside className="bg-[#EDE9FE]/70 rounded-3xl p-7">
          <span className="text-xs font-semibold text-[#634AE2]">主辦方發布預覽</span>
          <h3 className="text-xl font-black text-gray-900 mt-2">
            {title || '尚未輸入活動名稱'}
          </h3>
          <p className="text-xs text-gray-500 mt-2">
            {dateRange} ／ {location}
          </p>

          <div className="border-t border-purple-200/60 my-5 pt-5 text-xs text-gray-600 space-y-2">
            <div>主辦單位：{organizer}</div>
            <div>招收上限：{targetCapacity} 人</div>
            <div>報名費用：{fee}</div>
          </div>
        </aside>
      </form>
    </div>
  );
}