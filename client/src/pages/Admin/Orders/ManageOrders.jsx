import React from 'react';
import styles from '../Products/AdminTable.module.css';

const mockOrders = [
  { id: 'ORD-124', customer: 'John Doe', date: 'Oct 24, 2026', total: '$450', status: 'Pending' },
  { id: 'ORD-123', customer: 'Jane Smith', date: 'Oct 23, 2026', total: '$120', status: 'Shipped' }
];

const ManageOrders = () => {
  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Orders</h1>
      </div>
      
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.total}</td>
                <td>
                  <span className={`${styles.badge} ${order.status === 'Shipped' ? styles.inStock : ''}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <button className={styles.actionBtn}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;
