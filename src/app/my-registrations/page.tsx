'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  Ticket,
  Users,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Award,
  X,
  Check,
  Send,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateUserPersona, getPersonaById } from '@/data/mockData';

interface PastEventItem {
  id: string;
  ticketId: string;
  eventTitle: string;
  dateRange: string;
  location: string;
  teamName: string;
  teammates: {
    id: string;
    name: string;
    school: string;
    personaId: string;
    skill: string;
  }[];
}

const PAST_EVENTS_DATA: PastEventItem[] = [
  {
    id: 'nccu-hackathon-2026-spring',
    ticketId: 'EVT-2026-00084',
    eventTitle: '2026 政大智慧校園創新黑客松',
    dateRange: '2026.05.16 (六) — 05.17 (日)',
    location: '政治大學・達賢圖書館 7F',
    teamName: '深夜寫扣不睡覺',
    teammates: [
      {
        id: 'yujin',
        name: '安宥真',
        school: '國立政治大學 企業管理學系',
        personaId: '16',
        skill: '產品企劃・簡報表達',
      },
      {
        id: 'liz',
        name: 'Liz',
        school: '國立臺灣大學 資訊工程學系',
        personaId: '13',
        skill: '前後端技術實作',
      },
    ],
  },
  {
    id: 'brand-case-2025',
    ticketId: 'EVT-2025-00419',
    eventTitle: '2025 全國大專院校商業個案大賽',
    dateRange: '2025.11.08 (六) — 11.09 (日)',
    location: '政治大學・商學院國際會議廳',
    teamName: '提案一定過',
    teammates: [
      {
        id: 'rei',
        name: '直井怜',
        school: '國立政治大學 廣告學系',
        personaId: '14',
        skill: 'UI／UX 與簡報視覺',
      },
    ],
  },
];

const ENDORSEMENT_OPTIONS = [
  '準時交付',
  '簡報神隊友',
  '回應迅速',
  '技術救援王',
  '善於傾聽',
  '創意點子王',
  '主動補位',
  '邏輯清晰',
];

