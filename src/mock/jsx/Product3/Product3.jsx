import React from 'react'
import product3Data from '../../Product3';
import "./Product3.css";

const Product3 = () => {
  return (
    <div className="product3-container">
      <h2 className="product3-title">Discounts up to -50%</h2>

      <div className="product3-grid">
        {product3Data.map((item) => (
          <div className="product3-card" key={item.id}>
            <img src={item.img} alt={item.title} className="product3-img" />

            <p className="product3-item-title">{item.title}</p>
            <p className="product3-price">${item.price}</p>

            <button className="product3-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Product3;
