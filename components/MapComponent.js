// components/MapComponent.js
'use client';

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(
  () => import('./ActualMap'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-slate-900/40 border border-white/[0.06] rounded-2xl animate-pulse">
        <p className="text-slate-500 text-xs font-semibold">Đang liên kết định vị không gian...</p>
      </div>
    )
  }
);

export default function MapComponent({ data }) {
  return <DynamicMap data={data} />;
}