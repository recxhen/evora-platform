'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Stepper from '@/components/Stepper';
import { QUIZ_QUESTIONS } from '@/data/mockData';
import { useApp } from '@/context/AppContext';

function QuizContent() {
  const params = useParams();
  const router = useRouter();
  const { events, updateDraft } = useApp();

  const eventId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const event = events.find((e) => e.id === eventId) || events[0];

  // ==========================================================================
  // 【分頁與作答狀態設定】
  // - currentPage: 目前所在的測驗頁碼 (1 ~ 5，自動依題庫中的最大 page 計算)
  // - answers: 紀錄每題選取的選項索引陣列，例如 { 1: [0], 5: [0, 4] }
  // ==========================================================================
  const totalPages = Math.max(...QUIZ_QUESTIONS.map((q) => q.page));
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<number, number[]>>({});

  // 篩選出目前頁碼要顯示的題目
  const currentQuestions = QUIZ_QUESTIONS.filter((q) => q.page === currentPage);

  // 計算已完成題數與進度百分比
  const answeredCount = QUIZ_QUESTIONS.filter((q) => (answers[q.id]?.length || 0) > 0).length;
  const progressPercent = Math.round((answeredCount / QUIZ_QUESTIONS.length) * 100);

  // 處理選項點擊（自動判斷單選 maxSelect=1 或複選 maxSelect>1）
  const handleSelectOption = (qId: number, optIdx: number, maxSelect: number) => {
    setAnswers((prev) => {
      const currentSelected = prev[qId] || [];

      if (maxSelect === 1) {
        return { ...prev, [qId]: [optIdx] };
      }

      if (currentSelected.includes(optIdx)) {
        return { ...prev, [qId]: currentSelected.filter((idx) => idx !== optIdx) };
      }
      if (currentSelected.length >= maxSelect) {
        return { ...prev, [qId]: [...currentSelected.slice(1), optIdx] };
      }
      return { ...prev, [qId]: [...currentSelected, optIdx] };
    });
  };

  // 左下角「← 上一步」按鈕邏輯：第 1 頁返回填寫資料，其餘頁碼回到上一頁題目
  const handlePrevStep = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    } else {
      router.push(`/events/${event.id}/register`);
    }
  };

  // 卡片右下角「下一頁 → / 查看你的配對結果 →」邏輯，同步將作答存入 AppContext
  const handleNextStep = () => {
    updateDraft({ quizAnswers: answers });
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    } else {
      router.push(`/events/${event.id}/register/match`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pb-16">
      {/* 頂部 4 步驟進度條（目前位於第 2 步：探索你的特質） */}
      <Stepper currentStep={2} />

      <div className="max-w-5xl mx-auto mt-4">
        <h1 className="text-3xl font-black text-gray-900">你值得被了解</h1>
        <p className="text-sm text-gray-500 mt-2">
          沒有標準答案，選擇最直覺的答案。
          {currentPage === 3 || currentPage === 4 ? '本題可依說明複選。' : '每題皆為單選。'}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 items-start">
          {/* 左側測驗主卡片 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-gray-100 p-7 shadow-2xs">
              {/* 卡片頂部標題與已完成題數 */}
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">合作風格小測驗</h2>
                <span className="text-xs font-semibold text-[#634AE2]">
                  已完成 {answeredCount} / {QUIZ_QUESTIONS.length} 題
                </span>
              </div>

              {/* 紫色進度條 */}
              <div className="w-full h-1 bg-gray-100 rounded-full mt-3 overflow-hidden">
                <div
                  className="h-full bg-[#634AE2] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(progressPercent, 15)}%` }}
                />
              </div>

              {/* 題目列表區塊 */}
              <div className="divide-y divide-gray-100 mt-4">
                {currentQuestions.map((q) => {
                  const selectedList = answers[q.id] || [];

                  return (
                    <div key={q.id} className="py-6">
                      {/* 題號 + 題目敘述 */}
                      <div className="flex items-start gap-3">
                        <span className="text-xs font-bold text-[#634AE2] mt-1">
                          {String(q.id).padStart(2, '0')}
                        </span>
                        <p className="text-sm font-bold text-gray-900 leading-relaxed whitespace-pre-line">
                          {q.question}
                        </p>
                      </div>

                      {/* 選項按鈕列表 */}
                      <div className="space-y-2.5 mt-4 pl-6">
                        {q.options.map((opt, idx) => {
                          const selectedOrder = selectedList.indexOf(idx);
                          const isSelected = selectedOrder !== -1;

                          return (
                            <div
                              key={idx}
                              onClick={() => handleSelectOption(q.id, idx, q.maxSelect)}
                              className={`w-full text-left px-4 py-3.5 rounded-xl text-xs flex items-center justify-between gap-3 cursor-pointer transition ${
                                isSelected
                                  ? 'bg-[#EDE9FE] text-[#634AE2] font-medium'
                                  : 'bg-[#F7F7F7] text-gray-600 hover:bg-gray-100'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                {/* 圓形選取點 */}
                                <span
                                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'border-[#634AE2] bg-[#634AE2]'
                                      : 'border-gray-300 bg-white'
                                  }`}
                                />
                                <span className="leading-relaxed">{opt}</span>
                              </div>

                              {/* 複選題（第 5、6 題）自動顯示「主要 / 次要」標籤 */}
                              {q.maxSelect > 1 && isSelected && (
                                <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#634AE2] text-white">
                                  {selectedOrder === 0 ? '主要' : '次要'}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 卡片底部操作列：第 1~4 頁顯示分頁按鈕，第 5 頁升級為全寬高辨識度引導橫幅 */}
              <div className="pt-5 mt-4 border-t border-gray-100">
                {currentPage < totalPages ? (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">已自動儲存回答</span>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-1.5 bg-[#F3F0FF] hover:bg-[#E5DFFF] text-[#634AE2] font-bold px-5 py-2.5 rounded-xl transition"
                    >
                      <span>
                        下一頁（第 {currentPage + 1} / {totalPages} 頁）
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="bg-[#231B38] text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-[#D9F99D]">
                        太棒了！你已完成全部題目
                      </div>
                      <p className="text-xs text-gray-300 mt-1">
                        點擊右側按鈕，立即查看你的合作風格分析與高契合度隊友推薦。
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#D9F99D] hover:bg-[#c8f07d] text-gray-900 text-sm font-black px-7 py-3.5 rounded-xl transition shadow-md"
                    >
                      <span>查看你的配對結果</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 左下角「← 上一步」按鈕 */}
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex items-center gap-2 bg-[#EFECE6] hover:bg-gray-200 text-gray-700 text-xs font-medium px-5 py-3 rounded-xl transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>上一步</span>
              </button>

              <span className="text-xs text-gray-400">
                第 {currentPage} / {totalPages} 頁
              </span>
            </div>
          </div>

          {/* 右側紫底活動摘要資訊欄 */}
          <aside className="bg-[#EDE9FE]/70 rounded-3xl p-7">
            <span className="text-xs font-semibold text-[#634AE2]">你正在報名</span>
            <h3 className="text-2xl font-black text-gray-900 mt-2 leading-snug">{event.title}</h3>
            <p className="text-xs text-gray-500 mt-2">12.19 — 12.20 ／ 藝文中心</p>

            <div className="border-t border-purple-200/60 my-6 pt-6">
              <h4 className="text-base font-bold text-gray-900">一個人，也能找到好隊友。</h4>
              <p className="text-xs text-gray-600 leading-relaxed mt-2">
                接下來的 {QUIZ_QUESTIONS.length} 道小問題，會幫助我們了解你的合作風格，推薦最適合你的團隊。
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

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-6 py-20 text-sm text-gray-400">載入測驗中...</div>
      }
    >
      <QuizContent />
    </Suspense>
  );
}