export default function MyRegistrationsPage() {
  const { registrations, events, draft } = useApp();

  // 篩選出目前登入者（張員瑛）進行中的報名紀錄
  const activeRecords = registrations.filter(
    (r) => r.participantName === draft.name || r.email === draft.email
  );

  // 取得目前使用者的專屬競賽角色
  const myPersona = useMemo(() => {
    if (draft.quizAnswers && Object.keys(draft.quizAnswers).length > 0) {
      return calculateUserPersona(draft.quizAnswers);
    }
    const latestPersonaId = activeRecords[0]?.personaId || '06';
    return getPersonaById(latestPersonaId);
  }, [draft.quizAnswers, activeRecords]);

  // 過去比賽隊友評價彈窗狀態
  const [evaluatingEvent, setEvaluatingEvent] = useState<PastEventItem | null>(null);
  const [selectedTags, setSelectedTags] = useState<Record<string, string[]>>({});
  const [feedbackNotes, setFeedbackNotes] = useState<Record<string, string>>({});
  const [submittedEventIds, setSubmittedEventIds] = useState<string[]>([]);

  const handleOpenReviewModal = (pastEv: PastEventItem) => {
    setEvaluatingEvent(pastEv);
  };

  const toggleEndorsementTag = (mateId: string, tag: string) => {
    setSelectedTags((prev) => {
      const current = prev[mateId] || [];
      const exists = current.includes(tag);
      return {
        ...prev,
        [mateId]: exists ? current.filter((t) => t !== tag) : [...current, tag],
      };
    });
  };

  const handleSubmitReviews = () => {
    if (!evaluatingEvent) return;
    setSubmittedEventIds((prev) =>
      prev.includes(evaluatingEvent.id) ? prev : [...prev, evaluatingEvent.id]
    );
    setEvaluatingEvent(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 pb-20">
      {/* 頁面頂部標題 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">我的報名與參賽紀錄</h1>
          <p className="text-sm text-gray-500 mt-1">
            查看進行中的競賽媒合狀態、專屬合作角色，並為過去並肩作戰的隊友留下正向認證。
          </p>
        </div>
        <Link
          href="/"
          className="bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-bold px-5 py-3 rounded-xl inline-flex items-center gap-1.5 transition"
        >
          <span>探索更多競賽</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 頂部橫幅：專屬 EVORA 競賽角色大圖卡 */}
      <div className="bg-[#EDE9FE]/80 border border-[#634AE2]/20 rounded-3xl p-7 md:p-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#634AE2] uppercase bg-white/80 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YOUR EVORA PERSONA ・ 你的競賽角色</span>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mt-3">
            {myPersona.id}｜{myPersona.name}
          </h2>
          <p className="text-sm font-bold text-[#634AE2] mt-1.5">「{myPersona.tagline}」</p>

          <p className="text-xs text-gray-700 leading-relaxed mt-3">{myPersona.description}</p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-xs font-bold text-gray-500">核心特質：</span>
            {myPersona.traits.map((trait) => (
              <span
                key={trait}
                className="px-3 py-1 rounded-full bg-[#634AE2] text-white text-xs font-semibold"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-purple-200 lg:pl-8 space-y-4">
          <div className="bg-white/85 rounded-2xl p-5">
            <div className="text-xs font-semibold text-gray-500">你可以優先認識的互補角色</div>
            <div className="flex flex-wrap gap-2 mt-2.5">
              {myPersona.recommendedPartners.map((partner) => (
                <span
                  key={partner}
                  className="px-3 py-1.5 rounded-xl bg-[#F3F0FF] text-[#634AE2] text-xs font-bold"
                >
                  {partner}
                </span>
              ))}
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mt-3">
              這些角色能與你的「{myPersona.traits[0]}」形成互補，在分工與節奏上更容易達成默契。
            </p>
          </div>

          <div className="text-[11px] text-gray-500">
            合作補充：每週 3–6 小時投入時間 ｜ 系統已依角色特質為你篩選推薦團隊與隊友
          </div>
        </div>
      </div>

      {/* 區塊一：進行中的報名活動（不顯示評價隊友按鈕） */}
      <section className="mt-10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">進行中的報名（{activeRecords.length}）</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              比賽結束後，系統將自動開放隊友互評與正向標籤認證。
            </p>
          </div>
        </div>

        {activeRecords.map((rec) => {
          const recPersona = getPersonaById(rec.personaId);
          const matchedEvent = events.find((e) => e.id === rec.eventId);

          return (
            <div
              key={rec.ticketId}
              className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#634AE2] bg-[#F3F0FF] px-3 py-1 rounded-full">
                    <Ticket className="w-3.5 h-3.5" />
                    <span>{rec.ticketId}</span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${
                      rec.teamStatus === '已組隊'
                        ? 'bg-[#ECFDF5] text-[#059669]'
                        : 'bg-[#FFFBEB] text-[#D97706]'
                    }`}
                  >
                    {rec.teamStatus === '已組隊' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    <span>{rec.teamStatus}</span>
                  </span>

                  <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    角色：{recPersona.id}｜{recPersona.name}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-gray-900">{rec.eventTitle}</h3>

                <div className="flex flex-wrap items-center gap-6 text-xs text-gray-500 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#634AE2]" />
                    <span>{matchedEvent?.dateRange || '2026.12.19 (六) — 12.20 (日)'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#634AE2]" />
                    <span>{matchedEvent?.location || '政治大學・藝文中心3F'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#634AE2]" />
                    <span>隊伍：{rec.teamName || '尚未加入隊伍'}</span>
                  </span>
                </div>
              </div>

              {/* 進行中比賽僅保留「活動詳情」按鈕 */}
              <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                <Link
                  href={`/events/${rec.eventId}`}
                  className="bg-[#F3F4F6] hover:bg-gray-200 text-gray-800 text-xs font-bold px-5 py-3 rounded-xl inline-flex items-center gap-1.5 transition"
                >
                  <span>活動詳情</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* 區塊二：過去已完賽紀錄（開放「評價隊友」功能） */}
      <section className="mt-12 space-y-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            過去完賽紀錄與隊友評價（{PAST_EVENTS_DATA.length}）
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            為曾經一起完成比賽的夥伴點亮正向特質標籤，累積對方的協作信用。
          </p>
        </div>

        {PAST_EVENTS_DATA.map((pastEv) => {
          const isReviewed = submittedEventIds.includes(pastEv.id);

          return (
            <div
              key={pastEv.id}
              className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    <Ticket className="w-3.5 h-3.5" />
                    <span>{pastEv.ticketId}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-bold bg-[#ECFDF5] text-[#059669] px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>已完賽</span>
                  </span>

                  <span className="text-xs font-semibold text-[#634AE2] bg-[#F3F0FF] px-3 py-1 rounded-full">
                    同隊隊友：{pastEv.teammates.map((m) => m.name).join('、')}
                  </span>
                </div>

                <h3 className="text-xl font-black text-gray-900">{pastEv.eventTitle}</h3>

                <div className="flex flex-wrap items-center gap-6 text-xs text-gray-500 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{pastEv.dateRange}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    <span>{pastEv.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    <span>隊伍：{pastEv.teamName}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
                <button
                  type="button"
                  onClick={() => handleOpenReviewModal(pastEv)}
                  className={`text-xs font-bold px-5 py-3 rounded-xl inline-flex items-center gap-1.5 transition cursor-pointer ${
                    isReviewed
                      ? 'bg-[#EDE9FE] text-[#634AE2] hover:bg-[#E0D7FF]'
                      : 'bg-[#634AE2] hover:bg-[#5239D1] text-white shadow-xs'
                  }`}
                >
                  {isReviewed ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>已完成評價（修改）</span>
                    </>
                  ) : (
                    <>
                      <Award className="w-3.5 h-3.5" />
                      <span>評價隊友</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* 評價過去比賽隊友彈窗（延續平台紫白圓角設計風格） */}
      {evaluatingEvent && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-100 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl">
            {/* 彈窗頂部紫色標題區 */}
            <div className="bg-[#EDE9FE]/80 px-7 py-6 flex items-start justify-between gap-4 border-b border-purple-100">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#634AE2] bg-white px-2.5 py-0.5 rounded-full">
                  <Award className="w-3.5 h-3.5" />
                  <span>完賽隊友正向認證</span>
                </div>
                <h3 className="text-xl font-black text-gray-900 mt-2">
                  評價「{evaluatingEvent.teamName}」的夥伴
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {evaluatingEvent.eventTitle} ・ 選擇最符合隊友表現的標籤，協助他們建立個人檔案信用
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEvaluatingEvent(null)}
                className="w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-gray-500 hover:text-gray-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 隊友逐一評價表單 */}
            <div className="p-7 space-y-6">
              {evaluatingEvent.teammates.map((mate) => {
                const matePersona = getPersonaById(mate.personaId);
                const activeTags = selectedTags[mate.id] || [];

                return (
                  <div
                    key={mate.id}
                    className="bg-[#FAF9F6] rounded-2xl border border-gray-100 p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-gray-900">{mate.name}</span>
                          <span className="text-[11px] font-bold text-[#634AE2] bg-[#EDE9FE] px-2.5 py-0.5 rounded-full">
                            {matePersona.id}｜{matePersona.name}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {mate.school} ・ 負責：{mate.skill}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-[#634AE2]">
                        已選 {activeTags.length} 項特質
                      </span>
                    </div>

                    {/* 正向認證標籤選擇 */}
                    <div>
                      <div className="text-xs font-bold text-gray-700 mb-2">
                        點選你想給 {mate.name} 的正向標籤：
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ENDORSEMENT_OPTIONS.map((tag) => {
                          const isSelected = activeTags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleEndorsementTag(mate.id, tag)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                                isSelected
                                  ? 'bg-[#634AE2] text-white shadow-2xs'
                                  : 'bg-white border border-gray-200 text-gray-600 hover:border-[#634AE2]/50 hover:text-[#634AE2]'
                              }`}
                            >
                              {isSelected ? `✓ ${tag}` : `+ ${tag}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 簡短合作評語 */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">
                        想對隊友說的一句話（選填）
                      </label>
                      <input
                        type="text"
                        value={feedbackNotes[mate.id] || ''}
                        onChange={(e) =>
                          setFeedbackNotes((prev) => ({ ...prev, [mate.id]: e.target.value }))
                        }
                        placeholder={`例如：跟 ${mate.name} 合作超安心，簡報整理得很清楚！`}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#634AE2]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 彈窗底部操作按鈕 */}
            <div className="px-7 py-5 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/60 rounded-b-3xl">
              <button
                type="button"
                onClick={() => setEvaluatingEvent(null)}
                className="px-5 py-2.5 rounded-xl bg-[#EFECE6] hover:bg-gray-200 text-gray-700 text-xs font-semibold transition"
              >
                稍後再說
              </button>
              <button
                type="button"
                onClick={handleSubmitReviews}
                className="px-6 py-2.5 rounded-xl bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-bold inline-flex items-center gap-1.5 transition shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>送出隊友評價</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}