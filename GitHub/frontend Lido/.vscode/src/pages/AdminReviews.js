import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminReviews = ({ onNavigate, onLogout, user }) => {
  const [reviews, setReviews] = useState([
    { id: 1, client: 'Jean Dupont', email: 'client@petfood.tn', product: 'Croquettes PEAK CHIEN', rating: 5, comment: 'Excellent produit, mon chien adore !', date: '15/04/2024', status: 'published' },
    { id: 2, client: 'Sara Benali', email: 'sara@email.com', product: 'Pâtée pour CHAT', rating: 4, comment: 'Très bonne qualité, mon chat aime beaucoup', date: '14/04/2024', status: 'published' },
    { id: 3, client: 'Ahmed Ben Ali', email: 'ahmed@email.com', product: 'Jus à la viande', rating: 3, comment: 'Produit correct', date: '13/04/2024', status: 'pending' },
  ]);

  const deleteReview = (id) => {
    if (window.confirm('Supprimer cet avis ?')) {
      setReviews(reviews.filter(r => r.id !== id));
      alert('Avis supprimé');
    }
  };

  const publishReview = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: 'published' } : r));
    alert('Avis publié');
  };

  return (
    <div style={styles.adminContainer}>
      <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />
      
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.title}>Gestion des Avis</h1>
        </div>

        <div style={styles.reviewsList}>
          {reviews.map(review => (
            <div key={review.id} style={styles.reviewCard}>
              <div style={styles.reviewHeader}>
                <div>
                  <strong>{review.client}</strong> - {review.email}
                </div>
                <div style={styles.ratingStars}>
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
              </div>
              <p style={styles.productName}>Produit: {review.product}</p>
              <p style={styles.reviewComment}>{review.comment}</p>
              <div style={styles.reviewFooter}>
                <span style={styles.reviewDate}>{review.date}</span>
                <div>
                  {review.status === 'pending' && (
                    <button onClick={() => publishReview(review.id)} style={styles.publishButton}>
                      Publier
                    </button>
                  )}
                  <button onClick={() => deleteReview(review.id)} style={styles.deleteButton}>
                      Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  adminContainer: {
    display: 'flex',
    minHeight: '100vh',
  },
  mainContent: {
    flex: 1,
    padding: '24px',
    backgroundColor: '#f3f4f6',
  },
  header: {
    marginBottom: '24px',
  },
  title: {
    fontSize: '28px',
  },
  reviewsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  reviewCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  reviewHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  ratingStars: {
    fontSize: '18px',
    color: '#fbbf24',
  },
  productName: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '8px',
  },
  reviewComment: {
    color: '#374151',
    marginBottom: '12px',
  },
  reviewFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #e5e7eb',
  },
  reviewDate: {
    fontSize: '12px',
    color: '#9ca3af',
  },
  publishButton: {
    padding: '6px 12px',
    backgroundColor: '#22c55e',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginRight: '8px',
  },
  deleteButton: {
    padding: '6px 12px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default AdminReviews;