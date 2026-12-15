'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserCheck, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { role, setRole, updateDraft } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>(role);
  const [email, setEmail] = useState('yuaningchang@mail.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleSelectRolePreset = (target: UserRole) => {
    setSelectedRole(target);
    if (target === 'participant') {
      setEmail('yuaningchang@mail.com');
    } else {
      setEmail('xcollege@nccu.edu.tw');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRole(selectedRole);

    if (selectedRole === 'participant') {
      updateDraft({ email });
      router.push('/');
    } else {
      router.push('/organizer');
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* 背景裝飾幾何色塊 */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-0 flex items-end justify-between overflow-hidden">
        <div className="relative flex items-end -ml-6">
          <div className="w-56 h-28 rounded-t-full bg-[#D8CCF8]/70" />
          <div className="w-64 h-24 rounded-t-full bg-[#D9F99D]/70 -ml-14" />
        </div>
        <div className="relative flex items-end -mr-8">
          <div className="w-80 h-44 rounded-t-full bg-[#D8CCF8]/75" />
          <div className="w-64 h-32 rounded-t-full bg-[#D9F99D]/75 -ml-16" />
        </div>
      </div>

      <div className="w-full max-w-lg bg-white rounded-3xl border border-gray-100 shadow-lg p-8 md:p-10 relative z-10">
        {/* 品牌標誌 */}
        <div className="flex items-center gap-2">
          <img
            src="/images/evora-logo.png"
            alt="EVORA Logo"
            className="w-10 h-6 object-contain"
          />
          <span className="text-2xl leading-none font-black italic tracking-tight text-gray-900">
            EVORA
          </span>
        </div>

        <h1 className="text-2xl font-black text-gray-900 mt-5">歡迎回來，請選擇登入身分</h1>
        <p className="text-xs text-gray-500 mt-1.5">
          選擇你要進入的平台模式，系統將自動為你載入對應功能與儀表板。
        </p>

        <form onSubmit={handleLoginSubmit} className="mt-6 space-y-6">
          {/* 身分選擇卡片區 */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-2.5">
              01 選擇你的平台身分
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* 報名者／參賽者 */}
              <button
                type="button"
                onClick={() => handleSelectRolePreset('participant')}
                className={`p-4 rounded-2xl border-2 text-left transition relative ${
                  selectedRole === 'participant'
                    ? 'border-[#634AE2] bg-[#F3F0FF]/80'
                    : 'border-gray-100 bg-gray-50/70 hover:border-gray-200'
                }`}
              >
                {selectedRole === 'participant' && (
                  <CheckCircle2 className="w-4 h-4 text-[#634AE2] absolute top-3.5 right-3.5" />
                )}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                    selectedRole === 'participant'
                      ? 'bg-[#634AE2] text-white'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-gray-900">我是報名者</div>
                <div className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                  探索校園競賽、完成合作風格測驗與媒合隊友
                </div>
              </button>

              {/* 主辦方 */}
              <button
                type="button"
                onClick={() => handleSelectRolePreset('organizer')}
                className={`p-4 rounded-2xl border-2 text-left transition relative ${
                  selectedRole === 'organizer'
                    ? 'border-[#634AE2] bg-[#F3F0FF]/80'
                    : 'border-gray-100 bg-gray-50/70 hover:border-gray-200'
                }`}
              >
                {selectedRole === 'organizer' && (
                  <CheckCircle2 className="w-4 h-4 text-[#634AE2] absolute top-3.5 right-3.5" />
                )}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                    selectedRole === 'organizer'
                      ? 'bg-[#634AE2] text-white'
                      : 'bg-white text-gray-600'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="text-sm font-bold text-gray-900">我是主辦方</div>
                <div className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                  發布新比賽、查看即時報名人數與參賽者名單
                </div>
              </button>
            </div>
          </div>

          {/* 帳號密碼輸入框 */}
          <div className="space-y-3.5">
            <label className="block text-xs font-bold text-gray-700">
              02 帳號資訊（已帶入體驗帳號）
            </label>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="電子郵件信箱"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>
            <div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="密碼"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#634AE2]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#634AE2] hover:bg-[#5239D1] text-white font-bold text-sm py-4 rounded-2xl flex items-center justify-center gap-2 transition shadow-md shadow-[#634AE2]/20"
          >
            <span>
              以「{selectedRole === 'participant' ? '報名者（張員瑛）' : '主辦方（政大 X學院）'}」身分登入
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}