import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminComplaints = ({ onNavigate, onLogout, user }) => {
  const [complaints, setComplaints] = useState([
    { id: 1, client: 'Ali Mansour', email: 'ali@email.com', subject: 'Livraison retardée', message: 'Ma commande devait arriver hier mais je n\'ai rien reçu', status: 'pending', date: '16/04/2024' },
    { id: 2, client: 'Nadia Saidi', email: 'nadia@email.com', subject: 'Produit abîmé', message: 'Le colis est arrivé endommagé', status: 'processing', date: '15/04/2024' },
    { id: 3, client: 'Karim Ben Salah', email: 'karim@email.com', subject: 'Erreur de commande', message: 'J\'ai reçu le mauvais produit', status: 'resolved', response: 'Nous allons vous renvoyer le bon produit', date: '14/04/2024' },
  ]);

  const [responseText, setResponseText] = useState({});

  const updateStatus = (id, status) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status } : c));
    alert(`Statut mis à jour`);
  };

  const sendResponse = (id) => {
    if (!responseText[id]) return;
    setComplaints(complaints.map(c => c.id === id ? { ...c, response: responseText[id], status: 'resolved' } : c));
    setResponseText({ ...responseText, [id]: '' });
    alert('Réponse envoyée');
  };

  return (
    <div style={styles.adminContainer}>
      <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />
      
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.title}>Gestion des Réclamations</h1>
        </div>

        <div style={styles.complaintsList}>
          {complaints.map(complaint => (
            <div key={complaint.id} style={styles.complaintCard}>
              <div style={styles.complaintHeader}>
                <div>
                  <h3>{complaint.subject}</h3>
                  <p style={styles.clientInfo}>{complaint.client} - {complaint.email}</p>
                </div>
                <span style={styles.statusBadge(complaint.status)}>
                  {complaint.status === 'pending' ? 'En attente' : 
                   complaint.status === 'processing' ? 'En traitement' : 'Résolue'}
                </span>
              </div>
              
              <p style={styles.complaintMessage}>{complaint.message}</p>
              
              {complaint.response && (
                <div style={styles.responseBox}>
                  <strong>Réponse :</strong>
                  <p>{complaint.response}</p>
                </div>
              )}
              
              <div style={styles.complaintFooter}>
                <span style={styles.complaintDate}>{complaint.date}</span>
                <select 
                  value={complaint.status} 
                  onChange={(e) => updateStatus(complaint.id, e.target.value)}
                  style={styles.statusSelect}
                >
                  <option value="pending">En attente</option>
                  <option value="processing">En traitement</option>
                  <option value="resolved">Résolue</option>
                </select>
              </div>
              
              {complaint.status !== 'resolved' && (
                <div style={styles.responseSection}>
                  <textarea
                    placeholder="Votre réponse..."
                    value={responseText[complaint.id] || ''}
                    onChange={(e) => setResponseText({...responseText, [complaint.id]: e.target.value})}
                    style={styles.responseTextarea}
                    rows="3"
                  />
                  <button onClick={() => sendResponse(complaint.id)} style={styles.sendButton}>
                    Envoyer la réponse
                  </button>
                </div>
              )}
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
  complaintsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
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
    alignItems: 'flex-start',
    marginBottom: '16px',
  },
  clientInfo: {
    fontSize: '14px',
    color: '#6b7280',
    marginTop: '4px',
  },
  statusBadge: (status) => ({
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    backgroundColor: status === 'resolved' ? '#d1fae5' : 
                     status === 'processing' ? '#bfdbfe' : '#fed7aa',
    color: status === 'resolved' ? '#065f46' : 
           status === 'processing' ? '#1e40af' : '#92400e',
  }),
  complaintMessage: {
    color: '#374151',
    marginBottom: '16px',
    padding: '12px',
    backgroundColor: '#f9fafb',
    borderRadius: '8px',
  },
  responseBox: {
    backgroundColor: '#f0fdf4',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '16px',
  },
  complaintFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #e5e7eb',
    marginBottom: '16px',
  },
  complaintDate: {
    fontSize: '12px',
    color: '#9ca3af',
  },
  statusSelect: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    backgroundColor: 'white',
  },
  responseSection: {
    borderTop: '1px solid #e5e7eb',
    paddingTop: '16px',
  },
  responseTextarea: {
    width: '100%',
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    fontFamily: 'inherit',
    marginBottom: '12px',
  },
  sendButton: {
    padding: '10px 20px',
    backgroundColor: '#ea580c',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
};

export default AdminComplaints;