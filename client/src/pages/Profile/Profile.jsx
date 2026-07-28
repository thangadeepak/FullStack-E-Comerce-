import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Profile.module.css';

const Profile = () => {
  return (
    <>
      <Navbar />
      <main className={styles.profileContainer}>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <h2 className={styles.sidebarTitle}>My Account</h2>
            <nav className={styles.nav}>
              <Link to="/profile" className={`${styles.navLink} ${styles.active}`}>Profile Details</Link>
              <Link to="/orders" className={styles.navLink}>Order History</Link>
              <Link to="/addresses" className={styles.navLink}>Saved Addresses</Link>
              <button className={styles.logoutBtn}>Log Out</button>
            </nav>
          </aside>
          
          <div className={styles.content}>
            <h1 className={styles.title}>Profile Details</h1>
            <div className={styles.card}>
              <form className={styles.form}>
                <div className={styles.inputRow}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>First Name</label>
                    <input type="text" defaultValue="John" className={styles.input} />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Last Name</label>
                    <input type="text" defaultValue="Doe" className={styles.input} />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" className={styles.input} readOnly />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className={styles.input} />
                </div>
                <button type="submit" className={styles.saveBtn}>Save Changes</button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Profile;
