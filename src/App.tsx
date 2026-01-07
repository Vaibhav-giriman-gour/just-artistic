import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import {store} from './store';
import './styles/main.scss';
import { useProducts } from './hooks/useProducts';
import ProductCard from './components/ProductCard';

const Home = () => {
  const { products, loading } = useProducts();
  return(
<div className="page-container">
    <header>
      <h1 className="logo">Artistic.</h1>
    </header>
    <main>
        {loading ? (
          <p>Splashing colors... (Loading)</p>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard key={product.id} {...product} id={String(product.id)} />
            ))}
          </div>
        )}
      </main>
  </div>
  
      );}
function App() {

  return (
    <>
    <Provider store={store}>
      <Home />
    </Provider>
    </>
  )
}

export default App
