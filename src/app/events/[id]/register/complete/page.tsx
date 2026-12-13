'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Check, ArrowRight } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { useApp } from '@/context/AppContext';

function CompleteContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { events, draft } = useApp();

  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];
  const teamName = searchParams.get('team') || '蟹堡王';

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <Stepper currentStep={4} />

      <div className="max-w-5xl mx-auto mt-4">
        {/* 深紫黑色成功橫幅 */}
        <div className="bg-[#231B38] text-white rounded-3xl p-8 flex items-start gap-5">
          <div className="w-11 h-11 rounded-full bg-[#D9F99D] text-gray-900 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-6 h-6 stroke-[3]" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">組隊成功，下一站見！</h1>
            <p className="text-xs sm:text-sm text-gray-300 mt-2">
              確認信已寄至 {draft.email}，請留意你的收件匣。
            </p>
            <div className="text-xs font-medium text-[#D9F99D] mt-4">
              活動報名已完成 ・ 隊伍加入申請已送出
            </div>
          </div>
        </div>

        {/* 憑證與申請進度雙欄卡片 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* 左側憑證 */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#634AE2]">你的活動報名憑證</span>
              <h2 className="text-2xl font-black text-gray-900 mt-2 pb-5 border-b border-gray-100">
                {event.title}
              </h2>

              <div className="grid grid-cols-2 gap-y-5 mt-5 text-sm">
                <div>
                  <div className="text-xs text-gray-400">參賽者</div>
                  <div className="font-bold text-gray-900 mt-1">{draft.name}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">報名編號</div>
                  <div className="font-bold text-gray-900 mt-1">EVT-2026-00128</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">活動日期</div>
                  <div className="font-bold text-gray-900 mt-1">2026.12.19 — 12.20</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">活動地點</div>
                  <div className="font-bold text-gray-900 mt-1">{event.location}</div>
                </div>
              </div>
            </div>

            <div className="bg-[#F3F6EA] text-[#4D7C0F] text-xs font-medium px-4 py-3 rounded-xl mt-6 flex items-center gap-2">
              <Check className="w-3.5 h-3.5" />
              <span>活動報名已確認 ・ {event.fee}</span>
            </div>
          </div>

          {/* 右側隊伍申請進度 */}
          <div className="bg-[#EDE9FE]/70 rounded-3xl p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold text-[#634AE2]">隊伍申請進度</span>
              <h3 className="text-2xl font-black text-gray-900 mt-2">{teamName}</h3>

              <div className="inline-block bg-white text-[#634AE2] text-xs font-semibold px-5 py-2.5 rounded-xl mt-4 shadow-2xs">
                等待隊長回覆
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mt-5">
                你的加入申請已成功送出。
                <br />
                隊長確認後，將以電子郵件通知你。
              </p>
            </div>

            <div className="border-t border-purple-200/70 pt-4 mt-6 text-[11px] text-gray-500 leading-relaxed">
              活動報名不受隊伍審核進度影響。
              <br />
              你可以在「我的報名」隨時查看最新狀態。
            </div>
          </div>
        </div>

        {/* 底部操作按鈕 */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Link
            href="/square"
            className="bg-[#634AE2] hover:bg-[#5239D1] text-white text-xs font-semibold px-8 py-3.5 rounded-xl inline-flex items-center gap-2 transition"
          >
            <span>查看我的報名</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="bg-[#EFECE6] hover:bg-gray-200 text-gray-800 text-xs font-semibold px-8 py-3.5 rounded-xl transition"
          >
            繼續探索活動
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CompletePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入報名憑證中...</div>}>
      <CompleteContent />
    </Suspense>
  );
}