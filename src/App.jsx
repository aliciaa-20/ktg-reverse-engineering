import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './screens/Home.jsx'

// Owner: Dev A. Add one <Route> per screen in docs/spec/00-sitemap.md,
// and the same path in src/routes.json (used for screenshots).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}
