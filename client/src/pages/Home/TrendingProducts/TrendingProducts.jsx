import React from 'react';
import { Link } from 'react-router-dom';
import styles from './TrendingProducts.module.css';

const products = [
  { id: 1, name: 'Cashmere Blend Overcoat', price: '$450', image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop' },
  { id: 2, name: 'Silk Cotton Polo', price: '$120', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop' },
  { id: 3, name: 'Pleated Wool Trousers', price: '$220', image: 'https://images.unsplash.com/photo-1594938328870-9623159c8c99?q=80&w=800&auto=format&fit=crop' },
  { id: 4, name: 'Leather Chelsea Boot', price: '$350', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=800&auto=format&fit=crop' }
];

const TrendingProducts = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Trending Now</h2>
        </div>
        <div className={styles.grid}>
          {products.map((prod) => (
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
      </div>
    </section>
  );
};

export default TrendingProducts;
