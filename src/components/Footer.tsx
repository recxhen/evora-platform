import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-[#FAFAFA] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div className="flex items-center gap-6">
          <span className="font-bold tracking-wider text-gray-500 text-sm">EVENTING</span>
          <span>有夢最美，希望相隨。</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-gray-600">使用條款</Link>
          <Link href="#" className="hover:text-gray-600">隱私權政策</Link>
          <Link href="#" className="hover:text-gray-600">聯絡我們</Link>
        </div>
      </div>
    </footer>
  );
}