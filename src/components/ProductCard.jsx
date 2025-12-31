import PropTypes from 'prop-types';
import './ProductCard.css';

function ProductCard({ image, name, category, price, inStock = true }) {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={image} alt={name} className="product-image" />
                {!inStock && <div className="out-of-stock-badge">Out of Stock</div>}
            </div>

            <div className="product-content">
                <span className="product-category">{category}</span>
                <h3 className="product-name">{name}</h3>

                <div className="product-footer">
                    <div className="product-price">
                        <span className="currency">$</span>
                        <span className="amount">{price}</span>
                    </div>

                    <button
                        className="btn btn-primary btn-sm add-to-cart-btn"
                        disabled={!inStock}
                    >
                        {inStock ? 'Add to Cart' : 'Unavailable'}
                    </button>
                </div>
            </div>
        </div>
    );
}

ProductCard.propTypes = {
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
    inStock: PropTypes.bool
};

export default ProductCard;
