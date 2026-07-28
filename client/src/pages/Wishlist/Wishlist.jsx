import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Wishlist.module.css';

const wishlistItems = [
  { id: 1, name: 'Wool Overcoat', price: '$450', image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=400&auto=format&fit=crop', inStock: true },
  { id: 4, name: 'Chelsea Boot', price: '$350', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=400&auto=format&fit=crop', inStock: false }
];

const Wishlist = () => {
  return (
    <>
      <Navbar />
      <main className={styles.wishlistContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Wishlist</h1>
          <span className={styles.itemCount}>{wishlistItems.length} Items</span>
        </div>
        
        {wishlistItems.length > 0 ? (
          <div className={styles.grid}>
            {wishlistItems.map((item) => (
              <div key={item.id} className={styles.wishlistCard}>
                <Link to={`/product/${item.id}`} className={styles.imageContainer}>
                  <img src={item.image} alt={item.name} className={styles.image} />
                  {!item.inStock && <div className={styles.outOfStockBadge}>Out of Stock</div>}
                </Link>
                <div className={styles.info}>
                  <div className={styles.details}>
                    <Link to={`/product/${item.id}`} className={styles.name}>{item.name}</Link>
                    <p className={styles.price}>{item.price}</p>
                  </div>
                  <div className={styles.actions}>
                    <button className={styles.moveToCartBtn} disabled={!item.inStock}>
                      {item.inStock ? 'Add to Cart' : 'Notify Me'}
                    </button>
                    <button className={styles.removeBtn}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>Your wishlist is empty.</p>
            <Link to="/shop" className={styles.continueBtn}>Discover Pieces</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Wishlist;
