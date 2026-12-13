'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, UserCheck, Briefcase } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSwitchRole = (targetRole: 'participant' | 'organizer') => {
    setRole(targetRole);
    setMenuOpen(false);
    if (targetRole === 'organizer') {
      router.push('/organizer');
    } else {
      router.push('/');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* 左側品牌 Logo 區 + 主選單（gap-9 讓選單適度往右推一點） */}
        <div className="flex items-center gap-15">
          <Link
            href={role === 'organizer' ? '/organizer' : '/'}
            className="inline-flex items-center gap-4 shrink-0"
          >
            <img
              src="/images/evora-logo.png"
              alt="EVORA Logo"
              className="w-11 h-7 shrink-0 object-contain object-right block"
            />
            <span className="text-3xl leading-none font-black italic tracking-tight text-gray-900">
              EVORA
            </span>
            {role === 'organizer' && (
              <span className="ml-1.5 px-2 py-0.5 text-xs font-semibold bg-[#EDE9FE] text-[#634AE2] rounded-full">
                主辦方後台
              </span>
            )}
          </Link>

          {/* 中間主選單：隨參賽者 / 主辦方身分動態切換 */}
          {role === 'participant' ? (
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
              <Link
                href="/"
                className={
                  pathname === '/' || pathname.startsWith('/events')
                    ? 'text-[#634AE2] font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                探索活動
              </Link>
              <Link
                href="/events/hero-lab-2026/register/complete"
                className={
                  pathname.includes('/complete')
                    ? 'text-[#634AE2] font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                我的報名
              </Link>
              <Link
                href="/square"
                className={
                  pathname === '/square'
                    ? 'text-[#634AE2] font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                隊友廣場
              </Link>
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
              <Link
                href="/organizer"
                className={
                  pathname === '/organizer'
                    ? 'text-[#634AE2] font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                活動與報名數據
              </Link>
              <Link
                href="/organizer/create"
                className={
                  pathname === '/organizer/create'
                    ? 'text-[#634AE2] font-semibold'
                    : 'text-gray-600 hover:text-gray-900'
                }
              >
                建立新比賽
              </Link>
            </nav>
          )}
        </div>

        {/* 右側語系與身分切換選單 */}
        <div className="flex items-center gap-6 relative">
          <span className="text-xs text-gray-500 hidden sm:inline">繁體中文</span>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-3 bg-[#F3F0FF] hover:bg-[#EAE4FF] text-gray-900 px-4 py-2 rounded-xl text-sm font-medium transition"
          >
            <span>{role === 'participant' ? '張員瑛' : '政大 X學院（主辦）'}</span>
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-14 w-60 bg-white border border-gray-100 shadow-lg rounded-2xl p-2 z-50">
              <div className="px-3 py-2 text-xs text-gray-400">切換平台身分</div>
              <button
                type="button"
                onClick={() => handleSwitchRole('participant')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-left transition ${
                  role === 'participant'
                    ? 'bg-[#F3F0FF] text-[#634AE2] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                <div>
                  <div>參賽者模式</div>
                  <div className="text-[11px] text-gray-400 font-normal">探索活動、測驗與隊友媒合</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSwitchRole('organizer')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-left mt-1 transition ${
                  role === 'organizer'
                    ? 'bg-[#F3F0FF] text-[#634AE2] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <div>
                  <div>主辦方模式</div>
                  <div className="text-[11px] text-gray-400 font-normal">發布比賽、查看報名人數與名單</div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}