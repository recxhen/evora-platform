import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'EVORA | 活動報名與隊友媒合平台',
  description: '找到合拍隊友，開啟下一場挑戰',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen flex flex-col bg-[#FAFAFA] text-gray-900 antialiased">
        <AppProvider>
          <Suspense fallback={<div className="h-20 w-full bg-white border-b border-gray-100" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}