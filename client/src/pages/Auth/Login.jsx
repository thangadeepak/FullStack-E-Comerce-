import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Auth.module.css';

const Login = () => {
  return (
    <>
      <Navbar />
      <main className={styles.authContainer}>
        <div className={styles.authBox}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Log in to your Atelier account.</p>
          
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="Email Address" className={styles.input} required />
            </div>
            <div className={styles.inputGroup}>
              <input type="password" placeholder="Password" className={styles.input} required />
            </div>
            
            <div className={styles.actions}>
              <Link to="/forgot-password" className={styles.forgotLink}>Forgot Password?</Link>
            </div>
            
            <button type="submit" className={styles.submitBtn}>Sign In</button>
          </form>
          
          <div className={styles.footer}>
            <p>Don't have an account? <Link to="/register" className={styles.switchLink}>Create Account</Link></p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Login;
