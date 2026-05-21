import { useEffect } from 'react'
import AOS from 'aos'
import { BrowserRouter, useLocation } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/common/ScrollToTop'

function AOSInitializer() {
  const { pathname } = useLocation()

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  useEffect(() => {
    AOS.refreshHard()
  }, [pathname])

  return null
}

function MotionEnhancer() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) return undefined

    const tiltElements = Array.from(document.querySelectorAll('[data-tilt]'))
    const parallaxElements = Array.from(document.querySelectorAll('[data-pointer-parallax]'))
    const magneticElements = Array.from(document.querySelectorAll('[data-magnetic]'))
    const scrollDepthElements = Array.from(document.querySelectorAll('[data-scroll-depth]'))
    const cleanups = tiltElements.map((element) => {
      let frameId = null

      const handlePointerMove = (event) => {
        if (frameId) cancelAnimationFrame(frameId)

        frameId = requestAnimationFrame(() => {
          const rect = element.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          const rotateX = (-y * 7).toFixed(2)
          const rotateY = (x * 7).toFixed(2)

          element.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
        })
      }

      const handlePointerLeave = () => {
        if (frameId) cancelAnimationFrame(frameId)
        element.style.transform = ''
      }

      element.addEventListener('pointermove', handlePointerMove)
      element.addEventListener('pointerleave', handlePointerLeave)

      return () => {
        if (frameId) cancelAnimationFrame(frameId)
        element.removeEventListener('pointermove', handlePointerMove)
        element.removeEventListener('pointerleave', handlePointerLeave)
      }
    })

    const magneticCleanups = magneticElements.map((element) => {
      let frameId = null

      const handlePointerMove = (event) => {
        if (frameId) cancelAnimationFrame(frameId)

        frameId = requestAnimationFrame(() => {
          const rect = element.getBoundingClientRect()
          const x = (event.clientX - rect.left) / rect.width - 0.5
          const y = (event.clientY - rect.top) / rect.height - 0.5
          const strength = Number(element.dataset.magneticStrength || 5)

          element.style.transform = `translate3d(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px, 0) scale(1.01)`
        })
      }

      const handlePointerLeave = () => {
        if (frameId) cancelAnimationFrame(frameId)
        element.style.transform = ''
      }

      element.addEventListener('pointermove', handlePointerMove)
      element.addEventListener('pointerleave', handlePointerLeave)

      return () => {
        if (frameId) cancelAnimationFrame(frameId)
        element.removeEventListener('pointermove', handlePointerMove)
        element.removeEventListener('pointerleave', handlePointerLeave)
      }
    })

    let parallaxFrameId = null

    const handlePointerParallax = (event) => {
      if (parallaxFrameId) cancelAnimationFrame(parallaxFrameId)

      parallaxFrameId = requestAnimationFrame(() => {
        const pointerX = event.clientX / window.innerWidth - 0.5
        const pointerY = event.clientY / window.innerHeight - 0.5

        parallaxElements.forEach((element) => {
          const strength = Number(element.dataset.parallaxStrength || 8)
          element.style.setProperty('--parallax-x', `${(-pointerX * strength).toFixed(2)}px`)
          element.style.setProperty('--parallax-y', `${(-pointerY * strength).toFixed(2)}px`)
        })
      })
    }

    const resetPointerParallax = () => {
      if (parallaxFrameId) cancelAnimationFrame(parallaxFrameId)

      parallaxElements.forEach((element) => {
        element.style.removeProperty('--parallax-x')
        element.style.removeProperty('--parallax-y')
      })
    }

    window.addEventListener('pointermove', handlePointerParallax)
    window.addEventListener('pointerleave', resetPointerParallax)

    let scrollFrameId = null

    const handleScrollDepth = () => {
      if (scrollFrameId) cancelAnimationFrame(scrollFrameId)

      scrollFrameId = requestAnimationFrame(() => {
        scrollDepthElements.forEach((element) => {
          const rect = element.getBoundingClientRect()
          const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
          const strength = Number(element.dataset.scrollStrength || 10)

          element.style.setProperty('--scroll-depth-y', `${(-progress * strength).toFixed(2)}px`)
        })
      })
    }

    window.addEventListener('scroll', handleScrollDepth, { passive: true })
    window.addEventListener('resize', handleScrollDepth)
    handleScrollDepth()

    return () => {
      cleanups.forEach((cleanup) => cleanup())
      magneticCleanups.forEach((cleanup) => cleanup())
      if (parallaxFrameId) cancelAnimationFrame(parallaxFrameId)
      if (scrollFrameId) cancelAnimationFrame(scrollFrameId)
      window.removeEventListener('pointermove', handlePointerParallax)
      window.removeEventListener('pointerleave', resetPointerParallax)
      window.removeEventListener('scroll', handleScrollDepth)
      window.removeEventListener('resize', handleScrollDepth)
      resetPointerParallax()
    }
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <AOSInitializer />
      <MotionEnhancer />
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
