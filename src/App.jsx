import { Routes, Route } from 'react-router-dom';
import './App.css';
import './pages.css';
import './cart.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Home';
import Catalog from './components/Catalog';
import Item from './components/Item';
import Cart from './components/Cart';
import NotFound from './components/NotFound';
import { categories } from './data/products';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home categories={categories} />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/catalog/:id" element={<Item />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;