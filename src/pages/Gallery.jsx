import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const items = [
    {
      id: 1,
      title: 'Batik Seragam Kantor',
      category: 'Seragam',
      img: 'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=2070&auto=format&fit=crop',
      desc: 'Pengerjaan seragam batik dengan ketelitian pada penyambungan motif.'
    },
    {
      id: 2,
      title: 'Kebaya Modern',
      category: 'Pakaian Wanita',
      img: 'https://images.unsplash.com/photo-1558583082-409143c794ca?q=80&w=1935&auto=format&fit=crop',
      desc: 'Jahitan halus untuk kebaya wisuda dengan detail payet minimalis.'
    },
    {
      id: 3,
      title: 'Permak Jas',
      category: 'Permak',
      img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2080&auto=format&fit=crop',
      desc: 'Penyesuaian ukuran jas agar lebih fit dan modern.'
    },
    {
      id: 4,
      title: 'Busana Keseharian',
      category: 'Custom',
      img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=2070&auto=format&fit=crop',
      desc: 'Kemeja katun harian yang nyaman dan tahan lama.'
    },
    {
      id: 5,
      title: 'Gaun Anak',
      category: 'Custom',
      img: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=1935&auto=format&fit=crop',
      desc: 'Pakaian anak dengan bahan lembut yang ramah di kulit.'
    },
    {
      id: 6,
      title: 'Detail Jahitan Rapi',
      category: 'Kualitas',
      img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=2071&auto=format&fit=crop',
      desc: 'Fokus pada kerapian setiap inci benang.'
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
      <section className="container mb-16">
        <h1 className="text-5xl md:text-7xl mb-8">Galeri Hasil Karya</h1>
        <p className="text-xl text-text-muted max-w-2xl leading-relaxed">
          Kumpulan hasil jahitan kami dari para pelanggan yang puas. Setiap potong pakaian bercerita tentang kualitas dan perhatian pada detail.
        </p>
      </section>

      <section className="container">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden group rounded-2xl bg-white border border-border break-inside-avoid shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/70 block mb-2">{item.category}</span>
                    <h3 className="text-2xl font-serif leading-tight">{item.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-8">
                 <p className="text-sm text-text-muted leading-relaxed font-medium">{item.desc}</p>
                 <div className="mt-6 flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                   <span>Lihat Detail</span>
                   <span className="material-symbols-outlined text-sm">arrow_forward</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mt-32 text-center bg-primary p-16 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mt-32 blur-3xl"></div>
        <div className="max-w-xl mx-auto space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif italic">Punya Model Sendiri?</h2>
          <p className="text-lg opacity-80 leading-relaxed font-sans font-light">Tunjukkan model pakaian yang Anda inginkan dari internet atau majalah, kami akan mewujudkannya dengan kain pilihan Anda.</p>
          <Link to="/booking" className="btn-primary !bg-white !text-primary hover:!bg-secondary-cream scale-110 shadow-xl">
            Konsultasikan Model Anda
            <span className="material-symbols-outlined text-sm">message</span>
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Gallery;
