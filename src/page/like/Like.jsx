import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext'; 
import './Like.css';

const Like = () => {
  const { wishlist, removeFromWishlist, addToCart, isInCart } = useApp();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
  };

  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="wishlist-container">
        <div className="empty-wishlist">
          <div className="empty-icon">♡</div>
          <h2>Your wishlist is empty</h2>
          <p>Start adding items you love to your wishlist</p>
          <Link to="/" className="shop-now-button">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h1>My Wishlist</h1>
        <p className="wishlist-count">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((item) => {
          const imageUrl = Array.isArray(item.image) ? item.image[0] : item.image;
          const displayTitle = item.title || item.model || 'Product';
          const price = item.price ? `$${item.price.toLocaleString()}` : 'Price not available';
          const inCart = isInCart(item.id);

          return (
            <div key={item.id} className="wishlist-card">
              <Link to={`/product/${item.id}`} className="wishlist-image-link">
                <div className="wishlist-image-container">
                  <img src={imageUrl} alt={displayTitle} />
                </div>
              </Link>

              <div className="wishlist-info">
                <Link to={`/product/${item.id}`} className="wishlist-title">
                  <h3>{displayTitle}</h3>
                </Link>
                {item.model && item.title && <p className="wishlist-model">{item.model}</p>}
                <p className="wishlist-price">{price}</p>

                <div className="wishlist-actions">
                  {inCart ? (
                    <Link to="/cart" className="in-cart-button">
                      View in Cart
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="add-to-cart-button"
                    >
                      Add to Cart
                    </button>
                  )}
                  <button
                    onClick={() => handleRemoveFromWishlist(item.id)}
                    className="remove-button"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Like;