import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'EVORA | 校園競賽與隊友媒合平台',
  description: '一個人出發，找到合拍隊友。',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-gray-900 overflow-x-hidden">
        <AppProvider>
          <Navbar />
          {/* 關鍵：這裡不能有 max-w-7xl 或 px-6，否則內層 Banner 永遠無法滿版 */}
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}