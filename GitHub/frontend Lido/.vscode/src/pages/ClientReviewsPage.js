import React, { useState } from 'react';
import Header from '../components/Header';

const ClientReviewsPage = ({ onNavigate, onLogout, user }) => {
    const [reviews, setReviews] = useState([
        { id: 1, product: 'Croquettes PEAK CHIEN', rating: 5, comment: 'Excellent produit, mon chien adore !', date: '15/04/2024' },
        { id: 2, product: 'Pâtée pour CHAT', rating: 4, comment: 'Très bonne qualité', date: '10/04/2024' },
    ]);

    const [newReview, setNewReview] = useState({ product: '', rating: 5, comment: '' });
    const [showForm, setShowForm] = useState(false);

    const products = [
        'Croquettes PEAK CHIEN',
        'Pâtée pour CHAT',
        'Jus à la viande',
        'Croquettes pour Chiot',
        'Friandises Naturelles',
        'Litière pour Chat'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newReview.product && newReview.comment) {
            setReviews([{
                id: Date.now(),
                ...newReview,
                date: new Date().toLocaleDateString()
            }, ...reviews]);
            setNewReview({ product: '', rating: 5, comment: '' });
            setShowForm(false);
            alert('Avis publié avec succès !');
        }
    };

    return (
        <div>
            <Header
                title="PetfoodTN"
                cartCount={0}
                onNavigate={onNavigate}
                onLogout={onLogout}
                user={user}
                isAdmin={false}
            />

            <div className="container" style={styles.section}>
                <div style={styles.header}>
                    <h1 style={styles.pageTitle}>Mes Avis</h1>
                    <button onClick={() => setShowForm(!showForm)} style={styles.newButton}>
                        ✍️ Donner un avis
                    </button>
                </div>

                {showForm && (
                    <div style={styles.formCard}>
                        <h3>Nouvel avis</h3>
                        <form onSubmit={handleSubmit}>
                            <select
                                value={newReview.product}
                                onChange={(e) => setNewReview({ ...newReview, product: e.target.value })}
                                style={styles.input}
                                required
                            >
                                <option value="">Sélectionnez un produit</option>
                                {products.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>

                            <div style={styles.rating}>
                                <span>Note : </span>
                                {[1, 2, 3, 4, 5].map(r => (
                                    <button
                                        key={r}
                                        type="button"
                                        onClick={() => setNewReview({ ...newReview, rating: r })}
                                        style={{
                                            ...styles.starButton,
                                            color: r <= newReview.rating ? '#fbbf24' : '#d1d5db'
                                        }}
                                    >
                                        ★
                                    </button>
                                ))}
                            </div>

                            <textarea
                                placeholder="Votre commentaire..."
                                value={newReview.comment}
                                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                                style={styles.textarea}
                                rows="4"
                                required
                            />

                            <div style={styles.formActions}>
                                <button type="button" onClick={() => setShowForm(false)} style={styles.cancelButton}>Annuler</button>
                                <button type="submit" style={styles.submitButton}>Publier</button>
                            </div>
                        </form>
                    </div>
                )}

                {reviews.length === 0 ? (
                    <div style={styles.emptyState}>
                        <p>Vous n'avez pas encore donné d'avis</p>
                    </div>
                ) : (
                    <div style={styles.reviewsList}>
                        {reviews.map(review => (
                            <div key={review.id} style={styles.reviewCard}>
                                <div style={styles.reviewHeader}>
                                    <h3>{review.product}</h3>
                                    <div style={styles.ratingStars}>
                                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                    </div>
                                </div>
                                <p style={styles.reviewComment}>{review.comment}</p>
                                <p style={styles.reviewDate}>{review.date}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    section: {
        padding: '40px 20px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px',
    },
    pageTitle: {
        fontSize: '28px',
    },
    newButton: {
        padding: '10px 20px',
        backgroundColor: '#ea580c',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
    },
    formCard: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    input: {
        width: '100%',
        padding: '12px',
        marginBottom: '16px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '16px',
    },
    rating: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
    },
    starButton: {
        background: 'none',
        border: 'none',
        fontSize: '28px',
        cursor: 'pointer',
        padding: '0',
    },
    textarea: {
        width: '100%',
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '14px',
        fontFamily: 'inherit',
        marginBottom: '16px',
    },
    formActions: {
        display: 'flex',
        gap: '12px',
        justifyContent: 'flex-end',
    },
    cancelButton: {
        padding: '10px 20px',
        backgroundColor: '#e5e7eb',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
    },
    submitButton: {
        padding: '10px 20px',
        backgroundColor: '#ea580c',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px',
        backgroundColor: 'white',
        borderRadius: '12px',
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
    reviewComment: {
        color: '#374151',
        marginBottom: '8px',
    },
    reviewDate: {
        fontSize: '12px',
        color: '#9ca3af',
    },
};

export default ClientReviewsPage;