'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Users,
  Trophy,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  Sparkles,
  Crown,
  ArrowUpRight,
  Layers,
  UserCheck,
  Calendar,
  MapPin,
  Filter,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  RECOMMENDED_TEAMS,
  PERSONA_ROLES,
  getPersonaById,
} from '@/data/mockData';

interface FormedTeamRecord {
  id: string;
  teamName: string;
  eventId: string;
  eventTitle: string;
  slogan: string;
  status: '已成團' | '招募最後 1 人';
  formedAt: string;
  members: {
    name: string;
    role: '隊長' | '隊員';
    school: string;
    skill: string;
    personaId: string;
  }[];
}

const FORMED_TEAMS_LIST: FormedTeamRecord[] = [
  {
    id: 'krusty-krab',
    teamName: '蟹堡王',
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    slogan: '致力於將蟹肉做成最美味的蟹堡',
    status: '已成團',
    formedAt: '2026-11-18 15:10',
    members: [
      {
        name: '珊迪',
        role: '隊長',
        school: '國立臺灣大學',
        skill: '前端開發',
        personaId: '13', // 13｜全端救世主
      },
      {
        name: '張員瑛',
        role: '隊員',
        school: '國立政治大學',
        skill: 'UI／UX 設計・產品企劃',
        personaId: '06', // 06｜天選組長
      },
      {
        name: '章魚哥',
        role: '隊員',
        school: '國立政治大學',
        skill: '後端開發',
        personaId: '08', // 08｜邏輯建築師
      },
      {
        name: '海綿寶寶',
        role: '隊員',
        school: '國立政治大學',
        skill: '行銷策略',
        personaId: '12', // 12｜氣氛製造機
      },
    ],
  },
  {
    id: 'powerpuff-girls',
    teamName: '飛天小女警',
    eventId: 'hero-lab-2026',
    eventTitle: '英雄實驗室創業競賽',
    slogan: '用設計與技術解決校園日常痛點',
    status: '已成團',
    formedAt: '2026-11-18 11:30',
    members: [
      {
        name: '安宥真',
        role: '隊長',
        school: '國立政治大學',
        skill: '前端開發・行銷策略',
        personaId: '16', // 16｜PITCH 霸主
      },
      {
        name: '直井怜',
        role: '隊員',
        school: '國立政治大學',
        skill: 'UI／UX 設計',
        personaId: '14', // 14｜美感救星
      },
      {
        name: 'Liz',
        role: '隊員',
        school: '國立臺灣大學',
        skill: '產品企劃',
        personaId: '06', // 06｜天選組長
      },
    ],
  },
  {
    id: 'nccu-storm-eaters',
    teamName: '政大暴風吸入聯盟',
    eventId: 'nccu-big-eater-2026',
    eventTitle: '2026政大大胃王',
    slogan: '目標十分鐘完食三碗巨無霸滷肉飯',
    status: '已成團',
    formedAt: '2026-11-19 09:20',
    members: [
      {
        name: '李瑞',
        role: '隊長',
        school: '國立政治大學',
        skill: '快食節奏控制',
        personaId: '01', // 01｜卷哥／卷姐
      },
      {
        name: '金秋天',
        role: '隊員',
        school: '國立政治大學',
        skill: '甜點胃擔當',
        personaId: '02', // 02｜CHILL GUY
      },
    ],
  },
];

