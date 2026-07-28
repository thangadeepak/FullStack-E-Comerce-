import React from 'react';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  return (
    <div>
      <h1 className={styles.title}>Overview</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Revenue</h3>
          <p className={styles.value}>$24,500</p>
        </div>
        <div className={styles.statCard}>
          <h3>Orders</h3>
          <p className={styles.value}>124</p>
        </div>
        <div className={styles.statCard}>
          <h3>Active Users</h3>
          <p className={styles.value}>842</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
