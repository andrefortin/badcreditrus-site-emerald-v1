import { Link } from 'react-router-dom'
import { Envelope } from '@phosphor-icons/react'

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col gap-2">
            <Link to="/" className="flex items-center gap-2.5 no-underline justify-center sm:justify-start">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-prime text-white font-bold text-sm tracking-tighter">BCR</span>
              <span className="font-semibold text-sm tracking-tight text-cream">Bad Credit R Us</span>
            </Link>
            <div className="flex items-center gap-2 text-sm text-cream-muted justify-center sm:justify-start">
              <Envelope weight="fill" size={14} />
              <span>support@badcreditrus.com</span>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-cream-muted">
            <Link to="/privacy" className="hover:text-cream transition-colors duration-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-cream transition-colors duration-300">Terms of Service</Link>
            <Link to="/#contact" className="hover:text-cream transition-colors duration-300">Contact</Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-hairline text-center">
          <p className="text-xs text-sage leading-relaxed max-w-3xl mx-auto">
            Disclaimer: Neither you nor any credit repair organization has the right to remove accurate, current, and verifiable information from a credit report. Results vary by file, bureau response, and supporting documentation.
          </p>
          <p className="text-xs text-sage/60 mt-3">
            &copy; {new Date().getFullYear()} Bad Credit R Us. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
