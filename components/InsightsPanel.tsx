import React, { useState, useEffect } from 'react';

const INSIGHTS_DATA = [
  { type: 'traffic', message: 'Traffic spike expected in Sector 4 within 20 min', icon: <><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M17 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M5 6h14v9H5z"></path></> },
  { type: 'air', message: 'Air quality dropping in Central Zone — AQI crossed 80', icon: <><path d="M12 2a10 10 0 0 0-9.95 9M3 9h6m6-7a10 10 0 0 1 9.95 9M21 9h6"></path></> },
  { type: 'water', message: 'Water pressure low in District 7 — maintenance alert', icon: <><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></> },
  { type: 'energy', message: 'Energy demand peaking — load balancing initiated', icon: <><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></> },
  { type: 'incident', message: 'Incident reported near Highway 5 — units dispatched', icon: <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05l-8.47-14.14a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></> }
];

export default function InsightsPanel() {
  const [currentInsight, setCurrentInsight] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInsight((prev) => (prev + 1) % INSIGHTS_DATA.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const activeInsight = INSIGHTS_DATA[currentInsight];

  return (
    <div className="insights-panel card">
      <div className="insights-header">
        <div className="insights-title">AI Insights</div>
        <div className="insights-indicator"></div>
      </div>
      <div className="insights-feed">
        <div className={`insight-card ${activeInsight.type}`} style={{ opacity: 1, transition: 'opacity 0.6s' }} key={activeInsight.type}>
          <div className="insight-icon" style={{ 
            color: activeInsight.type === 'energy' ? '#f4a535' : `var(--accent-${
              activeInsight.type === 'traffic' ? 'amber' : 
              activeInsight.type === 'air' ? 'cyan' : 
              activeInsight.type === 'incident' ? 'red' : 'blue'
            })` 
          }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {activeInsight.icon}
            </svg>
          </div>
          <div className="insight-content">
            <div className="insight-message">{activeInsight.message}</div>
            <div className="insight-time">Just now</div>
          </div>
        </div>
      </div>
    </div>
  );
}
