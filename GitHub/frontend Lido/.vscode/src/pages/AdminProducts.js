import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';

const AdminProducts = ({ onNavigate, onLogout, user }) => {
    const [products, setProducts] = useState([
        { id: 1, name: 'Croquettes PEAK CHIEN', price: 55, stock: 45, category: 'Chien', icon: '🐕', description: 'Alimentation premium pour chiens adultes' },
        { id: 2, name: 'Pâtée pour CHAT', price: 70, stock: 30, category: 'Chat', icon: '🐱', description: 'Pâtée savoureuse pour chats' },
        { id: 3, name: 'Jus à la viande', price: 36, stock: 60, category: 'Chien', icon: '🥩', description: 'Complément alimentaire liquide' },
        { id: 4, name: 'Croquettes pour Chiot', price: 45, stock: 25, category: 'Chien', icon: '🐕', description: 'Spécial croissance' },
    ]);

    const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', category: 'Chien', icon: '🐕', description: '' });
    const [showForm, setShowForm] = useState(false);

    const addProduct = () => {
        if (newProduct.name && newProduct.price) {
            setProducts([...products, { ...newProduct, id: Date.now(), price: parseFloat(newProduct.price), stock: parseInt(newProduct.stock) }]);
            setNewProduct({ name: '', price: '', stock: '', category: 'Chien', icon: '🐕', description: '' });
            setShowForm(false);
            alert('Produit ajouté avec succès !');
        } else {
            alert('Veuillez remplir tous les champs');
        }
    };

    const deleteProduct = (id) => {
        if (window.confirm('Supprimer ce produit ?')) {
            setProducts(products.filter(p => p.id !== id));
            alert('Produit supprimé');
        }
    };

    return (
        <div style={styles.adminContainer}>
            <Sidebar onNavigate={onNavigate} onLogout={onLogout} user={user} />

            <div style={styles.mainContent}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Gestion des Produits</h1>
                    <button onClick={() => setShowForm(!showForm)} style={styles.addButton}>
                        + Nouveau produit
                    </button>
                </div>

                {showForm && (
                    <div style={styles.formCard}>
                        <h3>Ajouter un produit</h3>
                        <div style={styles.formGrid}>
                            <input
                                type="text"
                                placeholder="Nom du produit"
                                value={newProduct.name}
                                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                style={styles.input}
                            />
                            <input
                                type="number"
                                placeholder="Prix (DT)"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                style={styles.input}
                            />
                            <input
                                type="number"
                                placeholder="Stock"
                                value={newProduct.stock}
                                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                                style={styles.input}
                            />
                            <select
                                value={newProduct.category}
                                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                style={styles.input}
                            >
                                <option>Chien</option><option>Chat</option><option>Oiseau</option><option>Poisson</option>
                            </select>
                            <textarea
                                placeholder="Description"
                                value={newProduct.description}
                                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                style={styles.textarea}
                                rows="3"
                            />
                        </div>
                        <div style={styles.formActions}>
                            <button onClick={() => setShowForm(false)} style={styles.cancelButton}>Annuler</button>
                            <button onClick={addProduct} style={styles.submitButton}>Ajouter</button>
                        </div>
                    </div>
                )}

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>Icône</th><th>Nom</th><th>Prix</th><th>Stock</th><th>Catégorie</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td style={styles.td}><span style={styles.icon}>{product.icon}</span></td>
                                    <td style={styles.td}>{product.name}</td>
                                    <td style={styles.td}>{product.price} DT</td>
                                    <td style={styles.td}>{product.stock}</td>
                                    <td style={styles.td}>{product.category}</td>
                                    <td style={styles.td}>
                                        <button onClick={() => deleteProduct(product.id)} style={styles.deleteButton}>
                                            Supprimer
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
    },
    title: {
        fontSize: '28px',
    },
    addButton: {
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
    formGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
        marginBottom: '16px',
    },
    input: {
        width: '100%',
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '14px',
    },
    textarea: {
        width: '100%',
        padding: '12px',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        fontSize: '14px',
        fontFamily: 'inherit',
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
    td: {
        padding: '12px',
        borderBottom: '1px solid #e5e7eb',
    },
    icon: {
        fontSize: '24px',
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

export default AdminProducts;