import React from 'react';

export default function MapPanel() {
  return (
    <div className="map-panel">
      <svg className="map-svg" viewBox="0 0 300 300" style={{ position: 'relative' }}>
        {/* Grid lines */}
        <line x1="50" y1="20" x2="50" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="100" y1="20" x2="100" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="200" y1="20" x2="200" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="250" y1="20" x2="250" y2="280" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        
        <line x1="20" y1="50" x2="280" y2="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="20" y1="100" x2="280" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="20" y1="200" x2="280" y2="200" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <line x1="20" y1="250" x2="280" y2="250" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>

        {/* Blocks */}
        <rect x="30" y="30" width="40" height="40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="80" y="40" width="50" height="50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="160" y="60" width="45" height="45" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="230" y="80" width="50" height="40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="40" y="130" width="55" height="55" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="130" y="140" width="50" height="50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="210" y="160" width="45" height="45" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="60" y="220" width="60" height="50" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <rect x="160" y="210" width="55" height="55" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
      </svg>
      {/* Status Pins */}
      <div className="status-pin traffic" style={{ top: '35%', left: '25%' }}></div>
      <div className="pin-label traffic" style={{ top: '38%', left: '22%' }}>Traffic</div>
      
      <div className="status-pin air" style={{ top: '40%', left: '55%' }}></div>
      <div className="pin-label air" style={{ top: '43%', left: '53%' }}>Air Quality</div>
      
      <div className="status-pin incident" style={{ top: '50%', left: '75%' }}></div>
      <div className="pin-label incident" style={{ top: '53%', left: '71%' }}>Incident</div>
      
      <div className="status-pin water" style={{ top: '70%', left: '40%' }}></div>
      <div className="pin-label water" style={{ top: '73%', left: '37%' }}>Water</div>
    </div>
  );
}
