import React from 'react';

const ALERTS_DATA = [
  { severity: 'critical', message: 'System overload detected in Central Processing Unit', district: 'District 3', time: '2 min ago', status: 'Active' },
  { severity: 'warning', message: 'Unusual water pressure fluctuation in North Zone', district: 'District 7', time: '8 min ago', status: 'Pending' },
  { severity: 'info', message: 'Maintenance window scheduled for Downtown Grid', district: 'District 1', time: '15 min ago', status: 'Scheduled' }
];

export default function AlertsPanel() {
  return (
    <div className="card" style={{ marginBottom: '32px' }}>
      <div className="alerts-header">
        <div className="card-title">Active Alerts</div>
        <div className="alerts-count">{ALERTS_DATA.length}</div>
      </div>
      <div className="alerts-table">
        {ALERTS_DATA.map((alert, idx) => (
          <div className="alert-row" key={idx} style={{ animationDelay: `${idx * 0.15}s` }}>
            <div className={`alert-severity ${alert.severity}`}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l-1 2H2v2h20V4h-9l-1-2z"/>
                <path d="M3 6h18v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              </svg>
            </div>
            <div className="alert-message">{alert.message}</div>
            <div className="alert-district">{alert.district}</div>
            <div className="alert-time">{alert.time}</div>
            <div className={`alert-status ${alert.severity}`}>{alert.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
