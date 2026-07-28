import React from 'react';
import { Link } from 'react-router-dom';
import styles from './FeaturedCategories.module.css';

const categories = [
  { id: 1, name: 'Outerwear', image: 'https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=800&auto=format&fit=crop', link: '/shop?category=outerwear' },
  { id: 2, name: 'Knitwear', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop', link: '/shop?category=knitwear' },
  { id: 3, name: 'Tailoring', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop', link: '/shop?category=tailoring' }
];

const FeaturedCategories = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Curated Categories</h2>
          <Link to="/shop" className={styles.viewAll}>View All</Link>
        </div>
        <div className={styles.grid}>
          {categories.map((cat) => (
            <Link to={cat.link} key={cat.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={cat.image} alt={cat.name} className={styles.image} />
                <div className={styles.overlay}></div>
              </div>
              <h3 className={styles.cardTitle}>{cat.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
