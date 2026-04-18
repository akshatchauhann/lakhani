import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CustomWebsitePitch from './pages/CustomWebsitePitch.jsx'
import ShopifyWebsitePitch from './pages/ShopifyWebsitePitch.jsx'
import LakhaniFootwearReport from './pages/LakhaniFootwearReport.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/custom" element={<CustomWebsitePitch />} />
      <Route path="/shopify" element={<ShopifyWebsitePitch />} />
      <Route path="/footwear-report" element={<LakhaniFootwearReport />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
