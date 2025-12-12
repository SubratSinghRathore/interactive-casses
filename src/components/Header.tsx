import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [location] = useLocation()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  const closeMenu = () => setIsMenuOpen(false)

  const navLinkClass = (path: string) =>
    `transition-colors duration-200 hover:text-cyan-500 ${location === path ? 'text-cyan-500 font-semibold' : 'text-foreground'}`

  return (
    <header className="bg-background/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity" data-testid="link-logo">
          <img 
            src="/INTERACTIVE_CLASSES_NO_BACKGROUND.png" 
            alt="Interactive Classes Logo" 
            className="w-10 h-10 object-contain bg-cyan-500 rounded-md"
          />
          <span className="hidden sm:inline text-foreground">Interactive Classes</span>
          <span className="sm:hidden text-foreground">IC</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className={navLinkClass('/')} data-testid="link-nav-home">Home</Link>
          <Link href="/gallery" className={navLinkClass('/gallery')} data-testid="link-nav-gallery">Gallery</Link>
          <Link href="/about" className={navLinkClass('/about')} data-testid="link-nav-about">About Us</Link>
          <Link href="/contact" className={navLinkClass('/contact')} data-testid="link-nav-contact">Contact Us</Link>
          <a 
            href="tel:8171768236" 
            data-testid="link-call-header"
          >
            <Button size="sm" className="bg-cyan-500 hover:bg-cyan-600">
              <Phone className="w-4 h-4" />
              Call Now
            </Button>
          </a>
        </nav>

        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-t shadow-lg animate-slideDown">
          <nav className="container py-4 flex flex-col gap-3">
            <Link href="/" onClick={closeMenu} className={navLinkClass('/')} data-testid="link-mobile-home">Home</Link>
            <Link href="/gallery" onClick={closeMenu} className={navLinkClass('/gallery')} data-testid="link-mobile-gallery">Gallery</Link>
            <Link href="/about" onClick={closeMenu} className={navLinkClass('/about')} data-testid="link-mobile-about">About</Link>
            <Link href="/contact" onClick={closeMenu} className={navLinkClass('/contact')} data-testid="link-mobile-contact">Contact</Link>
            <a 
              href="tel:8171768236" 
              className="btn w-full justify-center mt-2"
              data-testid="link-call-mobile"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
