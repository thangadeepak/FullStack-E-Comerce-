import React from 'react';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Shop.module.css';
import { Link } from 'react-router-dom';

const shopProducts = [
  { id: 1, name: 'Wool Overcoat', price: '$450', image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Silk Polo', price: '$120', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Pleated Trousers', price: '$220', image: 'https://images.unsplash.com/photo-1594938328870-9623159c8c99?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Chelsea Boot', price: '$350', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop' },
  { id: 5, name: 'Linen Shirt', price: '$95', image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?q=80&w=800&auto=format&fit=crop' },
  { id: 6, name: 'Knit Sweater', price: '$180', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop' }
];

const Shop = () => {
  return (
    <>
      <Navbar />
      <main className={styles.shopContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}>All Products</h1>
          <div className={styles.filters}>
            <span className={styles.filterText}>Filter / Sort</span>
          </div>
        </div>
        <div className={styles.grid}>
          {shopProducts.map((prod) => (
            <Link to={`/product/${prod.id}`} key={prod.id} className={styles.productCard}>
              <div className={styles.imageContainer}>
                <img src={prod.image} alt={prod.name} className={styles.image} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{prod.name}</h3>
                <p className={styles.price}>{prod.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Shop;
