import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import styles from './ProductDetails.module.css';

const ProductDetails = () => {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState(null);

  // Mock product database
  const productsData = {
    '1': {
      name: 'Wool Overcoat',
      price: '$450',
      description: 'Crafted from a premium wool-cashmere blend, this overcoat offers structural precision and timeless elegance. Features a tailored fit, notch lapels, and horn buttons.',
      images: [
        'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1200&auto=format&fit=crop'
      ],
      sizes: ['46', '48', '50', '52', '54']
    },
    '2': {
      name: 'Silk Polo',
      price: '$120',
      description: 'A luxurious blend of silk and cotton gives this polo a brilliant sheen and exceptional comfort. Tailored fit with mother of pearl buttons.',
      images: [
        'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?q=80&w=1200&auto=format&fit=crop'
      ],
      sizes: ['S', 'M', 'L', 'XL']
    },
    '3': {
      name: 'Pleated Trousers',
      price: '$220',
      description: 'Wide-leg pleated trousers crafted from heavy Italian wool. Features side adjusters, a high rise, and a sharp center crease.',
      images: [
        'https://images.unsplash.com/photo-1594938328870-9623159c8c99?q=80&w=1200&auto=format&fit=crop'
      ],
      sizes: ['30', '32', '34', '36']
    },
    '4': {
      name: 'Chelsea Boot',
      price: '$350',
      description: 'Classic Chelsea boot in full-grain leather. Built on a refined last with a slight heel and Blake stitched sole.',
      images: [
        'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1200&auto=format&fit=crop'
      ],
      sizes: ['40', '41', '42', '43', '44']
    }
  };

  const productData = productsData[id] || {
    name: 'Exclusive Piece',
    price: '$290',
    description: 'Premium quality garment from Atelier.',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L']
  };

  const product = { id: id || '1', ...productData };

  return (
    <>
      <Navbar />
      <main className={styles.productContainer}>
        <div className={styles.gallery}>
          {product.images.map((img, index) => (
            <img key={index} src={img} alt={`${product.name} - View ${index + 1}`} className={styles.image} />
          ))}
        </div>
        
        <div className={styles.infoWrapper}>
          <div className={styles.infoSticky}>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>{product.price}</p>
            
            <div className={styles.description}>
              <p>{product.description}</p>
            </div>
            
            <div className={styles.sizes}>
              <div className={styles.sizeHeader}>
                <span>Size</span>
                <button className={styles.sizeGuideBtn}>Size Guide</button>
              </div>
              <div className={styles.sizeGrid}>
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.selected : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <button className={styles.addToCartBtn}>Add to Cart</button>
            
            <div className={styles.details}>
              <details className={styles.accordion}>
                <summary>Details & Care</summary>
                <div className={styles.accordionContent}>
                  <p>Dry clean only. 90% Wool, 10% Cashmere. Made in Italy.</p>
                </div>
              </details>
              <details className={styles.accordion}>
                <summary>Shipping & Returns</summary>
                <div className={styles.accordionContent}>
                  <p>Free standard shipping on orders over $200. Returns accepted within 14 days of delivery.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProductDetails;
