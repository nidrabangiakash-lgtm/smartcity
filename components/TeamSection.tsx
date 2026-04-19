import React from 'react';

const TEAM = [
  { initials: 'KT', color: 'blue', name: 'Kommoju Tejaswani', roll: '24981A05FD' },
  { initials: 'NL', color: 'cyan', name: 'Netti Lakshman Lal', roll: '24981A05FR' },
  { initials: 'NA', color: 'amber', name: 'Nidhrabhangi Aakash', roll: '24981A05FS' },
  { initials: 'SL', color: 'red', name: 'Simhadri Lochana', roll: '24981A05G6' },
  { initials: 'SA', color: 'purple', name: 'Sirra Alekhya', roll: '24981A05G8' },
];

export default function TeamSection() {
  return (
    <div className="team-section">
      <div className="team-heading">Project Team</div>
      <div className="team-subheading">CSE-H · Section B1 · Project ID: 14</div>
      <div className="team-grid">
        {TEAM.map((member, idx) => (
          <div className="team-card" key={idx}>
            <div className={`team-avatar ${member.color}`}>
              {member.initials}
            </div>
            <div className="team-name">{member.name}</div>
            <div className="team-roll">{member.roll}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
