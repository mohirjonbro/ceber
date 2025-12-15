import React from "react";
import "./Footer.css";
import { IoLogoTwitter } from "react-icons/io5";
import { TiSocialFacebook } from "react-icons/ti";
import { FaTiktok } from "react-icons/fa";
import { AiOutlineInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">

        <div className="footer__brand">
          <h3>cyber</h3>
          <p>
            We are a residential interior design firm located in Portland.
            Our boutique-studio offers more than
          </p>

          <div className="footer__socials">
            <i className="fa-brands fa-twitter"> <IoLogoTwitter /></i>
            <i className="fa-brands fa-facebook"><TiSocialFacebook /> </i>
            <i className="fa-brands fa-tiktok"><FaTiktok /></i>
            <i className="fa-brands fa-instagram"><AiOutlineInstagram /> </i>
          </div>
        </div>

        <div className="footer__column">
          <h4>Services</h4>
          <ul>
            <li>Bonus program</li>
            <li>Gift cards</li>
            <li>Credit and payment</li>
            <li>Service contracts</li>
            <li>Non-cash account</li>
            <li>Payment</li>
          </ul>
        </div>

        <div className="footer__column">
          <h4>Assistance to the buyer</h4>
          <ul>
            <li>Find an order</li>
            <li>Terms of delivery</li>
            <li>Exchange and return of goods</li>
            <li>Guarantee</li>
            <li>Frequently asked questions</li>
            <li>Terms of use of the site</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;