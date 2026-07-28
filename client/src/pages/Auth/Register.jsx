import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Auth.module.css';

const Register = () => {
  return (
    <>
      <Navbar />
      <main className={styles.authContainer}>
        <div className={styles.authBox}>
          <h1 className={styles.title}>Create Account</h1>
          <p className={styles.subtitle}>Join Atelier for exclusive access.</p>
          
          <form className={styles.form}>
            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="First Name" className={styles.input} required />
              </div>
              <div className={styles.inputGroup}>
                <input type="text" placeholder="Last Name" className={styles.input} required />
              </div>
            </div>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="Email Address" className={styles.input} required />
            </div>
            <div className={styles.inputGroup}>
              <input type="password" placeholder="Password" className={styles.input} required />
            </div>
            
            <button type="submit" className={styles.submitBtn}>Create Account</button>
          </form>
          
          <div className={styles.footer}>
            <p>Already have an account? <Link to="/login" className={styles.switchLink}>Sign In</Link></p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Register;
