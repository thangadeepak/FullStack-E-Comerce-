import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './Checkout.module.css';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'upi'

  return (
    <>
      <Navbar />
      <main className={styles.checkoutContainer}>
        <div className={styles.checkoutLayout}>
          <div className={styles.formSection}>
            <h1 className={styles.title}>Checkout</h1>
            
            <form className={styles.form}>
              <div className={styles.formGroup}>
                <h2 className={styles.sectionTitle}>Contact Information</h2>
                <input type="email" placeholder="Email Address" className={styles.input} />
              </div>

              <div className={styles.formGroup}>
                <h2 className={styles.sectionTitle}>Shipping Address</h2>
                <div className={styles.inputRow}>
                  <input type="text" placeholder="First Name" className={styles.input} />
                  <input type="text" placeholder="Last Name" className={styles.input} />
                </div>
                <input type="text" placeholder="Address" className={styles.input} />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className={styles.input} />
                <div className={styles.inputRow}>
                  <input type="text" placeholder="City" className={styles.input} />
                  <input type="text" placeholder="State/Province" className={styles.input} />
                  <input type="text" placeholder="ZIP/Postal Code" className={styles.input} />
                </div>
              </div>

              <div className={styles.formGroup}>
                <h2 className={styles.sectionTitle}>Payment Method</h2>
                
                <div className={styles.paymentMethodSelector}>
                  <label className={`${styles.paymentLabel} ${paymentMethod === 'card' ? styles.activeMethod : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="card" 
                      checked={paymentMethod === 'card'} 
                      onChange={() => setPaymentMethod('card')} 
                      className={styles.radioInput}
                    />
                    Credit / Debit Card
                  </label>
                  
                  <label className={`${styles.paymentLabel} ${paymentMethod === 'upi' ? styles.activeMethod : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="upi" 
                      checked={paymentMethod === 'upi'} 
                      onChange={() => setPaymentMethod('upi')} 
                      className={styles.radioInput}
                    />
                    UPI / Google Pay
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div className={styles.paymentBox}>
                    <input type="text" placeholder="Card Number" className={styles.input} />
                    <div className={styles.inputRow}>
                      <input type="text" placeholder="MM/YY" className={styles.input} />
                      <input type="text" placeholder="CVC" className={styles.input} />
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className={styles.paymentBox}>
                    <p className={styles.upiInstruction}>Enter your UPI ID or VPA to initiate the payment request.</p>
                    <input type="text" placeholder="example@okhdfcbank or 9876543210@ybl" className={styles.input} />
                    <div className={styles.upiApps}>
                      <span className={styles.upiIcon}>GPay</span>
                      <span className={styles.upiIcon}>PhonePe</span>
                      <span className={styles.upiIcon}>Paytm</span>
                      <span className={styles.upiIcon}>BHIM</span>
                    </div>
                  </div>
                )}
              </div>

              <button type="button" className={styles.payBtn}>
                {paymentMethod === 'upi' ? 'Proceed with UPI' : 'Pay Now'}
              </button>
            </form>
          </div>
          
          <div className={styles.orderSummary}>
            <div className={styles.summaryItem}>
              <div className={styles.itemImagePlaceholder}></div>
              <div className={styles.itemInfo}>
                <p className={styles.itemName}>Wool Overcoat</p>
                <p className={styles.itemSize}>Size: 50</p>
              </div>
              <p className={styles.itemPrice}>$450</p>
            </div>
            <div className={styles.summaryItem}>
              <div className={styles.itemImagePlaceholder}></div>
              <div className={styles.itemInfo}>
                <p className={styles.itemName}>Silk Polo (x2)</p>
                <p className={styles.itemSize}>Size: M</p>
              </div>
              <p className={styles.itemPrice}>$240</p>
            </div>

            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>$690</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className={`${styles.totalRow} ${styles.finalTotal}`}>
                <span>Total</span>
                <span>$690</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Checkout;
