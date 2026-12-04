import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './screens/Home.jsx'
import Shop from './screens/Shop.jsx'
import PcBuilder from './screens/PcBuilder.jsx'
import Offers from './screens/Offers.jsx'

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
      </Route>
    </Routes>
  )
}
