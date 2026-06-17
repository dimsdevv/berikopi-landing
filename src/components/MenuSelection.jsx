import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'

const categories = ["Semua", "Special Beri Kopi"]

const menuItems = [
  {
    id: 1,
    title: "Beri Kopi",
    category: "Special Beri Kopi",
    desc: "Kopi susu gula aren khas dengan perpaduan espresso pekat dan manis aren yang legit.",
    price: "Rp 19.000",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMkhpYhPF3eYlzF9-UVFd3UmIddJwnDU5MUyq8X47hJvg_wd8WD1CSccyTubmF83PpVu5d75KTqc6XNY6go8oInPLimyLMdKT6n5lq7b_3DA9OFUasCp14qdMY5x4BO82wWNLxDCYnREdlGdW3ghWpUR8OQYLn1-4GgABL9hJlXzg7kfiyBhZQoC9UacfTpFxHqZ9PhWhymS1MY77U3T4s-mJglT3nWihQk0dyOG9_PMpWlMyv4d01fK4I0vZ4Dg7GzdlbxUxdgXub",
  },
  {
    id: 2,
    title: "Beri Inspirasi",
    category: "Special Beri Kopi",
    desc: "Es kopi susu dengan sentuhan vanilla yang lembut, memberikan kesegaran di setiap tegukan.",
    price: "Rp 22.000",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNc96GUa6i9aB32_muOH6rAGlFhksN4voozhvP5xEnv_gKNiHnQgIPy0mT_dlCKxYLHaIWELRwddbln8YXOJ9-l37MpCVCtUwO_bWBZKkVWk2yBarfBK91Dmltjuj4FE6RLMSjSENMKaAY-1SV2s6RoWPv9ZY6KB6P56aA4--JojkZeyGmtixa8T6JQcqKkjqICK4cDtDfPBkPI-pjkKUZcxs-YEhnp1HiIFChxd5q7YQAwvefHG_9Hcd_1tJD4Wf9TgfDh-61Mb4o",
  },
  {
    id: 3,
    title: "Beri Kehormatan",
    category: "Special Beri Kopi",
    desc: "Kombinasi klasik kopi susu dengan saus karamel manis, cita rasa premium yang memanjakan lidah.",
    price: "Rp 21.000",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIhc7jTzUbjjNoMRnbNoYH4ENRsRkUItZ_Boz5BSk68YjLdOOk1qfmHlSCeHexoAGtFnhJe6M6wdSJ_8elNZ1GKnmT3cXhojf7KhKIh69hDNQWwWrwxJ2B-kzQP_GW7ujdYR9pVErYFiqkrSwkA-EpHoaKAWGVo1Z84oyTW0NZrG68yD5w6jJs1TybDadNb6s_0fW1rJadpIJl1Kr2DGvvT2-MoGmenUp0RvnoSao51gnpGziTmYDSRwk4VOop4hd2WcV0c1vDt6LP",
  },
  {
    id: 4,
    title: "Beri Hati",
    category: "Special Beri Kopi",
    desc: "Sensasi kopi susu dengan sirup butterscotch yang kaya rasa, hangat, dan menenangkan.",
    price: "Rp 23.500",
    imgUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Beri Caramel Macchiato",
    category: "Special Beri Kopi",
    desc: "Perpaduan elegan espresso, susu segar, dan sirup karamel spesial dengan foam yang lembut.",
    price: "Rp 19.000",
    imgUrl: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Coffee Creamy",
    category: "Special Beri Kopi",
    desc: "Varian kopi susu spesial dengan tekstur ekstra creamy yang super lembut dan nikmat.",
    price: "Rp 22.000",
    imgUrl: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=800",
  }
]

const MenuSelection = () => {
  const [activeCategory, setActiveCategory] = useState("Semua")
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems = menuItems.filter(item => 
    activeCategory === "Semua" ? true : item.category === activeCategory
  )

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedItem]);

  return (
    <section id="menu" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
      >
        <div>
          <h2 className="font-h1 text-5xl md:text-6xl font-bold text-on-surface mb-6">Menu <span className="text-primary italic">Pilihan</span></h2>
          
          {/* Pill-shaped Tabs */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold text-sm tracking-wide transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg scale-105' 
                    : 'bg-transparent border border-primary/30 text-primary hover:border-primary hover:bg-primary/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <a className="font-bold text-primary uppercase tracking-widest text-sm flex items-center gap-2 group hover:text-brand-red-dark transition-colors border-b-2 border-transparent hover:border-brand-red-dark pb-1" href="#">
          Lihat Menu Lengkap <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
        </a>
      </motion.div>
      
      {/* 3-Column Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredItems.map((item) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-border-light hover:border-primary/30 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                  src={item.imgUrl}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full font-bold text-sm text-on-surface">
                  {item.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-h1 text-2xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-text-muted mb-6 flex-grow leading-relaxed">{item.desc}</p>
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-border-light">
                  <span className="font-bold text-lg text-primary">{item.price}</span>
                  <button className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>

              <div className="h-64 md:h-80 w-full relative">
                <img 
                  src={selectedItem.imgUrl} 
                  alt={selectedItem.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                    {selectedItem.category}
                  </div>
                  <h3 className="font-h1 text-3xl md:text-4xl font-bold text-white drop-shadow-md">
                    {selectedItem.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 md:p-8">
                <p className="text-text-muted text-lg leading-relaxed mb-8">
                  {selectedItem.desc}
                </p>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-muted font-bold uppercase tracking-wider mb-1">Harga</p>
                    <p className="font-bold text-2xl text-primary">{selectedItem.price}</p>
                  </div>
                  <button className="bg-primary text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-brand-red-dark transition-colors shadow-lg hover:shadow-xl">
                    Pesan Sekarang
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default MenuSelection

