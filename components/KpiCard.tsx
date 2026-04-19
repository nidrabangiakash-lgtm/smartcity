import React, { useState, useEffect } from 'react';

type KpiCardProps = {
  title: string;
  iconColor: string;
  iconPath: React.ReactNode;
  initialValue: number;
  minVal: number;
  maxVal: number;
  labelPrefix?: string;
  labelSuffix?: string;
  metricType: 'traffic' | 'air' | 'water' | 'energy';
};

export default function KpiCard({
  title,
  iconColor,
  iconPath,
  initialValue,
  minVal,
  maxVal,
  labelPrefix = '',
  labelSuffix = '',
  metricType
}: KpiCardProps) {
  const [value, setValue] = useState(initialValue);
  const [trend, setTrend] = useState({ percentage: 0, isPositive: true });
  const [sparklineData, setSparklineData] = useState<number[]>([]);

  useEffect(() => {
    // Initial sparkline setup
    setSparklineData(Array.from({ length: 12 }, () => Math.random() * 30 + 10));

    const interval = setInterval(() => {
      setValue((current) => {
        const change = (Math.random() - 0.5) * 20;
        const newVal = Math.max(minVal, Math.min(maxVal, current + (change / 100) * current));
        
        setTrend({
          percentage: Math.abs(Math.round(change * 10) / 10),
          isPositive: change > 0
        });

        return newVal;
      });
      
      setSparklineData((prev) => {
        const newData = [...prev.slice(1), Math.random() * 30 + 10];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [minVal, maxVal]);

  const displayValue = metricType === 'air'
    ? `${labelPrefix}${Math.round(value)}${labelSuffix}`
    : metricType === 'traffic'
    ? `${Math.round(value)}${labelSuffix}`
    : `${(Math.round(value * 10) / 10)}${labelSuffix}`;

  // Simple pure SVG Sparkline representation
  const max = Math.max(...sparklineData);
  const min = Math.min(...sparklineData);
  const range = max - min || 1;
  const width = 200;
  const height = 30;
  
  const points = sparklineData.map((val, i) => {
    const x = (i / (sparklineData.length - 1)) * width;
    const y = height - ((val - min) / range) * height * 0.8 - height * 0.1;
    return `${x},${y}`;
  }).join(' ');

  const strokeColor = {
    traffic: 'var(--accent-amber)',
    air: 'var(--accent-cyan)',
    water: 'var(--accent-blue)',
    energy: 'var(--accent-red)'
  }[metricType];

  return (
    <div className="card kpi-card">
      <div className="card-title">{title}</div>
      <div className="kpi-header">
        <div className="kpi-icon" style={{ color: iconColor }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {iconPath}
          </svg>
        </div>
        <div className={`kpi-trend ${trend.isPositive ? 'positive' : 'negative'}`}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            {trend.isPositive ? (
              <path d="M12 22V2M7 7l5-5 5 5"></path>
            ) : (
              <path d="M12 2v20M7 7l5 5 5-5"></path>
            )}
          </svg>
          <span>{trend.percentage}%</span>
        </div>
      </div>
      <div className="kpi-value">{displayValue}</div>
      <div className="kpi-sparkline" style={{ height: '30px', position: 'relative' }}>
        <svg style={{ width: '100%', height: '100%', overflow: 'visible' }} preserveAspectRatio="none" viewBox={`0 0 ${width} ${height}`}>
          <polyline points={points} fill="none" stroke={strokeColor} strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
