import { useEffect, useRef, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HeroCanvas from './components/HeroCanvas'
import FlavorCarousel from './components/FlavorCarousel'
import CraftSection from './components/CraftSection'
import ShopGrid from './components/ShopGrid'
import BoxBuilder from './components/BoxBuilder'
import CartDrawer from './components/CartDrawer'

export default function App() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [isNavLight, setIsNavLight] = useState(false)

  const craftRef = useRef(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    const updateNavbarTheme = () => {
      const scrollY = window.scrollY
      let overDarkSection = scrollY < window.innerHeight * 1.85

      if (craftRef.current) {
        const top = craftRef.current.offsetTop - 70
        const bottom = top + craftRef.current.offsetHeight
        if (scrollY >= top && scrollY <= bottom) {
          overDarkSection = true
        }
      }

      setIsNavLight(!overDarkSection)
    }

    updateNavbarTheme()
    window.addEventListener('scroll', updateNavbarTheme, { passive: true })
    return () => window.removeEventListener('scroll', updateNavbarTheme)
  }, [])

  const showToast = (message) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2400)
  }

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.key === product.key)
      if (existing) {
        return prev.map((item) =>
          item.key === product.key ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
    showToast(`Added ${product.title} to your healthy Bag`)
  }

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key))
      return
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
    )
  }

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  const scrollToFlavors = () => {
    document.getElementById('flavors')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Navbar
        isLight={isNavLight}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroCanvas onSkip={scrollToFlavors} />
        <FlavorCarousel onAddToCart={handleAddToCart} />
        <CraftSection sectionRef={craftRef} />
        <ShopGrid onAddToCart={handleAddToCart} />
        <BoxBuilder onAddToCart={handleAddToCart} />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <div className="footer__brand">AP-Bar</div>
            <p className="footer__copy">
              Cold-pressed protein crafted at 4°C in small satin-sealed batches.
            </p>
          </div>
          <p className="footer__meta">
            © 2026 AP-Bar healthy • 22g Protein • 1g Sugar • Cold-Pressed at 4°C
          </p>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setCart([])}
      />

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
