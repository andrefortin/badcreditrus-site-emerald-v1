import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, ArrowRight, List, X } from '@phosphor-icons/react'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { document.body.style.overflow = menuOpen ? 'hidden' : '' }, [menuOpen])

  const handleNavClick = (hash) => {
    setMenuOpen(false)
    if (location.pathname !== '/') {
      navigate('/' + hash)
    } else {
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isHome = location.pathname === '/'

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        className={`fixed top-0 inset-x-0 z-50 flex justify-center px-4 transition-all duration-500 ${
          scrolled ? 'pt-2' : 'pt-4'
        }`}
      >
        <div className={`flex items-center justify-between w-full max-w-6xl rounded-full border border-hairline backdrop-blur-2xl bg-glass transition-all duration-500 ${
          scrolled ? 'py-2.5 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'py-3 px-5'
        }`}>
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-prime text-white font-bold text-sm tracking-tighter">BCR</span>
            <span className="hidden sm:inline font-semibold text-sm tracking-tight text-cream">Bad Credit R Us</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {isHome && ['Process', 'Coverage', 'Results', 'FAQ'].map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(`#${item.toLowerCase()}`)}
                className="px-4 py-2 text-sm text-cream-muted hover:text-cream rounded-full hover:bg-surface-raised transition-all duration-300"
              >
                {item}
              </button>
            ))}
            {!isHome && (
              <Link to="/" className="px-4 py-2 text-sm text-cream-muted hover:text-cream rounded-full hover:bg-surface-raised transition-all duration-300">
                Home
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a href="tel:+13432622451" className="hidden sm:flex items-center gap-1.5 text-sm text-cream-muted hover:text-cream transition-colors duration-300">
              <Phone weight="fill" size={14} />
              <span className="hidden lg:inline">+1 (343) 262-2451</span>
            </a>
            {isHome ? (
              <button
                onClick={() => handleNavClick('#contact')}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-prime text-white text-sm font-semibold hover:bg-emerald-glow transition-all duration-300 shadow-[0_0_20px_rgba(5,150,105,0.2)] active:scale-95"
              >
                Private Review
                <ArrowRight weight="bold" size={14} />
              </button>
            ) : (
              <Link
                to="/#contact"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-prime text-white text-sm font-semibold hover:bg-emerald-glow transition-all duration-300 shadow-[0_0_20px_rgba(5,150,105,0.2)] active:scale-95"
              >
                Private Review
                <ArrowRight weight="bold" size={14} />
              </Link>
            )}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden relative flex items-center justify-center w-9 h-9 rounded-full bg-surface-raised border border-hairline"
              aria-label="Toggle menu"
            >
              <motion.div animate={{ rotate: menuOpen ? 45 : 0 }} transition={{ duration: 0.3 }} className="absolute">
                <List weight="bold" size={18} className={menuOpen ? 'opacity-0' : 'opacity-100'} />
              </motion.div>
              <motion.div animate={{ rotate: menuOpen ? 0 : -45 }} transition={{ duration: 0.3 }} className="absolute">
                <X weight="bold" size={18} className={menuOpen ? 'opacity-100' : 'opacity-0'} />
              </motion.div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-canvas/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            {[
              ...(isHome
                ? [
                    { label: 'Process', action: () => handleNavClick('#process') },
                    { label: 'Coverage', action: () => handleNavClick('#coverage') },
                    { label: 'Results', action: () => handleNavClick('#results') },
                    { label: 'FAQ', action: () => handleNavClick('#faq') },
                  ]
                : [{ label: 'Home', action: () => { setMenuOpen(false); navigate('/') } }]
              ),
              { label: 'Privacy Policy', action: () => { setMenuOpen(false); navigate('/privacy') } },
              { label: 'Terms of Service', action: () => { setMenuOpen(false); navigate('/terms') } },
              { label: 'Private Review', action: () => handleNavClick('#contact'), primary: true },
            ].map((item, i) => (
              <motion.button
                key={item.label}
                onClick={item.action}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className={`text-2xl font-semibold tracking-tight bg-transparent border-none cursor-pointer ${
                  item.primary
                    ? 'px-8 py-3 rounded-full bg-emerald-prime text-white shadow-[0_0_30px_rgba(5,150,105,0.2)]'
                    : 'text-cream hover:text-emerald-glow'
                } transition-colors duration-300`}
              >
                {item.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