export default function OrganizerDashboardPage() {
  const { events, registrations } = useApp();
  const [activeTab, setActiveTab] = useState<'participants' | 'teams'>('participants');
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPersonaFilter, setSelectedPersonaFilter] = useState('ALL');
  const listSectionRef = useRef<HTMLDivElement | null>(null);

  // 點擊上方競賽卡片的「檢視名單」時，連動篩選下方列表並平滑捲動過去
  const handleFilterByEventCard = (eventId: string) => {
    setSelectedEventFilter((prev) => (prev === eventId ? 'ALL' : eventId));
    listSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 統計數據（若已選定特定比賽，則同步顯示該場比賽的統計數字）
  const scopedRegistrations =
    selectedEventFilter === 'ALL'
      ? registrations
      : registrations.filter((r) => r.eventId === selectedEventFilter);

  const scopedTeams =
    selectedEventFilter === 'ALL'
      ? FORMED_TEAMS_LIST
      : FORMED_TEAMS_LIST.filter((t) => t.eventId === selectedEventFilter);

  const totalParticipants = scopedRegistrations.length;
  const totalFormedTeams = scopedTeams.length;
  const matchedParticipantsCount = scopedRegistrations.filter(
    (r) => r.teamStatus === '已組隊'
  ).length;

  // 篩選報名者名單（競賽 + 關鍵字 + 16 種角色）
  const filteredRegistrations = scopedRegistrations.filter((reg) => {
    const matchesSearch =
      reg.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.ticketId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (reg.teamName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPersona =
      selectedPersonaFilter === 'ALL' || reg.personaId === selectedPersonaFilter;
    return matchesSearch && matchesPersona;
  });

  // 篩選已組成隊伍（競賽 + 關鍵字 + 16 種角色）
  const filteredTeams = scopedTeams.filter((team) => {
    const matchesSearch =
      team.teamName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.members.some((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPersona =
      selectedPersonaFilter === 'ALL' ||
      team.members.some((m) => m.personaId === selectedPersonaFilter);
    return matchesSearch && matchesPersona;
  });

  const activeEventObj = events.find((e) => e.id === selectedEventFilter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 pb-24">
      {/* 頂部標題與發布新活動按鈕 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#634AE2] bg-[#EDE9FE] px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ORGANIZER PORTAL ・ 主辦方管理後台</span>
          </span>
          <h1 className="text-3xl font-black text-gray-900 mt-2">競賽報名與組隊總覽</h1>
          <p className="text-sm text-gray-500 mt-1">
            點選各場競賽即可篩選該比賽的報名者名單、16 種競賽角色分布與已成團隊伍。
          </p>
        </div>

        <Link
          href="/organizer/create"
          className="bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-bold px-5 py-3.5 rounded-2xl inline-flex items-center gap-2 transition shadow-md shadow-[#634AE2]/20"
        >
          <Plus className="w-4 h-4" />
          <span>發布新競賽活動</span>
        </Link>
      </div>

      {/* 數據摘要指標卡 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">上架中競賽</span>
            <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#634AE2] flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-gray-900 mt-3">{events.length} 場</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">全數開放報名中</div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">
              {activeEventObj ? '此比賽報名人次' : '總報名人次'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#F3F0FF] text-[#634AE2] flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-gray-900 mt-3">{totalParticipants} 人</div>
          <div className="text-[11px] text-gray-500 mt-1">完成 16 角色測驗</div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">
              {activeEventObj ? '此比賽已成團數' : '已組成隊伍'}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-gray-900 mt-3">{totalFormedTeams} 組</div>
          <div className="text-[11px] text-[#059669] font-semibold mt-1">
            另 {RECOMMENDED_TEAMS.length} 組招募中
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">已成功配對人數</span>
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-gray-900 mt-3">
            {matchedParticipantsCount} / {totalParticipants} 人
          </div>
          <div className="text-[11px] text-gray-500 mt-1">AI 互補配對媒合進行中</div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 此主辦方上架的競賽列表（可點擊單一比賽直接篩選下方報名與隊伍名單）     */}
      {/* ==================================================================== */}
      <section className="mt-8 bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              此主辦方上架的競賽（{events.length}）
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              點擊任一競賽的「篩選報名名單」，下方列表將立即切換為該比賽的參賽者與隊伍
            </p>
          </div>
          {selectedEventFilter !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedEventFilter('ALL')}
              className="text-xs font-bold text-[#634AE2] bg-[#F3F0FF] hover:bg-[#E0D7FF] px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              顯示全部競賽名單
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {events.map((ev) => {
            const eventRegCount = registrations.filter((r) => r.eventId === ev.id).length;
            const isSelectedEvent = selectedEventFilter === ev.id;

            return (
              <div
                key={ev.id}
                className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition ${
                  isSelectedEvent
                    ? 'bg-[#F3F0FF]/70 border-[#634AE2] shadow-2xs'
                    : 'bg-[#FAF9F6] border-gray-100 hover:border-[#634AE2]/30'
                }`}
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>報名開放中</span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#634AE2] bg-[#EDE9FE] px-2.5 py-0.5 rounded-md">
                      {ev.category}
                    </span>
                    <span className="text-[11px] font-bold text-gray-700">
                      已報名 {eventRegCount} 人
                    </span>
                  </div>

                  <h3 className="text-base font-black text-gray-900 truncate">{ev.title}</h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#634AE2]" />
                      <span>{ev.dateRange}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#634AE2]" />
                      <span>{ev.location}</span>
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleFilterByEventCard(ev.id)}
                    className={`text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1.5 transition cursor-pointer ${
                      isSelectedEvent
                        ? 'bg-[#634AE2] text-white'
                        : 'bg-[#EDE9FE] hover:bg-[#E0D7FF] text-[#634AE2]'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" />
                    <span>{isSelectedEvent ? '篩選中（點此取消）' : '篩選報名名單'}</span>
                  </button>

                  <Link
                    href={`/events/${ev.id}`}
                    className="text-[11px] font-semibold text-gray-500 hover:text-[#634AE2] inline-flex items-center gap-1 px-2 py-1"
                  >
                    <span>活動前台</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 主清單卡片：同時支援切換「報名者名單」與「已組成的隊伍」 + 依比賽篩選 */}
      <div
        ref={listSectionRef}
        className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 mt-8 shadow-2xs scroll-mt-24"
      >
        {/* 頂部切換頁籤 + 比賽/角色/關鍵字篩選列 */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-gray-100">
          <div>
            {/* 雙頁籤切換器 */}
            <div className="inline-flex p-1 bg-gray-100 rounded-2xl">
              <button
                type="button"
                onClick={() => setActiveTab('participants')}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'participants'
                    ? 'bg-white text-[#634AE2] shadow-2xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>報名者名單（{filteredRegistrations.length}）</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('teams')}
                className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'teams'
                    ? 'bg-white text-[#634AE2] shadow-2xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>已組成的隊伍（{filteredTeams.length}）</span>
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-2">
              {activeEventObj
                ? `目前僅顯示「${activeEventObj.title}」的${activeTab === 'participants' ? '報名參賽者' : '已組成隊伍'}`
                : activeTab === 'participants'
                  ? '顯示全部競賽的即時報名者資料、16 種競賽角色測驗結果與組隊狀態'
                  : '檢視全部競賽已完成組隊的隊伍名稱、成員組成與隊內 16 種角色互補配置'}
            </p>
          </div>

          {/* 篩選控制列：依比賽篩選 + 搜尋 + 16 種角色篩選 */}
          <div className="flex flex-wrap items-center gap-3">
            {/* 依比賽篩選下拉選單 */}
            <select
              value={selectedEventFilter}
              onChange={(e) => setSelectedEventFilter(e.target.value)}
              className="bg-gray-900 text-white rounded-xl px-3.5 py-2 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="ALL">全部競賽（{events.length} 場）</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  競賽：{ev.title}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2">
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'participants'
                    ? '搜尋姓名、學校、隊伍或編號...'
                    : '搜尋隊伍名稱或成員姓名...'
                }
                className="text-xs bg-transparent outline-none w-44"
              />
            </div>

            <select
              value={selectedPersonaFilter}
              onChange={(e) => setSelectedPersonaFilter(e.target.value)}
              className="bg-[#F3F0FF] border border-[#634AE2]/25 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#634AE2] outline-none cursor-pointer"
            >
              <option value="ALL">全部 16 種競賽角色</option>
              {PERSONA_ROLES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id}｜{p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 視圖 A：報名者名單表格（含報名競賽欄位與最新 16 種人格） */}
        {activeTab === 'participants' && (
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] font-bold text-gray-400">
                  <th className="py-3.5 px-4">報名編號</th>
                  <th className="py-3.5 px-4">報名競賽</th>
                  <th className="py-3.5 px-4">參賽者</th>
                  <th className="py-3.5 px-4">學校／單位</th>
                  <th className="py-3.5 px-4">擅長專長</th>
                  <th className="py-3.5 px-4">競賽角色（16 人格）</th>
                  <th className="py-3.5 px-4">組隊狀態</th>
                  <th className="py-3.5 px-4">報名時間</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs">
                {filteredRegistrations.map((reg) => {
                  const persona = getPersonaById(reg.personaId);
                  const isMatched = reg.teamStatus === '已組隊';

                  return (
                    <tr key={reg.ticketId} className="hover:bg-gray-50/70 transition">
                      <td className="py-4 px-4 font-mono font-semibold text-gray-600">
                        {reg.ticketId}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-block font-bold text-gray-800 bg-gray-100 px-2.5 py-1 rounded-lg">
                          {reg.eventTitle}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-bold text-gray-900">{reg.participantName}</div>
                        <div className="text-[11px] text-gray-400">{reg.email}</div>
                      </td>
                      <td className="py-4 px-4 text-gray-700 font-medium">{reg.school}</td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1.5">
                          {reg.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-lg bg-[#F3F0FF] text-[#634AE2] text-[11px] font-semibold"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EDE9FE] text-[#634AE2] text-[11px] font-bold">
                          <span>
                            {persona.id}｜{persona.name}
                          </span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold ${
                            isMatched
                              ? 'bg-[#E6F1D5] text-[#4D7C0F]'
                              : 'bg-[#EDE9FE] text-[#634AE2]'
                          }`}
                        >
                          {isMatched ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          <span>
                            {reg.teamStatus}
                            {reg.teamName ? `（${reg.teamName}）` : ''}
                          </span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-400">{reg.registeredAt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredRegistrations.length === 0 && (
              <div className="py-12 text-center space-y-2">
                <p className="text-xs text-gray-400">
                  {activeEventObj
                    ? `「${activeEventObj.title}」目前尚無符合篩選條件的報名紀錄。`
                    : '找不到符合條件的報名者紀錄。'}
                </p>
                {selectedEventFilter !== 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setSelectedEventFilter('ALL')}
                    className="text-xs font-bold text-[#634AE2] hover:underline"
                  >
                    檢視全部競賽名單
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* 視圖 B：已組成的隊伍列表 */}
        {activeTab === 'teams' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {filteredTeams.map((team) => (
              <div
                key={team.id}
                className="rounded-3xl border border-gray-100 bg-[#FAF9F6] p-6 flex flex-col justify-between space-y-5"
              >
                <div>
                  {/* 隊伍狀態與所屬競賽 */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>
                          {team.status}（{team.members.length} 人）
                        </span>
                      </span>
                      <span className="text-[11px] font-semibold text-[#634AE2] bg-white px-2.5 py-1 rounded-full border border-[#634AE2]/15">
                        {team.eventTitle}
                      </span>
                    </div>
                    <span className="text-[11px] text-gray-400">成團：{team.formedAt}</span>
                  </div>

                  {/* 隊伍名稱與標語 */}
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{team.teamName}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">「{team.slogan}」</p>
                    </div>
                    <Link
                      href={`/events/${team.eventId}/register/team/${team.id}`}
                      className="text-xs font-bold text-[#634AE2] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>隊伍頁面</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* 隊伍成員與各自 16 角色明細 */}
                  <div className="mt-4 space-y-2">
                    <div className="text-[11px] font-bold text-gray-400">成員與角色組成</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {team.members.map((m) => {
                        const mPersona = getPersonaById(m.personaId);
                        return (
                          <div
                            key={m.name}
                            className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-xs font-bold text-gray-900">{m.name}</span>
                              {m.role === '隊長' ? (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-[#FEF3C7] text-[#D97706] px-2 py-0.5 rounded-full">
                                  <Crown className="w-2.5 h-2.5" />
                                  <span>隊長</span>
                                </span>
                              ) : (
                                <span className="text-[10px] text-gray-400">隊員</span>
                              )}
                            </div>
                            <div className="text-[11px] text-gray-500 mt-0.5">
                              {m.school} ・ {m.skill}
                            </div>
                            <div className="mt-2">
                              <span className="inline-block text-[10px] font-bold text-[#634AE2] bg-[#F3F0FF] px-2 py-0.5 rounded-md">
                                {mPersona.id}｜{mPersona.name}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredTeams.length === 0 && (
              <div className="col-span-full py-12 text-center text-xs text-gray-400">
                {activeEventObj
                  ? `「${activeEventObj.title}」目前尚無符合篩選條件的已組成隊伍。`
                  : '找不到符合條件的已組成隊伍。'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}