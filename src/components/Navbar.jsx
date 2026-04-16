import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Layanan', path: '/services' },
    { name: 'Galeri', path: '/gallery' },
    { name: 'Hubungi Kami', path: '/booking' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-primary">
          Kriya Jahit<span className="italic text-primary-light">Desa</span>
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest hover:text-primary transition-colors ${
                location.pathname === link.path ? 'text-primary border-b-2 border-primary' : 'text-text-muted'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/booking" className="btn-primary !py-2 !px-6 text-xs">
            Konsultasi
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
