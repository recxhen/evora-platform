'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Link as LinkIcon,
  FileText,
  Upload,
  X,
  AlertCircle,
} from 'lucide-react';
import Stepper from '@/components/Stepper';
import { useApp } from '@/context/AppContext';

const SKILL_OPTIONS = ['UI／UX 設計', '產品企劃', '前端開發', '後端開發', '行銷策略', '資料分析'];
const DESIRED_OPTIONS = ['前端開發', '後端開發', '行銷策略', 'UI／UX 設計', '都可以'];
const BIO_QUICK_TEMPLATES = [
  '對產品企劃與使用者體驗很有熱忱，希望能找到一起衝刺決賽的夥伴！',
  '熟悉前後端開發實作，喜歡快節奏原型驗證，歡迎缺技術的隊伍找我。',
  '第一次參加這類競賽，願意投入時間學習與執行，期待認識跨系隊友。',
];

function RegisterFormContent() {
  const params = useParams();
  const router = useRouter();
  const { events, draft, updateDraft } = useApp();
  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];

  const [errorMsg, setErrorMsg] = useState('');

  const toggleMySkill = (skill: string) => {
    setErrorMsg('');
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

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateDraft({ cvFileName: file.name });
    }
  };

  const handleNext = () => {
    if (!draft.name.trim() || !draft.email.trim() || !draft.school.trim()) {
      setErrorMsg('請先填寫完整的「姓名、電子郵件與學校／系級」必填欄位。');
      return;
    }
    if (draft.mySkills.length === 0) {
      setErrorMsg('請至少選擇一項你的「擅長領域」，系統才能為你配對互補隊友。');
      return;
    }
    router.push(`/events/${event.id}/register/quiz`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-16">
      <Stepper currentStep={1} />

      <div className="max-w-5xl mx-auto mt-4">
        <h1 className="text-3xl font-black text-gray-900">一個人出發，找到合拍隊友。</h1>
        <p className="text-sm text-gray-500 mt-2">
          只需填寫標示 <span className="text-[#634AE2] font-bold">*</span> 的基本必填欄位即可前往測驗，其餘經歷與自我介紹皆可自由選填。
        </p>

        {errorMsg && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-4 py-3 rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
          {/* 左側表單區 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 01 基本資料（必填） */}
            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">01 基本資料</h2>
                <span className="text-[11px] font-semibold text-[#634AE2] bg-[#F3F0FF] px-2.5 py-0.5 rounded-full">
                  必填區塊
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    姓名 <span className="text-[#634AE2]">*</span>
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => {
                      setErrorMsg('');
                      updateDraft({ name: e.target.value });
                    }}
                    placeholder="請輸入真實姓名"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    電子郵件 <span className="text-[#634AE2]">*</span>
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) => {
                      setErrorMsg('');
                      updateDraft({ email: e.target.value });
                    }}
                    placeholder="用於接收組隊通知信"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    學校／系級或公司 <span className="text-[#634AE2]">*</span>
                  </label>
                  <input
                    type="text"
                    value={draft.school}
                    onChange={(e) => {
                      setErrorMsg('');
                      updateDraft({ school: e.target.value });
                    }}
                    placeholder="例如：國立政治大學 廣告學系大四"
                    className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-[#634AE2]"
                  />
                </div>
              </div>

              {/* 02 你的專長（複選為必填，自我介紹改為明確選填） */}
              <div className="border-t border-gray-100 my-6 pt-6">
                <h2 className="text-base font-bold text-gray-900">02 你的專長與簡介</h2>
                <label className="block text-xs text-gray-600 mt-3 mb-2">
                  擅長領域 <span className="text-[#634AE2] font-bold">*</span>（可複選）
                </label>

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
                            ? 'bg-[#634AE2] text-white font-semibold shadow-2xs'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>

                {/* 明確標示為「選填」並提供一鍵帶入範本，降低卡關機率 */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-medium text-gray-700">
                      自我介紹{' '}
                      <span className="text-gray-400 font-normal">（選填，可先略過或點下方快速帶入）</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {BIO_QUICK_TEMPLATES.map((tpl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => updateDraft({ bio: tpl })}
                        className="text-[11px] bg-[#F3F0FF] hover:bg-[#E5DFFF] text-[#634AE2] px-3 py-1 rounded-full transition"
                      >
                        + 帶入範本 {i + 1}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <textarea
                      rows={3}
                      maxLength={200}
                      value={draft.bio}
                      onChange={(e) => updateDraft({ bio: e.target.value })}
                      placeholder="簡單聊聊你想在比賽中嘗試的角色或目標（不填寫也能直接進入下一步）"
                      className="w-full border border-gray-200 rounded-2xl p-3.5 text-sm outline-none focus:border-[#634AE2]"
                    />
                    <span className="absolute bottom-3 right-3 text-[11px] text-gray-400">
                      {draft.bio.length} / 200
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 03 【新增】個人履歷、LinkedIn 與作品集（選填） */}
            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">03 個人經歷與作品集</h2>
                <span className="text-[11px] text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">
                  全部選填 ・ 提升組隊邀請率
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                附上 LinkedIn、個人網站或 CV，能讓潛在隊友更快速了解你的過往專案與實作經驗。
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    LinkedIn 個人檔案連結（選填）
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 focus-within:border-[#634AE2]">
                    <LinkIcon className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
                    <input
                      type="url"
                      value={draft.linkedinUrl}
                      onChange={(e) => updateDraft({ linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full text-xs outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    個人作品集 / GitHub / Notion（選填）
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2 focus-within:border-[#634AE2]">
                    <LinkIcon className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
                    <input
                      type="url"
                      value={draft.portfolioUrl}
                      onChange={(e) => updateDraft({ portfolioUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full text-xs outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* CV PDF 檔案上傳區 */}
              <div className="mt-4">
                <label className="block text-xs font-medium text-gray-700 mb-1.5">
                  上傳 CV / 履歷檔案（選填，支援 PDF）
                </label>

                {draft.cvFileName ? (
                  <div className="flex items-center justify-between bg-[#F3F0FF] border border-[#634AE2]/30 rounded-xl px-4 py-3 text-xs">
                    <div className="flex items-center gap-2 text-[#634AE2] font-semibold">
                      <FileText className="w-4 h-4" />
                      <span>{draft.cvFileName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateDraft({ cvFileName: '' })}
                      className="text-gray-400 hover:text-gray-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="border border-dashed border-gray-300 hover:border-[#634AE2] rounded-2xl p-4 flex items-center justify-center gap-2 text-xs text-gray-500 hover:text-[#634AE2] cursor-pointer transition">
                    <Upload className="w-4 h-4" />
                    <span>點擊選擇 PDF 履歷檔案（上限 10MB）</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* 04 你想認識怎樣的隊友 */}
            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              <h2 className="text-base font-bold text-gray-900">04 你想認識怎樣的隊友？</h2>
              <label className="block text-xs text-gray-500 mt-2 mb-3">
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
            </div>

            {/* 底部操作列 */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <Link
                href={`/events/${event.id}`}
                className="inline-flex items-center gap-2 bg-[#EFECE6] hover:bg-gray-200 text-gray-700 text-xs font-medium px-5 py-3.5 rounded-xl transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回活動介紹</span>
              </Link>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 bg-[#634AE2] hover:bg-[#5239D1] text-white text-sm font-bold px-8 py-4 rounded-xl transition shadow-md shadow-[#634AE2]/20"
              >
                <span>儲存資料並開始 2 分鐘測驗</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 右側紫底活動摘要卡 */}
          <aside className="bg-[#EDE9FE]/70 rounded-3xl p-7 sticky top-28">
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