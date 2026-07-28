import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <img 
          src="https://images.unsplash.com/photo-1516826957135-7393e628a8a4?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Men's Fashion" 
          className={styles.image}
        />
        <div className={styles.overlay}></div>
      </div>
      <div className={styles.content}>
        <span className={styles.subtitle}>Fall / Winter Collection</span>
        <h1 className={styles.title}>The New Standard of Elegance</h1>
        <Link to="/shop" className={styles.button}>Discover Now</Link>
      </div>
    </section>
  );
};

export default Hero;
