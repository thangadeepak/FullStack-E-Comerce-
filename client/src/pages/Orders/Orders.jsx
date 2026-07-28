import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from '../Profile/Profile.module.css';

const orders = [
  { id: '#ORD-00123', date: 'Oct 24, 2026', total: '$690.00', status: 'Delivered', items: 3 },
  { id: '#ORD-00122', date: 'Sep 15, 2026', total: '$140.00', status: 'Delivered', items: 1 }
];

const Orders = () => {
  return (
    <>
      <Navbar />
      <main className={styles.profileContainer}>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <h2 className={styles.sidebarTitle}>My Account</h2>
            <nav className={styles.nav}>
              <Link to="/profile" className={styles.navLink}>Profile Details</Link>
              <Link to="/orders" className={`${styles.navLink} ${styles.active}`}>Order History</Link>
              <Link to="/addresses" className={styles.navLink}>Saved Addresses</Link>
              <button className={styles.logoutBtn}>Log Out</button>
            </nav>
          </aside>
          
          <div className={styles.content}>
            <h1 className={styles.title}>Order History</h1>
            
            <div className={styles.ordersList}>
              {orders.map((order) => (
                <div key={order.id} className={styles.orderCard}>
                  <div className={styles.orderHeader}>
                    <div className={styles.orderMeta}>
                      <span className={styles.orderId}>{order.id}</span>
                      <span className={styles.orderDate}>{order.date}</span>
                    </div>
                    <span className={styles.orderStatus}>{order.status}</span>
                  </div>
                  <div className={styles.orderDetails}>
                    <p>{order.items} Items • {order.total}</p>
                    <button className={styles.viewBtn}>View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Orders;
