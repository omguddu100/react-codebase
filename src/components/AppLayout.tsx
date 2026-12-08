import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const AppLayout: React.FC = () => {
  return (
    <div style={layoutStyles.container}>
      {/* 🏗️ Global Application Header */}
      <header style={layoutStyles.header}>
        <div style={layoutStyles.logoZone}>
          <span style={layoutStyles.logoIcon}>📋</span>
          <h1 style={layoutStyles.logoText}>WorkspacePortal</h1>
        </div>
        
        <nav style={layoutStyles.nav}>

            <Link to="/todos" style={layoutStyles.navLink}>Todos</Link>
            <Link to="/users" style={layoutStyles.navLink}>Users Directory</Link>
            <Link to="/product" style={layoutStyles.navLink}>Products</Link>
          {/* Add more global navigation links here as your app grows */}
        </nav>
      </header>

      {/* 📄 Dynamic Page Content Body */}
      <main style={layoutStyles.mainContent}>
        <Outlet />
      </main>
    </div>
  );
};

// Simple, clean styling object for demonstration
const layoutStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column' as const,
    minHeight: '100vh',
    fontFamily: 'system-ui, sans-serif',
    backgroundColor: '#f9fafb',
    margin: 0,
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e5e7eb',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
  },
  logoZone: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    fontSize: '24px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#111827',
    margin: 0,
  },
  nav: {
    display: 'flex',
    gap: '20px',
  },
  navLink: {
    textDecoration: 'none',
    color: '#4b5563',
    fontWeight: '500',
    fontSize: '14px',
    transition: 'color 0.2s ease',
  },
  mainContent: {
    flex: 1,
    padding: '32px',
    maxWidth: '1200px',
    width: '100%',
    boxSizing: 'border-box' as const,
    margin: '0 auto',
  },
};
