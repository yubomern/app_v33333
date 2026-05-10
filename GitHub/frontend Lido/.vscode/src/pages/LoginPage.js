import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (email === 'admin@petfood.tn' && password === 'admin123') {
      onLogin(email, password, 'admin');
    } else if (email === 'client@petfood.tn' && password === 'client123') {
      onLogin(email, password, 'client');
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  const styles = {
    container: { minHeight: '100vh', background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    card: { backgroundColor: 'white', borderRadius: '16px', padding: '40px', width: '420px', textAlign: 'center', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' },
    input: { width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', backgroundColor: '#ea580c', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{ fontSize: '60px' }}>🐾</div>
        <h1 style={{ fontSize: '32px', color: '#ea580c' }}>PetfoodTN</h1>
        <p style={{ marginBottom: '24px' }}>Connectez-vous à votre compte</p>
        {error && <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px', borderRadius: '8px', marginBottom: '16px' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
          <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
          <button type="submit" style={styles.button}>Se Connecter</button>
        </form>
        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #e5e7eb', fontSize: '12px', color: '#9ca3af' }}>
          <p>Admin: admin@petfood.tn / admin123</p>
          <p>Client: client@petfood.tn / client123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;;