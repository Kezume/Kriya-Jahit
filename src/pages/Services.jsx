import { motion } from 'framer-motion';

const Services = () => {
  const categories = [
    {
      id: '01',
      title: 'Jahit Busana Baru',
      desc: 'Pembuatan pakaian custom dari kain yang Anda bawa. Mulai dari kemeja, celana, hingga gaun pesta.',
      services: ['Kemeja & Blus', 'Celana Panjang/Pendek', 'Rok & Gamis', 'Jas & Blazer (Unstructured)'],
      price: 'Mulai 100rb',
      icon: 'design_services'
    },
    {
      id: '02',
      title: 'Permak & Perbaikan',
      desc: 'Mengecilkan, memendekkan, atau memperbaiki bagian pakaian yang rusak agar pas kembali di tubuh Anda.',
      services: ['Potong Panjang Celana', 'Kecilkan Pinggang', 'Ganti Resleting', 'Perbaikan Lubang/Sobek'],
      price: 'Mulai 25rb',
      icon: 'architecture'
    },
    {
      id: '03',
      title: 'Seragam & Pesanan Massal',
      desc: 'Menerima jahitan seragam untuk sekolah, instansi, atau komunitas dengan harga yang lebih ekonomis.',
      services: ['Seragam Sekolah', 'Batik Komunitas', 'Kaos Olahraga', 'Seragam Kantor'],
      price: 'Hubungi Kami',
      icon: 'groups'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-20"
    >
      <section className="container mb-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl mb-8">Layanan Jahit Kami</h1>
          <p className="text-xl text-text-muted leading-relaxed">
            Fokus kami adalah memberikan hasil jahitan yang presisi dan nyaman dipakai. 
            <span className="block mt-6 p-4 bg-primary/5 border-l-4 border-primary font-semibold text-primary">
              Penting: Kami hanya menyediakan jasa jahit. Silakan bawa kain pilihan Anda sendiri.
            </span>
          </p>
        </div>
      </section>

      <section className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-10 border border-border rounded-2xl hover:border-primary transition-all duration-300 group shadow-sm hover:shadow-xl"
          >
            <div className="flex justify-between items-start mb-8">
              <span className="text-4xl font-serif text-primary/10 group-hover:text-primary transition-colors">{cat.id}</span>
              <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform">{cat.icon}</span>
            </div>
            <h3 className="text-2xl mb-4 group-hover:text-primary transition-colors">{cat.title}</h3>
            <p className="text-sm text-text-muted mb-8 leading-relaxed font-medium">{cat.desc}</p>
            <ul className="space-y-4 mb-10">
              {cat.services.map((s) => (
                <li key={s} className="text-xs uppercase tracking-[0.2em] text-text-muted flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-150 transition-transform"></span>
                  {s}
                </li>
              ))}
            </ul>
            <div className="pt-8 border-t border-border flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-[0.25em] text-text-muted font-bold">Biaya Jasa</span>
              <span className="text-2xl font-serif text-primary font-bold">{cat.price}</span>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Fabric Guide */}
      <section className="container mt-32 bg-secondary-cream rounded-3xl p-10 md:p-20 border border-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl leading-tight">Panduan Persiapan Kain</h2>
            <p className="text-text-muted text-lg">Sebelum datang ke workshop kami, pastikan kain Anda sudah siap untuk dipotong dan dijahit agar hasilnya maksimal.</p>
            <div className="space-y-6">
              {[
                { n: 1, t: 'Cek Ukuran Kain', p: 'Pastikan ukuran kain mencukupi untuk model yang diinginkan. Kami bisa bantu hitung estimasi via WhatsApp.' },
                { n: 2, t: 'Cuci & Keringkan', p: 'Sebaiknya cuci kain terlebih dahulu (terutama bahan katun/rayon) untuk menghindari penyusutan setelah jadi pakaian.' },
                { n: 3, t: 'Bawa Model Contoh', p: 'Jika ada pakaian favorit dengan ukuran yang sudah pas, silakan dibawa sebagai referensi ukuran kami.' }
              ].map(item => (
                <div key={item.n} className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold shadow-lg">
                    {item.n}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.t}</h4>
                    <p className="text-sm text-text-muted leading-relaxed">{item.p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl rotate-2 grayscale hover:grayscale-0 transition-all duration-1000">
            <img src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=2071&auto=format&fit=crop" className="w-full h-full object-cover scale-110" alt="Fabric textures" />
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;
