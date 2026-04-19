import React from 'react';

type SidebarProps = {
  activePage: string;
  setActivePage: React.Dispatch<React.SetStateAction<string>>;
};

export default function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const navItems = [
    { name: 'Overview', icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></> },
    { name: 'Live Map', icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></> },
    { name: 'Traffic', icon: <><path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M17 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path><path d="M5 6h14v9H5z"></path><path d="M7 9h10"></path></> },
    { name: 'Air Quality', icon: <><path d="M12 2a10 10 0 0 0-9.95 9M3 9h6m6-7a10 10 0 0 1 9.95 9M21 9h6M12 22a10 10 0 1 1 0-20"></path></> },
    { name: 'Energy', icon: <><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></> },
    { name: 'Water', icon: <><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></> },
    { name: 'Alerts', icon: <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3.05h16.94a2 2 0 0 0 1.71-3.05l-8.47-14.14a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></> },
    { name: 'Settings', icon: <><circle cx="12" cy="12" r="3"></circle><path d="M12 1v6m0 6v6M4.22 4.22l4.24 4.24m6.08 0l4.24-4.24M1 12h6m6 0h6m-1.78 7.78l-4.24-4.24m-6.08 0l-4.24 4.24"></path></> }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2v20M2 12h20"></path>
        </svg>
        UrbanOS
      </div>
      <div className="sidebar-nav">
        {navItems.map((item) => (
          <div
            key={item.name}
            className={`nav-item ${activePage === item.name ? 'active' : ''}`}
            onClick={() => setActivePage(item.name)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {item.name === 'Overview' && <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></>}
              {item.name !== 'Overview' && item.icon}
            </svg>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
      <div className="sidebar-user">
        <div className="user-name">Admin</div>
        <div className="user-role">City Operator</div>
      </div>
    </div>
  );
}
