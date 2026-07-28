import React from 'react';
import styles from './Newsletter.module.css';

const Newsletter = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Join The Atelier</h2>
          <p className={styles.subtitle}>Subscribe to receive early access to new collections, exclusive events, and editorial content.</p>
          <form className={styles.form}>
            <input type="email" placeholder="Email Address" className={styles.input} required />
            <button type="submit" className={styles.button}>Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
