import React from 'react';
import styles from './AdminTable.module.css';

const mockProducts = [
  { id: '1', name: 'Wool Overcoat', brand: 'Atelier', category: 'Outerwear', price: '$450', stock: 15 },
  { id: '2', name: 'Silk Polo', brand: 'Atelier', category: 'Knitwear', price: '$120', stock: 0 }
];

const ManageProducts = () => {
  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Manage Products</h1>
        <button className={styles.addBtn}>+ Add Product</button>
      </div>
      
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((prod) => (
              <tr key={prod.id}>
                <td>#{prod.id}</td>
                <td>{prod.name}</td>
                <td>{prod.category}</td>
                <td>{prod.price}</td>
                <td>
                  <span className={`${styles.badge} ${prod.stock > 0 ? styles.inStock : styles.outOfStock}`}>
                    {prod.stock > 0 ? `${prod.stock} in stock` : 'Out of stock'}
                  </span>
                </td>
                <td>
                  <button className={styles.actionBtn}>Edit</button>
                  <button className={`${styles.actionBtn} ${styles.danger}`}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;
