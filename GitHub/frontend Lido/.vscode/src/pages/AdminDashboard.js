import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ onLogout, user }) => {
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin/dashboard', label: '📊 Dashboard', icon: '📊' },
    { path: '/admin/orders', label: '📋 Commandes', icon: '📋' },
    { path: '/admin/reviews', label: '⭐ Avis', icon: '⭐' },
    { path: '/admin/complaints', label: '📝 Réclamations', icon: '📝' },
    { path: '/admin/products', label: '🛒 Produits', icon: '🛒' },
    { path: '/admin/users', label: '👥 Utilisateurs', icon: '👥' },
    { path: '/admin/history', label: '📜 Historique', icon: '📜' },
  ];

  const styles = {
    container: { display: 'flex', minHeight: '100vh' },
    sidebar: { width: '260px', backgroundColor: '#1f2937', color: 'white', padding: '20px' },
    sidebarTitle: { fontSize: '20px', marginBottom: '30px', textAlign: 'center' },
    sidebarItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', marginBottom: '8px', borderRadius: '8px', cursor: 'pointer', width: '100%', backgroundColor: 'transparent', border: 'none', color: 'white', textAlign: 'left' },
    sidebarActive: { backgroundColor: '#ea580c' },
    content: { flex: 1, padding: '24px', backgroundColor: '#f3f4f6' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '24px' },
    statCard: { backgroundColor: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    statNumber: { fontSize: '32px', fontWeight: 'bold', color: '#ea580c' },
    statLabel: { fontSize: '14px', color: '#6b7280', marginTop: '8px' },
    welcomeCard: { backgroundColor: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    logoutButton: { marginTop: '50px', backgroundColor: '#ef4444' },
  };

  const currentPath = window.location.pathname;

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>🐾 PetfoodTN Admin</h2>
        {menuItems.map(item => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{ ...styles.sidebarItem, ...(currentPath === item.path ? styles.sidebarActive : {}) }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
        <button onClick={onLogout} style={{ ...styles.sidebarItem, ...styles.logoutButton }}>🚪 Déconnexion</button>
      </div>

      {/* Content */}
      <div style={styles.content}>
        <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Tableau de Bord</h1>
        
        {/* Stats */}
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>15</div>
            <div style={styles.statLabel}>Commandes</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>8</div>
            <div style={styles.statLabel}>Avis en attente</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>3</div>
            <div style={styles.statLabel}>Réclamations</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>120</div>
            <div style={styles.statLabel}>Produits</div>
          </div>
        </div>

        {/* Welcome */}
        <div style={styles.welcomeCard}>
          <h3>Bienvenue, {user?.name}!</h3>
          <p>Utilisez le menu de gauche pour gérer votre plateforme PetfoodTN.</p>
          <ul style={{ marginTop: '16px', marginLeft: '20px' }}>
            <li>📋 Gérez les commandes des clients</li>
            <li>⭐ Modérez les avis clients</li>
            <li>📝 Répondez aux réclamations</li>
            <li>🛒 Ajoutez ou modifiez des produits</li>
            <li>👥 Gérez les utilisateurs</li>
            <li>📜 Consultez l'historique des ventes</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;