import React, { useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/header/Header"
import Home from "./page/home/Home";
import About from "./page/about/About";
import Contact from "./page/contact/Contact";
import Blog from "./page/blog/Blog";
import Footer from "./components/footer/Footer";
import Product from "./page/product/Product_js";
import Shopping_card from "./page/hopping_card/Shopping_card";
import Step1 from "./page/step1/Step1";
import Step2 from "./page/step2/Step2";
import Step3 from "./page/step3/Step3";
import Login from "./components/login/Login";
import Like from './page/like/Like';

const App = () => {
  const [signet, setSignet] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const addToCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);

    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: 1 }]);
    }

    navigate("/cart");
  };

  const goToCart = () => {
    navigate("/cart");
  };

  return (
    <>
      {signet && (
        <Header
          goToCart={goToCart}
          cartCount={cartItems.reduce((total, item) => total + item.qty, 0)}
        />
      )}

      <Routes>
      
        {!signet ? (
          <Route path="/" element={<Login setSignet={setSignet} />} />
        ) : (
          <Route path="/" element={<Home />} />
        )}

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/product_page" element={<Product addToCart={addToCart} />} />

        <Route
          path="/cart"
          element={<Shopping_card items={cartItems} setItems={setCartItems} />}
        />

        <Route path="/step1" element={<Step1 />} />
        <Route path="/step2" element={<Step2 />} />
        <Route path="/step3" element={<Step3 />} />
        <Route path="/like" element={<Like />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;