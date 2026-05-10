import React, { useState } from 'react';

const Sidebar = ({ onNavigate, onLogout, user }) => {
  const [isBlackWhite, setIsBlackWhite] = useState(false);

  const toggleBlackWhite = () => {
    setIsBlackWhite(!isBlackWhite);
    if (!isBlackWhite) {
      document.body.classList.add('admin-mode');
    } else {
      document.body.classList.remove('admin-mode');
    }
  };

  const menuItems = [
    { id: 'admin-dashboard', label: '📊 Dashboard', icon: '📊' },
    { id: 'admin-orders', label: '📋 Commandes', icon: '📋' },
    { id: 'admin-reviews', label: '⭐ Avis', icon: '⭐' },
    { id: 'admin-complaints', label: '📝 Réclamations', icon: '📝' },
    { id: 'admin-products', label: '🛒 Produits', icon: '🛒' },
    { id: 'admin-users', label: '👥 Utilisateurs', icon: '👥' },
    { id: 'admin-history', label: '📜 Historique', icon: '📜' },
  ];

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🐾</span>
        <h2 style={styles.logoText}>PetfoodTN<br/><span style={styles.adminText}>Admin</span></h2>
      </div>
      
      <nav style={styles.nav}>
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={styles.navItem}
          >
            <span style={styles.navIcon}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div style={styles.footer}>
        <button onClick={toggleBlackWhite} style={styles.themeButton}>
          {isBlackWhite ? '🎨 Mode couleur' : '⚫ Mode noir & blanc'}
        </button>
        <div style={styles.userInfo}>
          <span>👤 {user?.name}</span>
        </div>
        <button onClick={onLogout} style={styles.logoutButton}>
          Déconnexion
        </button>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    width: '260px',
    backgroundColor: '#1f2937',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  logo: {
    padding: '24px',
    borderBottom: '1px solid #374151',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoIcon: {
    fontSize: '32px',
  },
  logoText: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  adminText: {
    fontSize: '12px',
    color: '#9ca3af',
  },
  nav: {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#d1d5db',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    textAlign: 'left',
    fontSize: '14px',
  },
  navIcon: {
    fontSize: '18px',
  },
  footer: {
    padding: '16px',
    borderTop: '1px solid #374151',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  themeButton: {
    padding: '10px',
    backgroundColor: '#374151',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  userInfo: {
    padding: '8px',
    fontSize: '14px',
    color: '#9ca3af',
    textAlign: 'center',
  },
  logoutButton: {
    padding: '10px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Sidebar;