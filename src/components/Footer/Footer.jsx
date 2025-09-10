import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Programs</h4>
          <ul>
            <li>Corporate</li>
            <li>One to One</li>
            <li>Consulting</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Service</h4>
          <ul>
            <li>Training</li>
            <li>Coaching</li>
            <li>Consulting</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-section-newsletter">
          <h4>Newsletter</h4>
          <div className="newsletter-input">
            <input id="footerit" type="email" placeholder="Email Address" />
            <button>Subscribe</button>
          </div>
          <div className="footer-social">
            <FaWhatsapp />
            <FaYoutube />
            <FaInstagram />
            <FaFacebookF />
            <FaLinkedinIn />
            <FaTwitter />
          </div>
          <p id="mf">Mobile: +917892474250</p>
          <p id="ef">Email: santhosh@crosscultureconnects.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2023 crosscultureconnects.com</p>
        <div className="footer-links">
          <a href="#">Contact Us</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cancellation & Refund Policy</a>
          <a href="#">Shipping & Delivery Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
