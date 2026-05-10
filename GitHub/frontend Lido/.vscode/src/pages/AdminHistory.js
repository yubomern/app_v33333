import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminHistory = ({ onNavigate, onLogout, user }) => {
    const [orders, setOrders] = useState([
        { id: '#2345', client: 'Jean Dupont', email: 'client@petfood.tn', total: 55, status: 'livrée', paymentStatus: 'payé', date: '15/04/2024', products: ['Croquettes PEAK CHIEN'] },
        { id: '#2346', client: 'Marie Claire', email: 'marie@email.com', total: 70, status: 'livrée', paymentStatus: 'payé', date: '14/04/2024', products: ['Pâtée pour CHAT'] },
        { id: '#2347', client: 'Ahmed Ben Ali', email: 'ahmed@email.com', total: 36, status: 'livrée', paymentStatus: 'payé', date: '13/04/2024', products: ['Jus à la viande'] },
        { id: '#2348', client: 'Sara Benali', email: 'sara@email.com', total: 45, status: 'livrée', paymentStatus: 'payé', date: '12/04/2024', products: ['Croquettes pour Chiot'] },
        { id: '#2349', client: 'Karim Ben Salah', email: 'karim@email.com', total: 55, status: 'livrée', paymentStatus: 'payé', date: '11/04/2024', products: ['Croquettes PEAK CHIEN'] },
    ]);

    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = orders.length;

    const filteredOrders = orders.filter(o => {
        const matchesSearch = o.id.includes(search) || o.client.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'all' || o.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div style={styles.adminContainer}>
            <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />

            <div style={styles.mainContent}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Historique des Commandes</h1>
                </div>

                <div style={styles.statsCards}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>{totalOrders}</div>
                        <div style={styles.statLabel}>Commandes totales</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>{totalRevenue} DT</div>
                        <div style={styles.statLabel}>Chiffre d'affaires</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>{orders.length}</div>
                        <div style={styles.statLabel}>Commandes livrées</div>
                    </div>
                </div>

                <div style={styles.filters}>
                    <input
                        type="text"
                        placeholder="Rechercher par ID ou client..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.searchInput}
                    />
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} style={styles.filterSelect}>
                        <option value="all">Tous les statuts</option>
                        <option value="livrée">Livrées</option>
                        <option value="payée">Payées</option>
                        <option value="expédiée">Expédiées</option>
                    </select>
                </div>

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>ID</th><th>Client</th><th>Email</th><th>Produits</th><th>Total</th><th>Date</th><th>Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map(order => (
                                <tr key={order.id}>
                                    <td style={styles.td}>{order.id}</td>
                                    <td style={styles.td}>{order.client}</td>
                                    <td style={styles.td}>{order.email}</td>
                                    <td style={styles.td}>{order.products.join(', ')}</td>
                                    <td style={styles.td}>{order.total} DT</td>
                                    <td style={styles.td}>{order.date}</td>
                                    <td style={styles.td}>
                                        <span style={styles.statusBadge(order.status)}>
                                            {order.status}
                                        </span>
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
    statsCards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginBottom: '24px',
    },
    statCard: {
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '12px',
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    statValue: {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#ea580c',
    },
    statLabel: {
        fontSize: '14px',
        color: '#6b7280',
        marginTop: '8px',
    },
    filters: {
        display: 'flex',
        gap: '16px',
        marginBottom: '20px',
        flexWrap: 'wrap',
    },
    searchInput: {
        flex: 1,
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '16px',
    },
    filterSelect: {
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '16px',
        backgroundColor: 'white',
    },
    tableContainer: {
        backgroundColor: 'white',
        borderRadius: '12px',
        overflow: 'auto',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: '800px',
    },
    td: {
        padding: '12px',
        borderBottom: '1px solid #e5e7eb',
    },
    statusBadge: (status) => ({
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '12px',
        backgroundColor: status === 'livrée' ? '#d1fae5' :
            status === 'payée' ? '#d1fae5' :
                status === 'expédiée' ? '#bfdbfe' : '#fed7aa',
        color: status === 'livrée' ? '#065f46' :
            status === 'payée' ? '#065f46' :
                status === 'expédiée' ? '#1e40af' : '#92400e',
    }),
};

export default AdminHistory;