import React, { useContext } from "react";
import products from "../Product";
import "./Product.css";
import { CartContext } from "../../context/CartContext";

export default function Products() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="products-container">
      {products.map((item) => (
        <div className="product-card" key={item.id}>
          <img
            src={item.image}
            alt={item.name}
            className="product-img"
          />
          <h4>{item.name}</h4>
          <p className="price">${item.price}</p>

          <button
            className="buy-btn"
            onClick={() => addToCart(item)}
          >
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
}