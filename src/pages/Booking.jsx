import { motion } from 'framer-motion';

const Booking = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-20"
    >
      <section className="container mb-24 text-center">
        <h1 className="text-5xl md:text-8xl mb-8 leading-tight">Mulai Menjahit</h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
          Konsultasikan model, tanya perkiraan biaya, atau janjian untuk ukur baju. Kami siap membantu mewujudkan busana Anda.
        </p>
      </section>

      <section className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-12 border border-border rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
              <div className="flex items-center gap-6 mb-10">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center rotate-3">
                  <span className="material-symbols-outlined text-accent text-4xl">chat</span>
                </div>
                <div>
                  <h3 className="text-3xl font-serif">WhatsApp Kami</h3>
                  <p className="text-sm text-text-muted uppercase tracking-widest font-bold">Respon Cepat & Ramah</p>
                </div>
              </div>
              <p className="text-text-muted mb-10 italic text-lg leading-relaxed">
                "Cara paling mudah untuk berkonsultasi model atau menanyakan kemajuan jahitan Anda."
              </p>
              <a 
                href="https://wa.me/628120000000" 
                target="_blank" 
                rel="noreferrer"
                className="btn-primary w-full justify-center !py-5 !bg-[#25D366] hover:!bg-[#128C7E] border-none text-lg shadow-xl"
              >
                Kirim Pesan WhatsApp
                <span className="material-symbols-outlined text-xl">north_east</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6">
               <div className="bg-white p-8 border border-border rounded-2xl hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-primary mb-4 text-3xl">schedule</span>
                  <h4 className="text-lg font-bold mb-2">Jam Buka</h4>
                  <p className="text-sm text-text-muted leading-relaxed">Senin - Sabtu<br/>08:00 - 18:00 WIB</p>
               </div>
               <div className="bg-white p-8 border border-border rounded-2xl hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-primary mb-4 text-3xl">location_on</span>
                  <h4 className="text-lg font-bold mb-2">Lokasi</h4>
                  <p className="text-sm text-text-muted leading-relaxed">Desa Makmur,<br/>Karanganyar</p>
               </div>
            </div>
          </div>

          {/* Simple Form */}
          <div className="lg:col-span-7 bg-white p-12 border border-border rounded-3xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
            
            <h3 className="text-3xl mb-10 relative z-10">Kirim Pertanyaan</h3>
            <form className="space-y-8 relative z-10">
              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted mb-3 group-focus-within:text-primary transition-colors">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama Anda"
                  className="w-full px-0 py-4 bg-transparent border-b-2 border-border focus:border-primary outline-none transition-all placeholder:text-border font-serif text-xl"
                />
              </div>
              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted mb-3 group-focus-within:text-primary transition-colors">Tipe Jahitan</label>
                <select className="w-full px-0 py-4 bg-transparent border-b-2 border-border focus:border-primary outline-none transition-all font-serif text-xl appearance-none">
                  <option>Baju Baru (Custom)</option>
                  <option>Permak / Kecilkan</option>
                  <option>Seragam (Banyak)</option>
                  <option>Lainnya</option>
                </select>
              </div>
              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.3em] font-bold text-text-muted mb-3 group-focus-within:text-primary transition-colors">Pesan / Detail Model</label>
                <textarea 
                  rows="4" 
                  placeholder="Ceritakan model baju yang Anda inginkan..."
                  className="w-full px-0 py-4 bg-transparent border-b-2 border-border focus:border-primary outline-none transition-all placeholder:text-border font-serif text-xl resize-none"
                ></textarea>
              </div>
              <p className="text-xs text-text-muted italic bg-secondary-cream p-4 rounded-lg">
                <span className="font-bold text-primary">Catatan:</span> Kami akan menghubungi Anda segera. Silakan siapkan kain Anda sendiri.
              </p>
              <button 
                type="button"
                className="btn-primary w-full justify-center !py-6 text-lg shadow-2xl"
                onClick={() => alert('Pesan Anda telah kami terima! Kami akan menghubungi Anda segera melalui data yang Anda berikan.')}
              >
                Kirim Pesan Sekarang
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="container mt-24">
        <div className="h-96 bg-secondary-cream rounded-3xl overflow-hidden grayscale opacity-80 border border-border flex items-center justify-center relative group">
          <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-all duration-700"></div>
          <div className="text-center space-y-4 relative z-10">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl text-primary font-fill">map</span>
            </div>
            <p className="text-sm text-text-muted uppercase tracking-[0.3em] font-bold">Peta Workshop (Placeholder)</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Booking;
