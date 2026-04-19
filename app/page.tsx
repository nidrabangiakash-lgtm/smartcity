'use client';

import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import KpiCard from '../components/KpiCard';
import EnergyChart from '../components/EnergyChart';
import MapPanel from '../components/MapPanel';
import InsightsPanel from '../components/InsightsPanel';
import AlertsPanel from '../components/AlertsPanel';
import FeatureCard from '../components/FeatureCard';
import TeamSection from '../components/TeamSection';

export default function SmartCityDashboard() {
  const [activePage, setActivePage] = useState('Overview');

  return (
    <div className="container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <div className="main-content">
        <Header title={activePage} />
        
        <div className="content">
          {/* KPI CARDS */}
          <div className="grid-4">
            <KpiCard 
              title="Traffic Congestion"
              metricType="traffic"
              iconColor="var(--accent-amber)"
              iconPath={<><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M17 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M5 6h14v9H5z"></path></>}
              initialValue={74}
              minVal={65}
              maxVal={85}
              labelSuffix="%"
            />
            <KpiCard 
              title="Air Quality Index"
              metricType="air"
              iconColor="var(--accent-cyan)"
              iconPath={<path d="M12 2a10 10 0 0 0-9.95 9M3 9h6m6-7a10 10 0 0 1 9.95 9M21 9h6"></path>}
              initialValue={52}
              minVal={40}
              maxVal={100}
              labelPrefix="AQI "
            />
            <KpiCard 
              title="Water Usage"
              metricType="water"
              iconColor="var(--accent-blue)"
              iconPath={<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>}
              initialValue={3.2}
              minVal={2.5}
              maxVal={4.5}
              labelSuffix=" ML"
            />
            <KpiCard 
              title="Energy Consumption"
              metricType="energy"
              iconColor="var(--accent-red)"
              iconPath={<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>}
              initialValue={4.8}
              minVal={3.5}
              maxVal={6.2}
              labelSuffix=" GW"
            />
          </div>

          <EnergyChart />

          {/* MAP & INSIGHTS */}
          <div className="row-2-col">
            <MapPanel />
            <InsightsPanel />
          </div>

          <AlertsPanel />

          {/* FEATURES GRID */}
          <div className="grid-4" style={{ marginBottom: '32px' }}>
            <FeatureCard 
              title="AI City Health Score"
              description="Real-time composite health metric tracking all city systems"
              iconColor="var(--accent-cyan)"
              iconPath={<><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><circle cx="9" cy="10" r="1"></circle><circle cx="12" cy="10" r="1"></circle><circle cx="15" cy="10" r="1"></circle></>}
            />
            <FeatureCard 
              title="Predictive Alert Engine"
              description="Machine learning identifies issues before they impact citizens"
              iconColor="var(--accent-blue)"
              iconPath={<><path d="M12 2v20m10-10H2"></path><circle cx="12" cy="12" r="9"></circle></>}
            />
            <FeatureCard 
              title="Citizen Feedback Portal"
              description="Direct public input integrated into operational decision making"
              iconColor="var(--accent-amber)"
              iconPath={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></>}
            />
            <FeatureCard 
              title="Real-time Sensor Network"
              description="10,000+ IoT sensors providing continuous city-wide intelligence"
              iconColor="var(--accent-red)"
              iconPath={<><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle><path d="M12 5v14"></path><path d="M5 12h14"></path></>}
            />
          </div>

          <TeamSection />

          {/* FOOTER */}
          <div className="footer">
            <div className="footer-left">UrbanOS v2.4 — All systems operational · © 2025 City Intelligence Division</div>
            <div className="footer-right">
              <div className="status-dot green" style={{ backgroundColor: 'var(--accent-cyan)' }}></div>
              <div className="status-dot green" style={{ backgroundColor: 'var(--accent-cyan)' }}></div>
              <div className="status-dot amber" style={{ backgroundColor: 'var(--accent-amber)' }}></div>
              <div className="status-text">3/4 systems nominal</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
