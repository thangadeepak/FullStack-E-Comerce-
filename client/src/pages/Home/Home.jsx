import React from 'react';
import Navbar from '../../components/layout/Navbar/Navbar';
import Footer from '../../components/layout/Footer/Footer';
import Hero from './Hero/Hero';
import FeaturedCategories from './FeaturedCategories/FeaturedCategories';
import NewArrivals from './NewArrivals/NewArrivals';
import TrendingProducts from './TrendingProducts/TrendingProducts';
import Newsletter from './Newsletter/Newsletter';

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedCategories />
        <NewArrivals />
        <TrendingProducts />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
};

export default Home;
