import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h2>ATELIER ADMIN</h2>
        </div>
        <nav className={styles.nav}>
          <Link to="/admin" className={styles.navLink}>Dashboard</Link>
          <Link to="/admin/products" className={styles.navLink}>Products</Link>
          <Link to="/admin/orders" className={styles.navLink}>Orders</Link>
          <Link to="/" className={styles.navLinkBack}>Back to Store</Link>
        </nav>
      </aside>
      
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div className={styles.user}>Admin User</div>
        </header>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
