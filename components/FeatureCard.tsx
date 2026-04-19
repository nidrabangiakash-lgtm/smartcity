import React from 'react';

type FeatureProps = {
  title: string;
  description: string;
  iconColor: string;
  iconPath: React.ReactNode;
};

export default function FeatureCard({ title, description, iconColor, iconPath }: FeatureProps) {
  return (
    <div className="card feature-card">
      <div className="feature-icon" style={{ color: iconColor }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {iconPath}
        </svg>
      </div>
      <div className="feature-title">{title}</div>
      <div className="feature-desc">{description}</div>
    </div>
  );
}
