import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>ATELIER</h2>
          <p className={styles.desc}>Redefining modern masculinity with timeless elegance and structural precision.</p>
        </div>
        <div className={styles.links}>
          <div className={styles.column}>
            <h3>Shop</h3>
            <Link to="/shop">All Products</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/shop?category=new">New Arrivals</Link>
          </div>
          <div className={styles.column}>
            <h3>Support</h3>
            <Link to="/faq">FAQ</Link>
            <Link to="/shipping">Shipping & Returns</Link>
            <Link to="/contact">Contact Us</Link>
          </div>
          <div className={styles.column}>
            <h3>Legal</h3>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Atelier. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
