'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Users, Trophy, CheckCircle2, Download, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function OrganizerDashboardPage() {
  const { events, registrations } = useApp();
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || 'hero-lab-2026');

  const currentEvent = events.find((e) => e.id === selectedEventId) || events[0];
  const eventRegistrations = registrations.filter((r) => r.eventId === currentEvent.id);

  const totalRegistered = events.reduce((acc, ev) => acc + ev.registeredCount, 0);
  const totalTeams = events.reduce((acc, ev) => acc + ev.teamsFormedCount, 0);
  const fillRate = Math.round((currentEvent.registeredCount / currentEvent.targetCapacity) * 100);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* 頂部標題與建立比賽按鈕 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#634AE2] tracking-wider uppercase">
            ORGANIZER WORKSPACE
          </span>
          <h1 className="text-3xl font-black text-gray-900 mt-1">主辦方活動與報名數據總覽</h1>
          <p className="text-sm text-gray-500 mt-1">
            即時追蹤比賽報名人數、隊伍媒合進度與參賽者專長分布。
          </p>
        </div>

        <Link
          href="/organizer/create"
          className="inline-flex items-center gap-2 bg-[#634AE2] hover:bg-[#5239D1] text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>建立新比賽</span>
        </Link>
      </div>

      {/* 數據 KPI 卡片（沿用 05 媒合結果的三色主題系統） */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#EDE9FE] rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#634AE2]">當前選定活動報名人數</span>
            <Users className="w-5 h-5 text-[#634AE2]" />
          </div>
          <div className="text-4xl font-black text-gray-900 mt-3">
            {currentEvent.registeredCount}{' '}
            <span className="text-sm font-medium text-gray-500">
              / {currentEvent.targetCapacity} 人
            </span>
          </div>
          <div className="w-full h-2 bg-white rounded-full mt-4 overflow-hidden">
            <div
              className="h-full bg-[#634AE2] rounded-full"
              style={{ width: `${Math.min(fillRate, 100)}%` }}
            />
          </div>
          <div className="text-xs text-gray-600 mt-2">名額達成率 {fillRate}%</div>
        </div>

        <div className="bg-[#E5F0D3] rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4D7C0F]">已完成組隊數</span>
            <CheckCircle2 className="w-5 h-5 text-[#4D7C0F]" />
          </div>
          <div className="text-4xl font-black text-gray-900 mt-3">
            {currentEvent.teamsFormedCount}{' '}
            <span className="text-sm font-medium text-gray-600">組隊伍</span>
          </div>
          <div className="text-xs text-gray-600 mt-6">全平台累計組隊：{totalTeams} 組</div>
        </div>

        <div className="bg-[#F8E4CC] rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#B45309]">旗下舉辦活動總人數</span>
            <Trophy className="w-5 h-5 text-[#B45309]" />
          </div>
          <div className="text-4xl font-black text-gray-900 mt-3">
            {totalRegistered} <span className="text-sm font-medium text-gray-600">人</span>
          </div>
          <div className="text-xs text-gray-600 mt-6">目前上架中活動：{events.length} 場</div>
        </div>
      </div>

      {/* 切換檢視的比賽清單 */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2 className="text-lg font-bold text-gray-900">選擇要檢視數據的比賽</h2>
          <Link
            href={`/events/${currentEvent.id}`}
            className="text-xs font-semibold text-[#634AE2] hover:underline inline-flex items-center gap-1"
          >
            <span>預覽前台活動頁面</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((ev) => {
            const active = ev.id === currentEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEventId(ev.id)}
                className={`text-left p-4 rounded-2xl border transition ${
                  active
                    ? 'border-[#634AE2] bg-[#F5F3FF]'
                    : 'border-gray-100 bg-gray-50/60 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#634AE2]">{ev.category}</span>
                  <span className="text-gray-500">{ev.registeredCount} 人報名</span>
                </div>
                <div className="text-sm font-bold text-gray-900 mt-1.5 line-clamp-1">{ev.title}</div>
                <div className="text-[11px] text-gray-400 mt-1">截止：{ev.deadline.split(' ')[0]}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 參賽者報名名單與數據明細表 */}
      <div className="bg-white rounded-3xl border border-gray-100 p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              「{currentEvent.title}」最新報名名單
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              顯示即時報名者資料、合作風格類型與隊伍狀態
            </p>
          </div>

          <button
            type="button"
            onClick={() => alert('已匯出報名名單 CSV 檔案')}
            className="inline-flex items-center gap-2 bg-[#EFECE6] hover:bg-gray-200 text-gray-800 text-xs font-semibold px-4 py-2.5 rounded-xl transition w-fit"
          >
            <Download className="w-3.5 h-3.5" />
            <span>匯出報名名單 (CSV)</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-400">
                <th className="py-3 px-4 font-medium">報名編號</th>
                <th className="py-3 px-4 font-medium">參賽者</th>
                <th className="py-3 px-4 font-medium">學校／單位</th>
                <th className="py-3 px-4 font-medium">擅長專長</th>
                <th className="py-3 px-4 font-medium">測驗類型</th>
                <th className="py-3 px-4 font-medium">組隊狀態</th>
                <th className="py-3 px-4 font-medium">報名時間</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {(eventRegistrations.length > 0 ? eventRegistrations : registrations).map((reg) => (
                <tr key={reg.ticketId} className="hover:bg-gray-50/70">
                  <td className="py-3.5 px-4 font-mono text-gray-500">{reg.ticketId}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-gray-900">{reg.participantName}</div>
                    <div className="text-[11px] text-gray-400">{reg.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-gray-700">{reg.school}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {reg.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-md bg-[#F3F0FF] text-[#634AE2] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-gray-800">{reg.collabType}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full font-semibold ${
                        reg.teamStatus === '已組隊'
                          ? 'bg-[#E5F0D3] text-[#4D7C0F]'
                          : 'bg-[#EDE9FE] text-[#634AE2]'
                      }`}
                    >
                      {reg.teamStatus}
                      {reg.teamName ? `（${reg.teamName}）` : ''}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-400">{reg.registeredAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}