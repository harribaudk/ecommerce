import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { CartProvider, useCart } from './context/CartContext'
import { useState } from 'react'
import Home from './pages/Home'
import FormPage from './pages/FormPage'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import CartDropdown from './components/CartDropdown'

function Navigation() {
  const { getCartCount, justAdded } = useCart()
  const cartCount = getCartCount()
  const [showDropdown, setShowDropdown] = useState(false)

  const shouldShowDropdown = showDropdown || justAdded
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2.5 text-sm font-semibold rounded-full transition-all ${
      isActive
        ? 'bg-slate-900 text-white shadow-md shadow-slate-300'
        : 'text-slate-600 hover:bg-white hover:text-slate-900'
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-3 pt-3">
      <div className="max-w-7xl mx-auto rounded-2xl border border-slate-200/70 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="h-16 px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
              EC
            </div>
            <div className="leading-tight">
              <p className="text-slate-900 font-bold">E-Commerce</p>
              <p className="text-[11px] text-slate-500">Simple & Moderne</p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 p-1 rounded-full bg-slate-100/90 border border-slate-200 overflow-x-auto">
            <NavLink to="/" className={navLinkClass}>
              Accueil
            </NavLink>
            <NavLink to="/form" className={navLinkClass}>
              Connexion
            </NavLink>
            <NavLink to="/products" className={navLinkClass}>
              Produits
            </NavLink>

            <div
              className="relative shrink-0 ml-1"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `relative px-4 py-2.5 text-sm font-semibold rounded-full transition-all block ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-200'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`
                }
              >
                Panier
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </NavLink>

              {shouldShowDropdown && <CartDropdown />}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-slate-50">
          <Navigation />

          <div className="pt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/form" element={<FormPage />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </div>
          </div>
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}

export default App
