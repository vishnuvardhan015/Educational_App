import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { HiBars3BottomRight, HiChevronDown, HiXMark } from 'react-icons/hi2'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from '../common/Button'
import Container from '../common/Container'
import { cn, navigationItems } from '../../utils/helpers'
import useScroll from '../../hooks/useScroll'

import homePage2Logo from '../../assets/Home_Page_2_Logo.png'
import logoIcon from '../../assets/logo_icon.png'

function Logo() {
  const { pathname } = useLocation()
  const isHomePage2 = pathname === '/home-2'

  return (
    <Link to={isHomePage2 ? '/home-2' : '/home-1'} className="flex items-center" data-nav-motion data-pointer-parallax data-parallax-strength="3">
      <img src={isHomePage2 ? homePage2Logo : logoIcon} alt="Sparkly Logo" className="h-10 w-10 object-contain" />
      <span className={cn('text-[1.75rem] font-extrabold tracking-[-0.04em] text-slate-950', isHomePage2 ? 'ml-[3px]' : 'ml-[2px]')}>Sparkly</span>
    </Link>
  )
}

function NavDropdown({ label, items }) {
  const [isOpen, setIsOpen] = useState(false)
  const timeoutRef = useRef(null)

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 150)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      setIsOpen(false)
    }
  }

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((current) => !current)}
        onFocus={handleMouseEnter}
        className={cn(
          'flex items-center gap-1 text-[15px] font-semibold transition-colors hover:text-[#6a39ff] text-slate-700',
          isOpen && 'text-[#6a39ff]'
        )}
        data-nav-motion
      >
        {label}
        <HiChevronDown className={cn('text-base transition-transform duration-200', isOpen && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full pt-4"
          >
            <div className="w-[200px] rounded-2xl border border-[#efe9ff] bg-white p-2 shadow-[0_20px_50px_rgba(26,19,60,0.12)]">
              {items.map((item) => (
                item.to.startsWith('#') ? (
                  <a
                    key={item.label}
                    href={item.to}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-[#fcfaff] hover:text-[#6335ff]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                        isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-600 hover:bg-[#fcfaff] hover:text-[#6335ff]'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function DesktopNav() {
  const homeItems = [
    { label: 'Homepage 1', to: '/home-1' },
    { label: 'Homepage 2', to: '/home-2' },
  ]

  const courseItems = [
    { label: 'UI/UX Designing', to: '#courses' },
    { label: 'Web Development', to: '#courses' },
    { label: 'Data Visualization', to: '#courses' },
    { label: 'Digital Marketing', to: '#courses' },
    { label: 'AI/ML', to: '#courses' },
  ]

  return (
    <nav className="hidden items-center gap-8 lg:flex">
      <NavDropdown label="Home" items={homeItems} />
      
      {navigationItems.filter(item => item.label !== 'Home').map((item) => (
        item.label === 'Courses' ? (
          <NavDropdown key={item.label} label="Courses" items={courseItems} />
        ) : (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              'flex items-center gap-1 text-[15px] font-semibold transition-colors hover:text-[#6a39ff]',
              item.color || 'text-slate-700'
            )}
            data-nav-motion
          >
            {item.label}
          </a>
        )
      ))}
    </nav>
  )
}

function MobileNav({ open, setOpen }) {
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="max-h-[calc(100vh-92px)] overflow-y-auto border-t border-[#efe9ff] bg-white lg:hidden"
        >
          <Container className="pb-8 pt-5">
            <div className="rounded-[28px] border border-[#eee8ff] bg-[#fcfbff] p-4 shadow-[0_16px_40px_rgba(25,18,59,0.08)]">
              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.24em] text-[#8f7dd9]">
                Home Pages
              </p>
              <div className="space-y-2">
                <NavLink
                  to="/home-1"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
                      isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-700 hover:bg-white',
                    )
                  }
                  data-nav-motion
                >
                  Homepage 1
                </NavLink>
                <NavLink
                  to="/home-2"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
                      isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-700 hover:bg-white',
                    )
                  }
                  data-nav-motion
                >
                  Homepage 2
                </NavLink>
              </div>

              <div className="mt-5 border-t border-[#efe9ff] pt-5">
                <div className="grid gap-2">
                  {navigationItems.filter(item => item.label !== 'Home').map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-[#6335ff]"
                      data-nav-motion
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navbar() {
  const scrolled = useScroll(18)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-transparent bg-white/92 backdrop-blur-xl transition-all duration-300',
        scrolled && 'border-[#eee8ff] shadow-[0_14px_40px_rgba(26,19,60,0.08)]',
      )}
    >
      <Container className="flex h-[92px] items-center justify-between gap-6">
        <Logo />
        <DesktopNav />
        <div className="hidden lg:block">
          <Button href="#contact">Register now</Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ece5ff] text-2xl text-slate-800 transition hover:border-[#cdbbff] hover:text-[#6335ff] lg:hidden"
          aria-label="Toggle navigation"
          data-icon-motion
        >
          {open ? <HiXMark /> : <HiBars3BottomRight />}
        </button>
      </Container>
      <MobileNav open={open} setOpen={setOpen} />
    </header>
  )
}

export default Navbar
