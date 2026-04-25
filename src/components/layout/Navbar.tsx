import { ShieldCheck, Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 text-xl font-black text-slate-900">
            <ShieldCheck className="h-8 w-8 text-amber-500" />
            <span>M-PUR <span className="text-amber-500">ELECTRICIAN</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-600">
            <Link to="/" className="hover:text-amber-600">Home</Link>
            <a href="#" className="hover:text-amber-600">Services</a>
            <a href="#" className="hover:text-amber-600">Checklist Guide</a>
            <a href="#" className="hover:text-amber-600">Reviews</a>
            <Link to="/admin" className="hover:text-amber-600">Customers</Link>
            <Link to="/strategy" className="hover:text-amber-600">Growth Strategy</Link>
            <a href="tel:+8801712345678" className="bg-amber-600 text-white px-6 py-2.5 rounded-full hover:bg-amber-700 transition-all flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-4 space-y-4">
          <Link to="/" className="block text-lg font-bold text-gray-900" onClick={() => setIsOpen(false)}>Home</Link>
          <a href="#" className="block text-lg font-bold text-gray-600" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#" className="block text-lg font-bold text-gray-600" onClick={() => setIsOpen(false)}>Checklist Guide</a>
          <Link to="/admin" className="block text-lg font-bold text-gray-600" onClick={() => setIsOpen(false)}>Customer Dashboard</Link>
          <Link to="/strategy" className="block text-lg font-bold text-gray-600" onClick={() => setIsOpen(false)}>Growth Strategy</Link>
          <a href="tel:+8801712345678" className="flex items-center justify-center gap-2 bg-amber-600 text-white font-black py-4 rounded-xl">
            <Phone className="h-5 w-5" />
            CALL NOW
          </a>
        </div>
      )}
    </nav>
  );
}
