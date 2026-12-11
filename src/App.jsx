import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './Home';
import { categories } from './data/products';

function App() {
  return (
    <>
      <Header />
      <main>
        <Home categories={categories} />
      </main>
      <Footer />
    </>
  );
}

export default App;
