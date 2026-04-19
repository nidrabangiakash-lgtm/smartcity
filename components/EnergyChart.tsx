import React, { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

export default function EnergyChart() {
  const [period, setPeriod] = useState<'6h' | '12h' | '24h'>('24h');
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // Initial data matching the HTML structure
    const baseData = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: Math.random() * 3 + 2
    }));
    setData(baseData);

    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev];
        // Shift data for real-time effect
        const latestTime = parseInt(newData[newData.length - 1].time.split(':')[0], 10);
        const nextTime = (latestTime + 1) % 24;
        newData.shift();
        newData.push({
          time: `${nextTime}:00`,
          value: Math.random() * 3 + 2
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getFilteredData = () => {
    if (period === '6h') return data.slice(18); // Last 6 points
    if (period === '12h') return data.slice(12); // Last 12 points
    return data;
  };

  return (
    <div className="card" style={{ marginBottom: '32px' }}>
      <div className="chart-header">
        <div className="chart-title">Energy Consumption — {period.toUpperCase()} Trend</div>
        <div className="chart-toggles">
          <button 
            className={`toggle-btn ${period === '6h' ? 'active' : ''}`} 
            onClick={() => setPeriod('6h')}
          >
            6H
          </button>
          <button 
            className={`toggle-btn ${period === '12h' ? 'active' : ''}`} 
            onClick={() => setPeriod('12h')}
          >
            12H
          </button>
          <button 
            className={`toggle-btn ${period === '24h' ? 'active' : ''}`} 
            onClick={() => setPeriod('24h')}
          >
            24H
          </button>
        </div>
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={getFilteredData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b8ef3" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3b8ef3" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 11 }} domain={[0, 6]} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#131e2e', border: '1px solid rgba(255,255,255,0.06)' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="value" stroke="#3b8ef3" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
