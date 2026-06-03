// ============================================================
// StatRadarChart.tsx — 능력치 레이더 차트 (SVG 기반 or recharts)
// ============================================================
// 의존성: npm install recharts
// ============================================================
import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { StatAbility } from '../types/selfMap.types';

interface Props {
  stats: StatAbility[];
}

export const StatRadarChart: React.FC<Props> = ({ stats }) => {
  const data = stats.map((s) => ({
    subject: `${s.emoji} ${s.label}`,
    value: s.score,
    fullMark: 100,
  }));

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
          />
          <Radar
            name="능력치"
            dataKey="value"
            stroke="#a855f7"
            fill="#a855f7"
            fillOpacity={0.3}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1e1b4b',
              border: '1px solid rgba(168,85,247,0.3)',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value: number) => [`${value}점`, '능력치']}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* 능력치 리스트 */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center gap-3">
            <span className="text-lg">{stat.emoji}</span>
            <div className="flex-1">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-slate-400">{stat.label}</span>
                <span className="font-bold text-white">{stat.score}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-700"
                  style={{ width: `${stat.score}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
