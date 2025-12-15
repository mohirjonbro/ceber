import React from "react";
import { MdOutlineCancel } from "react-icons/md";
import { FiMinus } from "react-icons/fi";
import { FaPlus } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Shopping_card = ({ items = [], setItems }) => {
  const safeItems = Array.isArray(items) ? items : [];

  const plus = (id) => {
    setItems(
      safeItems.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const minus = (id) => {
    setItems(
      safeItems.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
      )
    );
  };

  const deleteItem = (id) => {
    setItems(safeItems.filter((item) => item.id !== id));
  };

  const totalPrice = safeItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const totalQty = safeItems.reduce((total, item) => total + item.qty, 0);

  return (
    <div className="cart">
      <div className="left-card">
        <h2>Cart</h2>

        {safeItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <ul className="cart-ul">
            {safeItems.map((item) => (
              <li key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-img" />

                <div className="cart-info">
                  <p>{item.name}</p>
                  <p>{item.memory}</p>
                </div>

                <button
                  type="button"
                  onClick={() => minus(item.id)}
                  className="count-btn"
                >
                  <FiMinus />
                </button>

                <span className="total">{item.qty}</span>

                <button
                  type="button"
                  onClick={() => plus(item.id)}
                  className="count-btn"
                >
                  <FaPlus />
                </button>

                <p className="item-price">{item.price}$</p>

                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  className="delete-btn"
                >
                  <MdOutlineCancel />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="right-card">
        <h2 className="total-title">Order Summary</h2>
        <form className="total-form" onSubmit={(e) => e.preventDefault()}>
          <label className="ipn-label">Discount code / Promo code</label>
          <input type="text" placeholder="Code" className="form-inp" />

          <label className="card-label">Your bonus card number</label>
          <div className="btn-inp">
            <input
              type="text"
              placeholder="Enter Card Number"
              className="number-inp"
            />
            <button type="button" className="apply-btn">
              Apply
            </button>
          </div>

          <div className="total-price">
            <div className="price-row">
              <h3>Subtotal:</h3>
              <p>{totalQty}</p>
            </div>

            <div className="price-row">
              <h3>Total:</h3>
              <p>{totalPrice}$</p>
            </div>
          </div>

          {/* Link as button */}
          <Link to="/step1" className="check">
            Checkout
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Shopping_card; 