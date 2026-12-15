'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, UserCheck, Briefcase } from 'lucide-react';
import { useApp } from '@/context/AppContext';

function NavbarContent() {
  const pathname = usePathname();
  const { role } = useApp();

  // 在登入畫面不顯示頂部導覽列
  if (pathname === '/login') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* 左側品牌 Logo 區 + 主選單 */}
        <div className="flex items-center gap-9">
          <Link
            href={role === 'organizer' ? '/organizer' : '/'}
            className="inline-flex items-center gap-2 shrink-0"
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

          {/* 中間主選單：隨報名者 / 主辦方身分動態切換 */}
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
                href="/my-registrations"
                className={
                  pathname === '/my-registrations'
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

        {/* 右側語系、目前登入身分與「登出／切換身分」按鈕 */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500 hidden sm:inline">繁體中文</span>

          <div className="flex items-center gap-2 bg-[#F3F0FF] text-gray-900 px-3.5 py-2 rounded-xl text-xs font-semibold">
            {role === 'participant' ? (
              <>
                <UserCheck className="w-3.5 h-3.5 text-[#634AE2]" />
                <span>張員瑛（報名者）</span>
              </>
            ) : (
              <>
                <Briefcase className="w-3.5 h-3.5 text-[#634AE2]" />
                <span>政大 X學院（主辦方）</span>
              </>
            )}
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 border border-gray-200 hover:border-[#634AE2] hover:text-[#634AE2] text-gray-600 px-3.5 py-2 rounded-xl text-xs font-medium transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>登出 / 切換身分</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 w-full bg-white/95 border-b border-gray-100 h-20" />
      }
    >
      <NavbarContent />
    </Suspense>
  );
}