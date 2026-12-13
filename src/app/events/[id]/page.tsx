'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { useApp } from '@/context/AppContext';

const SKILL_OPTIONS = ['UI／UX 設計', '產品企劃', '前端開發', '後端開發', '其他(自行填寫)'];
const DESIRED_OPTIONS = ['前端開發', '後端開發', '行銷策略', '都可以'];

function RegisterFormContent() {
  const params = useParams();
  const router = useRouter();
  const { events, draft, updateDraft } = useApp();
  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];

  const toggleMySkill = (skill: string) => {
    const exists = draft.mySkills.includes(skill);
    updateDraft({
      mySkills: exists
        ? draft.mySkills.filter((s) => s !== skill)
        : [...draft.mySkills, skill],
    });
  };

  const toggleDesiredSkill = (skill: string) => {
    const exists = draft.desiredSkills.includes(skill);
    updateDraft({
      desiredSkills: exists
        ? draft.desiredSkills.filter((s) => s !== skill)
        : [...draft.desiredSkills, skill],
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-16">
      <Stepper currentStep={1} />

      <div className="max-w-5xl mx-auto mt-4">
        <h1 className="text-3xl font-black text-gray-900">一個人出發，找到合拍隊友。</h1>
        <p className="text-sm text-gray-500 mt-2">
          先填寫個人資料與隊友偏好，再透過測驗探索合作風格。標示 * 為必填。
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              <h2 className="text-base font-bold text-gray-900">01 基本資料</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">姓名 *</label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => updateDraft({ name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">電子郵件 *</label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => updateDraft({ email: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">學校／公司 *</label>
                  <input
                    type="text"
                    value={draft.school}
                    onChange={(e) => updateDraft({ school: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
              </div>

              <div className="border-t border-gray-100 my-6 pt-6">
                <h2 className="text-base font-bold text-gray-900">02 你的專長</h2>
                <label className="block text-xs text-gray-500 mt-3 mb-2">擅長領域 *（可複選）</label>

                <div className="flex flex-wrap gap-2.5">
                  {SKILL_OPTIONS.map((skill) => {
                    const selected = draft.mySkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => toggleMySkill(skill)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
                          selected
                            ? 'bg-[#EDE9FE] text-[#634AE2] font-semibold'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>

                <label className="block text-xs text-gray-500 mt-5 mb-2">自我介紹</label>
                <div className="relative">
                  <textarea
                    rows={3}
                    maxLength={200}
                    value={draft.bio}
                    onChange={(e) => updateDraft({ bio: e.target.value })}
                    className="w-full border border-gray-200 rounded-2xl p-3.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                  <span className="absolute bottom-3 right-3 text-[11px] text-gray-400">
                    {draft.bio.length} / 200
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              <h2 className="text-base font-bold text-gray-900">03 你想認識怎樣的隊友？</h2>
              <label className="block text-xs text-gray-500 mt-3 mb-2">
                希望隊友具備的專長（可複選，選填）
              </label>

              <div className="flex flex-wrap gap-2.5">
                {DESIRED_OPTIONS.map((skill) => {
                  const selected = draft.desiredSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleDesiredSkill(skill)}
                      className={`px-4 py-2 rounded-xl text-xs font-medium transition ${
                        selected
                          ? 'bg-[#EDE9FE] text-[#634AE2] font-semibold'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-gray-400 mt-4">
                系統會結合你的偏好與測驗結果，推薦合拍的隊伍。
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                href={`/events/${event.id}`}
                className="inline-flex items-center gap-2 bg-[#EFECE6] hover:bg-gray-200 text-gray-700 text-xs font-medium px-5 py-3 rounded-xl transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回活動</span>
              </Link>

              <span className="text-xs text-gray-400 hidden sm:inline">
                資料僅供本次活動與隊伍媒合使用。
              </span>

              <button
                type="button"
                onClick={() => router.push(`/events/${event.id}/register/quiz`)}
                className="inline-flex items-center gap-2 bg-[#634AE2] hover:bg-[#5239D1] text-white text-sm font-semibold px-7 py-3.5 rounded-xl transition"
              >
                <span>儲存並前往測驗</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <aside className="bg-[#EDE9FE]/70 rounded-3xl p-7">
            <span className="text-xs font-semibold text-[#634AE2]">你正在報名</span>
            <h3 className="text-2xl font-black text-gray-900 mt-2 leading-snug">{event.title}</h3>
            <p className="text-xs text-gray-500 mt-2">12.19 — 12.20 ／ 藝文中心</p>

            <div className="border-t border-purple-200/60 my-6 pt-6">
              <h4 className="text-base font-bold text-gray-900">一個人，也能找到好隊友。</h4>
              <p className="text-xs text-gray-600 leading-relaxed mt-2">
                接下來的 8 道小問題，會幫助我們了解你的合作風格，推薦最適合你的團隊。
              </p>
            </div>

            <div>
              <div className="text-xs font-semibold text-[#634AE2]">約 2 分鐘完成測驗</div>
              <p className="text-xs text-gray-500 mt-1">完成測驗後，即可查看適合你的隊伍。</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function RegisterFormPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入報名表單中...</div>}>
      <RegisterFormContent />
    </Suspense>
  );
}