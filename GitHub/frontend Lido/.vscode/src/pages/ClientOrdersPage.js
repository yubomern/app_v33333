import React, { useState } from 'react';
import Header from '../components/Header';

const ClientOrdersPage = ({ onNavigate, onLogout, user }) => {
    const [orders, setOrders] = useState([
        { id: '#2345', date: '15/04/2024', total: 55, status: 'payée', paymentStatus: 'payé', products: ['Croquettes PEAK CHIEN'] },
        { id: '#2346', date: '10/04/2024', total: 70, status: 'livrée', paymentStatus: 'payé', products: ['Pâtée pour CHAT'] },
        { id: '#2347', date: '05/04/2024', total: 36, status: 'expédiée', paymentStatus: 'payé', products: ['Jus à la viande'] },
    ]);

    const [selectedOrder, setSelectedOrder] = useState(null);

    const handlePay = (orderId) => {
        setOrders(orders.map(o =>
            o.id === orderId ? { ...o, paymentStatus: 'payé', status: 'payée' } : o
        ));
        alert(`Facture ${orderId} payée avec succès !`);
    };

    const viewInvoice = (order) => {
        setSelectedOrder(order);
    };

    const closeInvoice = () => {
        setSelectedOrder(null);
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
                <h1 style={styles.pageTitle}>Mes Commandes</h1>

                {orders.length === 0 ? (
                    <div style={styles.emptyState}>
                        <p>Aucune commande pour le moment</p>
                        <button onClick={() => onNavigate('client-products')} style={styles.shopButton}>
                            🛒 Commencer mes achats
                        </button>
                    </div>
                ) : (
                    <div style={styles.ordersList}>
                        {orders.map(order => (
                            <div key={order.id} style={styles.orderCard}>
                                <div style={styles.orderHeader}>
                                    <div>
                                        <h3>Commande {order.id}</h3>
                                        <p style={styles.orderDate}>{order.date}</p>
                                    </div>
                                    <div style={styles.orderStatus}>
                                        <span style={{
                                            ...styles.statusBadge,
                                            backgroundColor: order.status === 'livrée' ? '#d1fae5' :
                                                order.status === 'payée' ? '#d1fae5' :
                                                    order.status === 'expédiée' ? '#bfdbfe' : '#fed7aa'
                                        }}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>

                                <div style={styles.orderProducts}>
                                    {order.products.map((p, i) => (
                                        <div key={i} style={styles.orderProduct}>
                                            <span>{p}</span>
                                            <span>{order.total} DT</span>
                                        </div>
                                    ))}
                                </div>

                                <div style={styles.orderFooter}>
                                    <div style={styles.orderTotal}>
                                        <span>Total</span>
                                        <strong>{order.total} DT</strong>
                                    </div>
                                    <div style={styles.orderActions}>
                                        <button onClick={() => viewInvoice(order)} style={styles.invoiceButton}>
                                            📄 Voir facture
                                        </button>
                                        {order.paymentStatus !== 'payé' && (
                                            <button onClick={() => handlePay(order.id)} style={styles.payButton}>
                                                💳 Payer la facture
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal Facture */}
            {selectedOrder && (
                <div style={styles.modal}>
                    <div style={styles.modalContent}>
                        <div style={styles.modalHeader}>
                            <h2>Facture {selectedOrder.id}</h2>
                            <button onClick={closeInvoice} style={styles.closeButton}>✕</button>
                        </div>
                        <div style={styles.invoiceBody}>
                            <p><strong>Date:</strong> {selectedOrder.date}</p>
                            <p><strong>Client:</strong> {user?.name || 'Jean Dupont'}</p>
                            <hr />
                            <h3>Détails</h3>
                            {selectedOrder.products.map((p, i) => (
                                <div key={i} style={styles.invoiceItem}>
                                    <span>{p}</span>
                                    <span>{selectedOrder.total} DT</span>
                                </div>
                            ))}
                            <hr />
                            <div style={styles.invoiceTotal}>
                                <strong>Total à payer:</strong>
                                <strong>{selectedOrder.total} DT</strong>
                            </div>
                            {selectedOrder.paymentStatus === 'payé' ? (
                                <p style={styles.paidBadge}>✓ Payé le {selectedOrder.date}</p>
                            ) : (
                                <button onClick={() => handlePay(selectedOrder.id)} style={styles.payButton}>
                                    Payer maintenant
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    section: {
        padding: '40px 20px',
    },
    pageTitle: {
        fontSize: '28px',
        marginBottom: '24px',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px',
        backgroundColor: 'white',
        borderRadius: '12px',
    },
    shopButton: {
        marginTop: '16px',
        padding: '12px 24px',
        backgroundColor: '#ea580c',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
    },
    ordersList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    },
    orderCard: {
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    orderHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #e5e7eb',
    },
    orderDate: {
        fontSize: '14px',
        color: '#6b7280',
    },
    orderStatus: {
        display: 'flex',
        gap: '8px',
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    orderProducts: {
        marginBottom: '16px',
    },
    orderProduct: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 0',
        borderBottom: '1px solid #f3f4f6',
    },
    orderFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '12px',
        borderTop: '1px solid #e5e7eb',
    },
    orderTotal: {
        fontSize: '18px',
        fontWeight: 'bold',
    },
    orderActions: {
        display: 'flex',
        gap: '10px',
    },
    invoiceButton: {
        padding: '8px 16px',
        backgroundColor: '#e5e7eb',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
    },
    payButton: {
        padding: '8px 16px',
        backgroundColor: '#22c55e',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
    },
    modal: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: '16px',
        width: '500px',
        maxWidth: '90%',
        maxHeight: '80vh',
        overflow: 'auto',
    },
    modalHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        borderBottom: '1px solid #e5e7eb',
    },
    closeButton: {
        background: 'none',
        border: 'none',
        fontSize: '20px',
        cursor: 'pointer',
    },
    invoiceBody: {
        padding: '20px',
    },
    invoiceItem: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 0',
    },
    invoiceTotal: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '18px',
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '2px solid #e5e7eb',
    },
    paidBadge: {
        marginTop: '16px',
        padding: '10px',
        backgroundColor: '#d1fae5',
        color: '#065f46',
        borderRadius: '8px',
        textAlign: 'center',
    },
};

export default ClientOrdersPage;