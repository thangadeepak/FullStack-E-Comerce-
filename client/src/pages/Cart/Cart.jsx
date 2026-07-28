import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Cart.module.css';

const cartItems = [
  { id: 1, name: 'Wool Overcoat', size: '50', price: 450, quantity: 1, image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=200&auto=format&fit=crop' },
  { id: 2, name: 'Silk Polo', size: 'M', price: 120, quantity: 2, image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=200&auto=format&fit=crop' }
];

const Cart = () => {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  return (
    <>
      <Navbar />
      <main className={styles.cartContainer}>
        <h1 className={styles.title}>Shopping Cart</h1>
        
        {cartItems.length > 0 ? (
          <div className={styles.cartLayout}>
            <div className={styles.itemsList}>
              <div className={styles.listHeader}>
                <span>Product</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>
              
              {cartItems.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.productDetails}>
                    <img src={item.image} alt={item.name} className={styles.itemImage} />
                    <div className={styles.itemInfo}>
                      <Link to={`/product/${item.id}`} className={styles.itemName}>{item.name}</Link>
                      <p className={styles.itemSize}>Size: {item.size}</p>
                      <button className={styles.removeBtn}>Remove</button>
                    </div>
                  </div>
                  
                  <div className={styles.quantityControl}>
                    <button className={styles.qtyBtn}>-</button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button className={styles.qtyBtn}>+</button>
                  </div>
                  
                  <div className={styles.itemTotal}>
                    ${item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
            
            <div className={styles.orderSummary}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>${subtotal}</span>
              </div>
              
              <Link to="/checkout" className={styles.checkoutBtn}>Proceed to Checkout</Link>
            </div>
          </div>
        ) : (
          <div className={styles.emptyCart}>
            <p>Your cart is currently empty.</p>
            <Link to="/shop" className={styles.continueShoppingBtn}>Continue Shopping</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Cart;
