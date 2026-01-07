import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import RecruitmentPage from './pages/RecruitmentPage'
import AppLayout from './components/layout/appLayout'
import SalesPage from './pages/SalesPage'
import ProductsPage from './pages/ProductsPage'
import BackToTop from './components/common/BackToTop'

const App = () => {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/recruitment" element={<RecruitmentPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/products" element={<ProductsPage />} />
        </Routes>
      </AppLayout>
      <BackToTop />
    </BrowserRouter>
  )
}

export default App