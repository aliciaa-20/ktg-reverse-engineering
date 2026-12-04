import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './screens/Home.jsx'
import Shop from './screens/Shop.jsx'
import PcBuilder from './screens/PcBuilder.jsx'
import Offers from './screens/Offers.jsx'
import Product from './screens/Product.jsx'
import Cart from './screens/Cart.jsx'
import Wishlist from './screens/Wishlist.jsx'
import Login from './screens/Login.jsx'
import Register from './screens/Register.jsx'

// Owner: Dev A. Keep src/routes.json in sync (used for screenshots).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        {/* New In is the catalogue filtered to new arrivals */}
        <Route path="/new-in" element={<Navigate to="/shop?newArrival=true" replace />} />
        <Route path="/pc-builder" element={<PcBuilder />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/products/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
