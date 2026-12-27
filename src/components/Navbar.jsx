export default function Navbar({ isLight, cartCount, onOpenCart }) {
  return (
    <header className={`navbar ${isLight ? 'navbar--light' : 'navbar--dark'}`}>
      <a href="#top" className="navbar__brand">
        <span className="navbar__wordmark">AP-Bar</span>
        <span className="navbar__tag">healthy</span>
      </a>

      <nav className="navbar__links" aria-label="Main navigation">
        <a href="#flavors">Flavors</a>
        <a href="#craft">The Craft</a>
        <a href="#collection">Collection</a>
        <a href="#builder">3-Pack Box</a>
      </nav>

      <button type="button" className="navbar__bag" onClick={onOpenCart}>
        <span>Bag</span>
        <span className="navbar__count">{cartCount}</span>
      </button>
    </header>
  )
}
