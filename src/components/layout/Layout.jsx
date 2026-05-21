import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

function Layout() {
  const { pathname } = useLocation()
  const isNotFound = pathname !== '/home-1' && pathname !== '/home-2'

  return (
    <div className="min-h-screen bg-[#fcfbff] text-slate-900">
      <Navbar />
      <main>{<Outlet />}</main>
      {!isNotFound && <Footer />}
    </div>
  )
}

export default Layout
