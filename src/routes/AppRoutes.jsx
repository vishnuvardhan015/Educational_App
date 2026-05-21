import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import HomePage1 from '../pages/HomePage1'
import HomePage2 from '../pages/HomePage2'
import NotFound from '../pages/NotFound'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/home-1" replace />} />
        <Route path="/home-1" element={<HomePage1 />} />
        <Route path="/home-2" element={<HomePage2 />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
