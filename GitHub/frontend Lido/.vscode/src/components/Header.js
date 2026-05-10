import React from 'react';

const Header = ({ title, cartCount, onCartClick, onNavigate, onLogout, user, isAdmin }) => {
  return (
    <header style={styles.header}>
      <div style={styles.logo} onClick={() => onNavigate(isAdmin ? 'admin-dashboard' : 'client-products')}>
        <span style={styles.logoIcon}>🐾</span>
        <span style={styles.logoText}>{title}</span>
      </div>
      
      <nav style={styles.nav}>
        {!isAdmin ? (
          <>
            <button onClick={() => onNavigate('client-products')} style={styles.navButton}>Produits</button>
            <button onClick={() => onNavigate('client-orders')} style={styles.navButton}>Mes commandes</button>
            <button onClick={() => onNavigate('client-reviews')} style={styles.navButton}>Mes avis</button>
            <button onClick={() => onNavigate('client-complaints')} style={styles.navButton}>Réclamations</button>
          </>
        ) : (
          <>
            <button onClick={() => onNavigate('admin-dashboard')} style={styles.navButton}>Dashboard</button>
            <button onClick={() => onNavigate('admin-orders')} style={styles.navButton}>Commandes</button>
            <button onClick={() => onNavigate('admin-reviews')} style={styles.navButton}>Avis</button>
            <button onClick={() => onNavigate('admin-complaints')} style={styles.navButton}>Réclamations</button>
            <button onClick={() => onNavigate('admin-products')} style={styles.navButton}>Produits</button>
            <button onClick={() => onNavigate('admin-users')} style={styles.navButton}>Utilisateurs</button>
            <button onClick={() => onNavigate('admin-history')} style={styles.navButton}>Historique</button>
          </>
        )}
      </nav>
      
      <div style={styles.rightSection}>
        {!isAdmin && (
          <button onClick={onCartClick} style={styles.cartButton}>
            🛒 {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </button>
        )}
        <div style={styles.userInfo}>
          <span>👤 {user?.name}</span>
        </div>
        <button onClick={onLogout} style={styles.logoutButton}>
          Déconnexion
        </button>
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: 'white',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    flexWrap: 'wrap',
    gap: '16px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  logoIcon: {
    fontSize: '28px',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#ea580c',
  },
  nav: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  navButton: {
    background: 'none',
    border: 'none',
    padding: '8px 12px',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#374151',
    borderRadius: '6px',
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  cartButton: {
    position: 'relative',
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    padding: '8px',
  },
  cartBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    backgroundColor: '#ef4444',
    color: 'white',
    fontSize: '10px',
    borderRadius: '50%',
    width: '16px',
    height: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: {
    fontSize: '14px',
    color: '#374151',
  },
  logoutButton: {
    padding: '8px 16px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
};

export default Header;