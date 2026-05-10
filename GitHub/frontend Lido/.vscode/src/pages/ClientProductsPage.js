import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ClientProductsPage = ({ onLogout, user }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const products = [
    { id: 1, name: 'Croquettes PEAK CHIEN', price: 55, icon: '🐕', description: 'Alimentation premium pour chiens adultes' },
    { id: 2, name: 'Pâtée pour CHAT', price: 70, icon: '🐱', description: 'Pâtée savoureuse pour chats' },
    { id: 3, name: 'Jus à la viande', price: 36, icon: '🥩', description: 'Complément alimentaire liquide' },
    { id: 4, name: 'Croquettes pour Chiot', price: 45, icon: '🐕', description: 'Spécial croissance' },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(product.name + ' ajouté au panier !');
  };

  const totalCart = cart.reduce((sum, item) => sum + item.price, 0);

  const styles = {
    header: { backgroundColor: 'white', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', flexWrap: 'wrap', gap: '16px' },
    logo: { color: '#ea580c', fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' },
    nav: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
    navButton: { padding: '8px 16px', backgroundColor: 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
    activeNavButton: { backgroundColor: '#ea580c', color: 'white' },
    hero: { background: 'linear-gradient(135deg, #ea580c, #f97316)', color: 'white', textAlign: 'center', padding: '60px 20px' },
    heroTitle: { fontSize: '40px', marginBottom: '16px' },
    section: { padding: '40px 20px' },
    sectionTitle: { textAlign: 'center', fontSize: '28px', marginBottom: '32px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', maxWidth: '1200px', margin: '0 auto' },
    card: { backgroundColor: 'white', borderRadius: '12px', padding: '20px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    icon: { fontSize: '60px' },
    productName: { fontSize: '18px', fontWeight: 'bold', margin: '10px 0' },
    productDesc: { fontSize: '14px', color: '#6b7280' },
    price: { fontSize: '28px', fontWeight: 'bold', color: '#ea580c', margin: '16px 0' },
    addButton: { width: '100%', padding: '10px', backgroundColor: '#ea580c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    modal: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modalContent: { backgroundColor: 'white', borderRadius: '12px', padding: '24px', width: '400px', maxWidth: '90%' },
    cartItem: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e5e7eb' },
    cartTotal: { display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', marginTop: '16px', paddingTop: '16px', borderTop: '2px solid #e5e7eb' },
    checkoutButton: { width: '100%', padding: '12px', backgroundColor: '#22c55e', color: 'white', border: 'none', borderRadius: '8px', marginTop: '16px', cursor: 'pointer' },
    logoutButton: { padding: '8px 16px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    cartButton: { padding: '8px 16px', backgroundColor: '#fff7ed', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  };

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.logo} onClick={() => navigate('/client/products')}>🐾 PetfoodTN</div>
        <div style={styles.nav}>
          <button onClick={() => navigate('/client/products')} style={{...styles.navButton, ...styles.activeNavButton}}>Produits</button>
          <button onClick={() => navigate('/client/orders')} style={styles.navButton}>Mes commandes</button>
          <button onClick={() => navigate('/client/reviews')} style={styles.navButton}>Mes avis</button>
          <button onClick={() => navigate('/client/complaints')} style={styles.navButton}>Réclamations</button>
        </div>
        <div>
          <button onClick={() => setShowCart(true)} style={styles.cartButton}>🛒 ({cart.length})</button>
          <button onClick={onLogout} style={styles.logoutButton}>Déconnexion</button>
        </div>
      </div>

      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Bienvenue sur PetfoodTN!</h1>
        <p style={{ fontSize: '20px' }}>La meilleure nourriture pour vos animaux de compagnie</p>
      </div>

      {/* Products */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Nos Produits</h2>
        <div style={styles.grid}>
          {products.map(product => (
            <div key={product.id} style={styles.card}>
              <div style={styles.icon}>{product.icon}</div>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.productDesc}>{product.description}</p>
              <div style={styles.price}>{product.price} DT</div>
              <button onClick={() => addToCart(product)} style={styles.addButton}>Ajouter au panier</button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Modal */}
      {showCart && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3>Mon Panier</h3>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
            </div>
            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px' }}>Panier vide</p>
            ) : (
              <>
                {cart.map((item, i) => (
                  <div key={i} style={styles.cartItem}>
                    <span>{item.name}</span>
                    <span>{item.price} DT</span>
                  </div>
                ))}
                <div style={styles.cartTotal}>
                  <span>Total</span>
                  <span>{totalCart} DT</span>
                </div>
                <button onClick={() => { alert('✓ Commande passée avec succès !\nTotal: ' + totalCart + ' DT'); setCart([]); setShowCart(false); }} style={styles.checkoutButton}>
                  Passer commande
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientProductsPage;