import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminOrders = ({ onNavigate, onLogout, user }) => {
  const [orders, setOrders] = useState([
    { id: '#2345', client: 'Jean Dupont', email: 'client@petfood.tn', total: 55, status: 'payée', paymentStatus: 'payé', date: '15/04/2024', products: ['Croquettes PEAK CHIEN'] },
    { id: '#2346', client: 'Marie Claire', email: 'marie@email.com', total: 70, status: 'en attente', paymentStatus: 'en attente', date: '16/04/2024', products: ['Pâtée pour CHAT'] },
    { id: '#2347', client: 'Ahmed Ben Ali', email: 'ahmed@email.com', total: 36, status: 'expédiée', paymentStatus: 'payé', date: '16/04/2024', products: ['Jus à la viande'] },
    { id: '#2348', client: 'Sara Benali', email: 'sara@email.com', total: 45, status: 'livrée', paymentStatus: 'payé', date: '14/04/2024', products: ['Croquettes pour Chiot'] },
  ]);

  const [filter, setFilter] = useState('all');

  const updateStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => 
      o.id === orderId ? { ...o, status: newStatus } : o
    ));
    alert(`Commande ${orderId} mise à jour : ${newStatus}`);
  };

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const getStatusLabel = (status) => {
    const labels = {
      'en attente': 'En attente',
      'payée': 'Payée',
      'expédiée': 'Expédiée',
      'livrée': 'Livrée'
    };
    return labels[status] || status;
  };

  return (
    <div style={styles.adminContainer}>
      <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />
      
      <div style={styles.mainContent}>
        <div style={styles.header}>
          <h1 style={styles.title}>Gestion des Commandes</h1>
        </div>

        <div style={styles.filters}>
          <button onClick={() => setFilter('all')} style={{...styles.filterButton, ...(filter === 'all' ? styles.filterActive : {})}}>Toutes</button>
          <button onClick={() => setFilter('en attente')} style={{...styles.filterButton, ...(filter === 'en attente' ? styles.filterActive : {})}}>En attente</button>
          <button onClick={() => setFilter('payée')} style={{...styles.filterButton, ...(filter === 'payée' ? styles.filterActive : {})}}>Payées</button>
          <button onClick={() => setFilter('expédiée')} style={{...styles.filterButton, ...(filter === 'expédiée' ? styles.filterActive : {})}}>Expédiées</button>
          <button onClick={() => setFilter('livrée')} style={{...styles.filterButton, ...(filter === 'livrée' ? styles.filterActive : {})}}>Livrées</button>
        </div>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>ID</th><th>Client</th><th>Email</th><th>Total</th><th>Date</th><th>Statut</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.client}</td>
                  <td>{order.email}</td>
                  <td>{order.total} DT</td>
                  <td>{order.date}</td>
                  <td>
                    <span style={styles.statusBadge(order.status)}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td>
                    <select 
                      value={order.status} 
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      style={styles.select}
                    >
                      <option value="en attente">En attente</option>
                      <option value="payée">Payée</option>
                      <option value="expédiée">Expédiée</option>
                      <option value="livrée">Livrée</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
  filters: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  filterButton: {
    padding: '8px 16px',
    backgroundColor: 'white',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  filterActive: {
    backgroundColor: '#ea580c',
    color: 'white',
    borderColor: '#ea580c',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  statusBadge: (status) => ({
    padding: '4px 8px',
    borderRadius: '20px',
    fontSize: '12px',
    backgroundColor: status === 'payée' || status === 'livrée' ? '#d1fae5' : 
                     status === 'expédiée' ? '#bfdbfe' : '#fed7aa',
    color: status === 'payée' || status === 'livrée' ? '#065f46' : 
           status === 'expédiée' ? '#1e40af' : '#92400e',
  }),
  select: {
    padding: '6px 12px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    backgroundColor: 'white',
  },
};

export default AdminOrders;