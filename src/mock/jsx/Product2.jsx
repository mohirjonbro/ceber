import React from "react";
import ProductData2 from "../Product2";  // <-- DATA FAYL yo‘lini to‘g‘ri qo‘y
import "./Product2.css";

const Product2 = ({ addToCart }) => {
  return (
    <div className="products2">
      {ProductData2.map((item) => (
        <div key={item.id} className="card2">
          <img src={item.img} alt={item.title} className="card2-img" />
          <h2 className="card2-title">{item.title}</h2>
          <p className="card2-desc">{item.desc}</p>
          <button className="card2-btn" onClick={() => addToCart(item)}>Shop Now</button>
        </div>
      ))}
    </div>
  );
};

export default Product2;