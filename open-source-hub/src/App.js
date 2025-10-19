import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import Categories from './components/Categories';
import RecentlyAdded from './components/RecentlyAdded';
import Contribute from './components/Contribute';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <FeaturedProjects />
      <Categories />
      <RecentlyAdded />
      <Contribute />
      <Footer />
    </div>
  );
}

export default App;
