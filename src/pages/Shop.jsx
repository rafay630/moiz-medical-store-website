import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

import product1 from '../assets/product1.png';
import product2 from '../assets/product2.png';
import product3 from '../assets/product3.png';

function Shop() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const products = [
        {
            id: 1,
            image: product1,
            name: 'Multivitamin Complex',
            category: 'vitamins',
            price: '24.99',
            inStock: true
        },
        {
            id: 2,
            image: product2,
            name: 'Blood Pressure Medication',
            category: 'prescription',
            price: '45.99',
            inStock: true
        },
        {
            id: 3,
            image: product3,
            name: 'Pain Relief Tablets',
            category: 'otc',
            price: '12.99',
            inStock: true
        },
        {
            id: 4,
            image: product1,
            name: 'Omega-3 Fish Oil',
            category: 'vitamins',
            price: '29.99',
            inStock: true
        },
        {
            id: 5,
            image: product2,
            name: 'Cholesterol Medication',
            category: 'prescription',
            price: '52.99',
            inStock: false
        },
        {
            id: 6,
            image: product3,
            name: 'Cold & Flu Relief',
            category: 'otc',
            price: '16.99',
            inStock: true
        },
        {
            id: 7,
            image: product1,
            name: 'Vitamin D3',
            category: 'vitamins',
            price: '18.99',
            inStock: true
        },
        {
            id: 8,
            image: product3,
            name: 'Allergy Relief',
            category: 'otc',
            price: '14.99',
            inStock: true
        },
        {
            id: 9,
            image: product1,
            name: 'Calcium Supplement',
            category: 'vitamins',
            price: '22.99',
            inStock: true
        }
    ];

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const categories = [
        { id: 'all', label: 'All Products' },
        { id: 'otc', label: 'Over-the-Counter' },
        { id: 'prescription', label: 'Prescription' },
        { id: 'vitamins', label: 'Vitamins & Supplements' }
    ];

    return (
        <div className="shop-page">
            <div className="shop-header">
                <div className="container">
                    <h1>Shop Medicines</h1>
                    <p>Browse our wide selection of quality healthcare products</p>
                </div>
            </div>

            <div className="container">
                <div className="shop-controls">
                    {/* Search */}
                    <div className="search-box">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="category-filter">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category.id)}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div className="products-section">
                    {filteredProducts.length > 0 ? (
                        <>
                            <div className="products-count">
                                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                            </div>
                            <div className="grid grid-3">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="no-results">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h3>No products found</h3>
                            <p>Try adjusting your search or filter to find what you're looking for.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Shop;
