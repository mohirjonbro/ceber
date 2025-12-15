import React from "react";
import "./Product_js.css";
import { FaChevronRight } from "react-icons/fa";
import { products } from "../product/Product";

const Product_js = ({ addToCart }) => {
  const filteredProducts = products.filter((item) =>
    [1, 2, 17, 3, 4, 6, 7, 8].includes(item.id)
  );

  return (
    <div className="container">
      <div className="header">
        <div className="cat cat-2">Home <FaChevronRight /></div>
        <div className="cat cat-2">Catalog <FaChevronRight /></div>
        <div className="cat cat-3">Smartphones <FaChevronRight /></div>
      </div>

      <div className="phone-products">
        {filteredProducts.map((item) => (
          <div key={item.id} className="card">
            <img src={item.img} alt="product" className="card-img" />
            <h2 className="card-title">{item.name}</h2>
           
            <p className="card-price">{item.price}$</p>
            

            <button
              className="card-btn"
              onClick={() => addToCart(item)}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product_js;
