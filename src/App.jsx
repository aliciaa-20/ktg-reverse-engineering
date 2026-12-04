import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './screens/Home.jsx'
import Shop from './screens/Shop.jsx'
import NewIn from './screens/NewIn.jsx'
import PcBuilder from './screens/PcBuilder.jsx'
import Offers from './screens/Offers.jsx'

// Owner: Dev A. Keep src/routes.json in sync (used for screenshots).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:category" element={<Shop />} />
        <Route path="/new-in" element={<NewIn />} />
        <Route path="/pc-builder" element={<PcBuilder />} />
        <Route path="/offers" element={<Offers />} />
      </Route>
    </Routes>
  )
}
