// components/AnalyticsChart.js
'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function AnalyticsChart({ chartData = [] }) {
  return (
    <div className="w-full h-full min-h-[220px] p-4 glass-panel rounded-2xl flex flex-col justify-between">
      <div>
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Mật độ phân bổ Thuật ngữ Pháp lý theo Trang tài liệu
        </h3>
      </div>

      <div className="w-full h-[140px] mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={8} tickLine={false} />
            <YAxis stroke="rgba(255,255,255,0.2)" fontSize={8} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: '#0D111C',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                fontSize: '10px',
                color: '#fff'
              }}
            />
            <Area type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#chartGlow)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}