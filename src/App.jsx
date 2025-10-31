import Products from "./components/Products";
import { CartProvider } from "./context/CartContext";
import Cart from "./components/Cart";
import { Link, Routes, Route } from 'react-router-dom'
import CartPage from './pages/CartPage'

function App() {
  return (
    <>
      <CartProvider>
        <div>
          <nav className="navbar bg-light shadow py-3">
            <div className="container d-flex justify-content-between align-items-center">
              <Link to="/" className="navbar-brand text-dark text-decoration-none">
                <strong><i className="bi bi-cart-check-fill"></i> React Shopping Cart</strong>
              </Link>
              <div>
                <Link to="/cart" className="btn btn-outline-dark">
                  <i className="bi bi-cart3"></i> Cart
                </Link>
              </div>
            </div>
          </nav>

          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>
      </CartProvider>
    </>
  )
}

export default App;