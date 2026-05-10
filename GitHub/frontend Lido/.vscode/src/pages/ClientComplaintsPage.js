import React, { useState } from 'react';
import Header from '../components/Header';

const ClientComplaintsPage = ({ onNavigate, onLogout, user }) => {
  const [complaints, setComplaints] = useState([
    { id: 1, subject: 'Livraison retardée', message: 'Ma commande n\'est pas arrivée à temps', status: 'resolved', response: 'Nous nous excusons pour le retard. Votre commande est en cours de livraison.', date: '10/04/2024' },
  ]);
  
  const [newComplaint, setNewComplaint] = useState({ subject: '', message: '' });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComplaint.subject && newComplaint.message) {
      setComplaints([{
        id: Date.now(),
        ...newComplaint,
        status: 'pending',
        date: new Date().toLocaleDateString()
      }, ...complaints]);
      setNewComplaint({ subject: '', message: '' });
      setShowForm(false);
      alert('Réclamation envoyée ! Nous vous répondrons sous 48h.');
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
          <h1 style={styles.pageTitle}>Mes Réclamations</h1>
          <button onClick={() => setShowForm(!showForm)} style={styles.newButton}>
            📝 Nouvelle réclamation
          </button>
        </div>

        {showForm && (
          <div style={styles.formCard}>
            <h3>Nouvelle réclamation</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Sujet"
                value={newComplaint.subject}
                onChange={(e) => setNewComplaint({...newComplaint, subject: e.target.value})}
                style={styles.input}
                required
              />
              <textarea
                placeholder="Décrivez votre problème..."
                value={newComplaint.message}
                onChange={(e) => setNewComplaint({...newComplaint, message: e.target.value})}
                style={styles.textarea}
                rows="5"
                required
              />
              <div style={styles.formActions}>
                <button type="button" onClick={() => setShowForm(false)} style={styles.cancelButton}>Annuler</button>
                <button type="submit" style={styles.submitButton}>Envoyer</button>
              </div>
            </form>
          </div>
        )}

        {complaints.length === 0 ? (
          <div style={styles.emptyState}>
            <p>Aucune réclamation</p>
          </div>
        ) : (
          <div style={styles.complaintsList}>
            {complaints.map(complaint => (
              <div key={complaint.id} style={styles.complaintCard}>
                <div style={styles.complaintHeader}>
                  <h3>{complaint.subject}</h3>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: complaint.status === 'resolved' ? '#d1fae5' : '#fed7aa',
                    color: complaint.status === 'resolved' ? '#065f46' : '#92400e',
                  }}>
                    {complaint.status === 'resolved' ? 'Résolue' : 'En attente'}
                  </span>
                </div>
                <p style={styles.complaintMessage}>{complaint.message}</p>
                {complaint.response && (
                  <div style={styles.responseBox}>
                    <strong>Réponse :</strong>
                    <p>{complaint.response}</p>
                  </div>
                )}
                <p style={styles.complaintDate}>{complaint.date}</p>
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
  complaintsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  complaintCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  complaintHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  complaintMessage: {
    color: '#374151',
    marginBottom: '12px',
  },
  responseBox: {
    backgroundColor: '#f0fdf4',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '12px',
  },
  complaintDate: {
    fontSize: '12px',
    color: '#9ca3af',
  },
};

export default ClientComplaintsPage;