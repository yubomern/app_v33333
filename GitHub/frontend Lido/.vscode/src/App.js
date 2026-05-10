import React, { useState } from 'react';
import './App.css';

function App() {
    const [products] = useState([
        { id: 1, name: 'Croquettes Premium Chien', price: '45 DT', image: 'https://via.placeholder.com/200', category: 'Chien' },
        { id: 2, name: 'Pâtée Chat', price: '12 DT', image: 'https://via.placeholder.com/200', category: 'Chat' },
        { id: 3, name: 'Litière pour Chat', price: '18 DT', image: 'https://via.placeholder.com/200', category: 'Chat' },
        { id: 4, name: 'Os à ronger', price: '8 DT', image: 'https://via.placeholder.com/200', category: 'Chien' },
        { id: 5, name: 'Poisson séché', price: '15 DT', image: 'https://via.placeholder.com/200', category: 'Poisson' },
        { id: 6, name: 'Vitamines pour Oiseaux', price: '10 DT', image: 'https://via.placeholder.com/200', category: 'Oiseau' },
    ]);

    const [cart, setCart] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('Tous');

    const categories = ['Tous', 'Chien', 'Chat', 'Poisson', 'Oiseau'];

    const addToCart = (product) => {
        setCart([...cart, product]);
        alert(`${product.name} ajouté au panier !`);
    };

    const filteredProducts = selectedCategory === 'Tous'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="App">
            {/* Header */}
            <header className="header">
                <div className="logo">
                    <h1>🐾 PetFoodTN</h1>
                    <p>La meilleure nourriture pour vos animaux en Tunisie</p>
                </div>
                <div className="cart-icon">
                    🛒 <span className="cart-count">{cart.length}</span>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <h2>Nourriture de qualité pour vos animaux</h2>
                <p>Livraison rapide dans toute la Tunisie</p>
                <button className="cta-button">Voir les offres</button>
            </section>

            {/* Categories */}
            <div className="categories">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Products Grid */}
            <div className="products-container">
                <h2>Nos Produits</h2>
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-card">
                            <img src={product.image} alt={product.name} />
                            <h3>{product.name}</h3>
                            <p className="category">{product.category}</p>
                            <p className="price">{product.price}</p>
                            <button onClick={() => addToCart(product)} className="add-to-cart">
                                Ajouter au panier
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>PetFoodTN</h4>
                        <p>Votre boutique en ligne pour les animaux en Tunisie</p>
                    </div>
                    <div className="footer-section">
                        <h4>Contact</h4>
                        <p>📞 +216 XX XXX XXX</p>
                        <p>✉️ contact@petfoodtn.com</p>
                    </div>
                    <div className="footer-section">
                        <h4>Suivez-nous</h4>
                        <p>Facebook | Instagram | TikTok</p>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; 2026 PetFoodTN - Tous droits réservés</p>
                </div>
            </footer>
        </div>
    );
}

export default App;