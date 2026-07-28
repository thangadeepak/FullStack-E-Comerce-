import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NewArrivals.module.css';

const arrivals = [
  { id: 7, name: 'Double-Breasted Blazer', price: '$290', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop' },
  { id: 8, name: 'Merino Wool Turtleneck', price: '$140', image: 'https://images.unsplash.com/photo-1622519407650-3cb983b55624?q=80&w=800&auto=format&fit=crop' },
  { id: 9, name: 'Leather Oxford Shoes', price: '$260', image: 'https://images.unsplash.com/photo-1614252232525-a111416f69da?q=80&w=800&auto=format&fit=crop' }
];

const NewArrivals = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>New Arrivals</h2>
          <Link to="/shop?sort=new" className={styles.viewAll}>Discover All</Link>
        </div>
        <div className={styles.grid}>
          <div className={styles.largeCard}>
             <img src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=800&auto=format&fit=crop" alt="Campaign" className={styles.campaignImage} />
             <div className={styles.overlay}>
                <h3 className={styles.campaignTitle}>The Winter Edit</h3>
                <Link to="/collections/winter" className={styles.campaignLink}>Explore</Link>
             </div>
          </div>
          <div className={styles.productsGrid}>
            {arrivals.map((prod) => (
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
      </div>
    </section>
  );
};

export default NewArrivals;
