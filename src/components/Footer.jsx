import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border section-padding !pb-8">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-6">
          <Link to="/" className="text-xl font-serif font-bold text-primary">
            Kriya Jahit Desa
          </Link>
          <p className="text-text-muted text-sm max-w-xs">
            Jasa jahit profesional di desa Anda. Hasil jahitan rapi, pengerjaan tepat waktu, dan amanah.
          </p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6">Navigasi</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li><Link to="/" className="hover:text-primary transition-colors">Beranda</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-primary transition-colors">Galeri</Link></li>
            <li><Link to="/booking" className="hover:text-primary transition-colors">Hubungi Kami</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-widest mb-6">Kontak</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
              Jl. Desa Makmur No. 45, Karanganyar
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">call</span>
              +62 812 XXXX XXXX
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[18px]">mail</span>
              halo@kriyajahit.com
            </li>
          </ul>
        </div>
      </div>
      <div className="container mt-16 pt-8 border-t border-border text-center">
        <p className="text-[10px] text-text-muted uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Kriya Jahit Desa. Dibuat dengan dedikasi dan cinta.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
