'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const CATEGORIES = ['全部活動', '商業競賽', '趣味活動', '藝術競賽'] as const;

export default function MyRegistrationsPage() {
  const { events, registrations, draft } = useApp();
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('全部活動');
  const [selectedLocation, setSelectedLocation] = useState<string>('所有地點');

  // 取得目前使用者（張員瑛）已報名的活動 ID 清單
  const myEventIds = new Set(
    registrations
      .filter((r) => r.participantName === draft.name)
      .map((r) => r.eventId)
  );

  // 只保留已報名的活動，並套用搜尋關鍵字、類別與地點篩選
  const filteredMyEvents = events.filter((ev) => {
    const isRegistered = myEventIds.has(ev.id);
    const matchKeyword =
      keyword === '' || ev.title.includes(keyword) || ev.organizer.includes(keyword);
    const matchCat = selectedCategory === '全部活動' || ev.category === selectedCategory;
    const matchLoc = selectedLocation === '所有地點' || ev.location.includes(selectedLocation);
    return isRegistered && matchKeyword && matchCat && matchLoc;
  });

  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-160px)]">
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-36 relative z-10">
        {/* 搜尋列（與探索活動一致） */}
        <div className="bg-white rounded-2xl shadow-xs border border-gray-100 p-2.5 flex flex-col md:flex-row items-center gap-2">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜尋活動名稱、主題或主辦單位"
            className="flex-1 w-full px-4 py-2.5 text-sm outline-none bg-transparent"
          />

          <div className="hidden md:block w-[1px] h-6 bg-gray-200" />

          <div className="relative w-full md:w-44">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full appearance-none bg-transparent px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer"
            >
              <option value="全部活動">所有類別</option>
              <option value="商業競賽">商業競賽</option>
              <option value="趣味活動">趣味活動</option>
              <option value="藝術競賽">藝術競賽</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
          </div>

          <div className="hidden md:block w-[1px] h-6 bg-gray-200" />

          <div className="relative w-full md:w-44">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full appearance-none bg-transparent px-4 py-2.5 text-sm text-gray-700 outline-none cursor-pointer"
            >
              <option value="所有地點">所有地點</option>
              <option value="政治大學">政治大學</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-3 pointer-events-none" />
          </div>

          <button
            type="button"
            className="w-full md:w-auto bg-[#634AE2] hover:bg-[#5239D1] text-white text-sm font-medium px-8 py-3 rounded-xl transition"
          >
            搜尋活動
          </button>
        </div>

        {/* 分類標籤按鈕 */}
        <div className="flex flex-wrap items-center gap-3 mt-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-[#1E1B2E] text-white'
                  : 'bg-[#EDEDED] text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 已報名活動卡片網格 */}
        {filteredMyEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {filteredMyEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                {/* 活動封面圖 */}
                <div className="relative h-44 w-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={event.bannerUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="flex flex-col items-center text-gray-400 text-xs gap-1 pointer-events-none">
                    <ImageIcon className="w-6 h-6" />
                    <span>活動封面素材：{event.bannerUrl}</span>
                  </div>
                </div>

                {/* 卡片資訊 */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#634AE2]">{event.category}</span>
                      <span className="px-2.5 py-0.5 text-[11px] font-medium bg-[#EEF2FF] text-[#634AE2] rounded-md">
                        {event.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mt-1.5">{event.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      截止 {event.deadline.split(' ')[0]} ・ 政治大學・四維堂
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                    <span className="text-xs font-semibold text-gray-700">{event.fee}</span>
                    <Link
                      href={`/events/${event.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#634AE2] hover:underline"
                    >
                      <span>查看活動</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/80 rounded-3xl border border-gray-100 p-12 text-center mt-8">
            <p className="text-sm text-gray-500">目前沒有符合篩選條件的已報名活動。</p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#634AE2] hover:underline mt-3"
            >
              <span>前往探索活動</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* 底部背景裝飾色塊（還原設計稿 10 左下＋右下柔和半圓形幾何背景） */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-0 flex items-end justify-between overflow-hidden">
        {/* 左下角紫＋綠半圓 */}
        <div className="relative flex items-end -ml-6">
          <div className="w-56 h-28 rounded-t-full bg-[#D8CCF8]/80" />
          <div className="w-64 h-24 rounded-t-full bg-[#D9F99D]/80 -ml-14" />
        </div>

        {/* 右下角大紫＋綠半圓 */}
        <div className="relative flex items-end -mr-8">
          <div className="w-80 h-44 rounded-t-full bg-[#D8CCF8]/85" />
          <div className="w-64 h-32 rounded-t-full bg-[#D9F99D]/85 -ml-16" />
        </div>
      </div>
    </div>
  );
}