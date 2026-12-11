import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';

function Home({ categories }) {
  return (
    <>
      <Hero />
      <Categories items={categories} />
      <FeaturedProducts />
    </>
  );
}

export default Home;
