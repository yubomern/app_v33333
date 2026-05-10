import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminUsers = ({ onNavigate, onLogout, user }) => {
    const [users, setUsers] = useState([
        { id: 1, name: 'Jean Dupont', email: 'client@petfood.tn', phone: '12345678', role: 'client', status: 'actif', orders: 3, totalSpent: 176, registered: '01/01/2024' },
        { id: 2, name: 'Marie Claire', email: 'marie@email.com', phone: '87654321', role: 'client', status: 'actif', orders: 2, totalSpent: 106, registered: '15/02/2024' },
        { id: 3, name: 'Ahmed Ben Ali', email: 'ahmed@email.com', phone: '45678912', role: 'client', status: 'inactif', orders: 1, totalSpent: 36, registered: '10/03/2024' },
        { id: 4, name: 'Administrateur', email: 'admin@petfood.tn', phone: '00000000', role: 'admin', status: 'actif', orders: 0, totalSpent: 0, registered: '01/01/2024' },
    ]);

    const [search, setSearch] = useState('');

    const toggleUserStatus = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'actif' ? 'inactif' : 'actif' } : u));
        alert('Statut utilisateur modifié');
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={styles.adminContainer}>
            <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />

            <div style={styles.mainContent}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Gestion des Utilisateurs</h1>
                </div>

                <div style={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Rechercher un utilisateur..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={styles.searchInput}
                    />
                </div>

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>Nom</th><th>Email</th><th>Téléphone</th><th>Rôle</th><th>Commandes</th><th>Total dépensé</th><th>Statut</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(u => (
                                <tr key={u.id}>
                                    <td style={styles.td}>{u.name}</td>
                                    <td style={styles.td}>{u.email}</td>
                                    <td style={styles.td}>{u.phone}</td>
                                    <td style={styles.td}>
                                        <span style={u.role === 'admin' ? styles.adminBadge : styles.clientBadge}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td style={styles.td}>{u.orders}</td>
                                    <td style={styles.td}>{u.totalSpent} DT</td>
                                    <td style={styles.td}>
                                        <span style={u.status === 'actif' ? styles.activeBadge : styles.inactiveBadge}>
                                            {u.status}
                                        </span>
                                    </td>
                                    <td style={styles.td}>
                                        <button onClick={() => toggleUserStatus(u.id)} style={styles.toggleButton}>
                                            {u.status === 'actif' ? 'Désactiver' : 'Activer'}
                                        </button>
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
    searchBar: {
        marginBottom: '20px',
    },
    searchInput: {
        width: '100%',
        maxWidth: '400px',
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '16px',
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
    adminBadge: {
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '12px',
        backgroundColor: '#fed7aa',
        color: '#92400e',
    },
    clientBadge: {
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '12px',
        backgroundColor: '#d1fae5',
        color: '#065f46',
    },
    activeBadge: {
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '12px',
        backgroundColor: '#d1fae5',
        color: '#065f46',
    },
    inactiveBadge: {
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '12px',
        backgroundColor: '#fee2e2',
        color: '#dc2626',
    },
    toggleButton: {
        padding: '6px 12px',
        backgroundColor: '#ea580c',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
    },
};

export default AdminUsers;