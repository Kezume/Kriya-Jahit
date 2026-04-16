import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-secondary">
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="z-10 space-y-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl leading-[1.1] text-primary">
                Wujudkan Busana <br />
                Impian Anda Bersama <br />
                <span className="italic">Kriya Jahit Desa</span>
              </h1>
            </motion.div>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-text-muted max-w-lg leading-relaxed"
            >
              Ubah kain Anda menjadi pakaian yang pas dan nyaman. Dedikasi pada setiap jahitan, khusus untuk kenyamanan Anda sehari-hari.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="/booking" className="btn-primary">
                Pesan Sekarang
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
              <Link to="/services" className="px-8 py-3 border border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-all rounded-[4px] flex items-center">
                Lihat Layanan
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-2xl rotate-3 border-8 border-white">
              <img 
                src="/hero.png" 
                alt="Village Tailor Workshop" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Accent Elements */}
            <div className="absolute -bottom-6 -left-6 bg-accent text-white p-6 shadow-xl -rotate-6 rounded-sm">
              <span className="block text-2xl font-serif">20+ Tahun</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-sans">Pengalaman Menjahit</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Message */}
      <section className="bg-white py-12 border-y border-border">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60">
            <div className="flex items-center gap-3 group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">task_alt</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-dark">Jahitan Rapi</span>
            </div>
            <div className="flex items-center gap-3 group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">schedule</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-dark">Tepat Waktu</span>
            </div>
            <div className="flex items-center gap-3 group">
              <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">inventory_2</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-text-dark">Hanya Jasa Jahit</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="section-padding">
        <div className="container grid grid-cols-1 md:grid-cols-12 gap-20 items-center">
          <div className="md:col-span-6 space-y-8">
            <h2 className="text-4xl md:text-5xl leading-tight">Keahlian Lokal dengan Kualitas Global</h2>
            <p className="text-text-muted text-lg leading-relaxed">
              Kami percaya bahwa pakaian bukan sekadar kain yang disambung, melainkan cerminan identitas penggunanya. Di tangan kami, kain yang Anda bawa akan diperlakukan dengan penuh ketelitian.
            </p>
            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-xl">check</span>
                </div>
                <div>
                  <h4 className="text-xl mb-1">Teknik Jahitan Tradisional</h4>
                  <p className="text-text-muted">Menggunakan teknik yang telah teruji selama puluhan tahun untuk hasil yang awet.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="material-symbols-outlined text-primary text-xl">check</span>
                </div>
                <div>
                  <h4 className="text-xl mb-1">Konsultasi Personal</h4>
                  <p className="text-text-muted">Siap mendiskusikan model yang paling cocok dengan bentuk tubuh Anda.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-6 grid grid-cols-2 gap-6">
             <div className="space-y-6">
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <img src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2070&auto=format&fit=crop" className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700" alt="Tailor working" />
                </div>
                <div className="bg-primary p-10 rounded-2xl text-white shadow-xl">
                  <h3 className="text-3xl mb-3 italic">Amanah</h3>
                  <p className="text-sm opacity-80 leading-relaxed">Kami menjaga kepercayaan Anda dengan hasil terbaik sesuai ekspektasi.</p>
                </div>
             </div>
             <div className="space-y-6 pt-16">
                <div className="bg-accent p-10 rounded-2xl text-white shadow-xl">
                  <h3 className="text-3xl mb-3 italic">Presisi</h3>
                  <p className="text-sm opacity-80 leading-relaxed">Setiap milimeter diperhitungkan untuk kenyamanan gerak Anda.</p>
                </div>
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <img src="https://images.unsplash.com/photo-1558583082-409143c794ca?q=80&w=1935&auto=format&fit=crop" className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-700" alt="Sewing details" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white text-center relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-20 -mb-20 blur-3xl"></div>
        
        <div className="container max-w-2xl space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl leading-tight">Bawa Kain Anda, Kami Jahitkan Busananya</h2>
          <p className="text-lg opacity-80">Konsultasi model atau tanya harga? Hubungi kami sekarang melalui WhatsApp.</p>
          <a href="https://wa.me/628120000000" target="_blank" rel="noreferrer" className="btn-primary !bg-white !text-primary hover:!bg-secondary-cream inline-flex mt-4 scale-110 shadow-2xl">
            Chat WhatsApp Sekarang
            <span className="material-symbols-outlined text-sm">message</span>
          </a>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
