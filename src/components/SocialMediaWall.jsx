import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, MapPin, Heart, Quote, ArrowUpRight, Camera } from 'lucide-react';

const SocialMediaWall = () => {
  return (
    <section className="py-24 bg-background dark:bg-black transition-colors duration-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:flex justify-between items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold font-syne mb-4 tracking-tight text-text dark:text-white">
              Beri <span className="text-accent italic">Cerita</span>
            </h2>
            <p className="text-lg text-text-light dark:text-gray-400">
              Bagikan momen terbaikmu di Beri Kopi. Tag kami dan jadilah bagian dari cerita kami hari ini.
            </p>
          </motion.div>

          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-surface dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full font-semibold text-text dark:text-white hover:border-accent transition-all group"
          >
            <Instagram className="w-5 h-5 text-accent" />
            @berikopi.id
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </motion.a>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 md:gap-6">
          
          {/* Main Featured Photo (Spans 2 cols, 2 rows) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
              alt="Beri Kopi Ambiance" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 text-white/80 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">Beri Kopi, Bandung</span>
              </div>
              <p className="text-white font-medium text-lg">Sore yang tenang dengan segelas Beri Kopi ☕️✨</p>
            </div>
            <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
              <Heart className="w-5 h-5 text-white" fill="white" />
            </div>
          </motion.div>

          {/* Instagram CTA Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl p-8 flex flex-col justify-between text-white relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/20 blur-3xl rounded-full"></div>
            <Instagram className="w-10 h-10 mb-4 relative z-10" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold font-syne mb-2">Ikuti Kami</h3>
              <p className="text-white/90 text-sm mb-6">Dapatkan info promo dan menu baru langsung di feed kamu.</p>
              <button className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm w-fit hover:bg-gray-100 transition-colors">
                Follow @berikopi.id
              </button>
            </div>
          </motion.div>

          {/* User Review / Quote Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-surface dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 flex flex-col justify-between"
          >
            <Quote className="w-8 h-8 text-accent/50 mb-4" />
            <p className="text-text dark:text-gray-300 font-medium leading-relaxed italic mb-4">
              "Kopi aren terenak di Bandung! Suasananya juga pewe banget buat nugas."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=32" alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-bold text-text dark:text-white">Sarah N.</p>
                <p className="text-xs text-text-light dark:text-gray-500">Local Guide</p>
              </div>
            </div>
          </motion.div>

          {/* Photo 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 rounded-3xl overflow-hidden relative group"
          >
            <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop" 
              alt="Coffee Details" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-md rounded-full p-4 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </div>
          </motion.div>

        </div>

        <div className="mt-8 md:hidden text-center">
          <a
            href="https://instagram.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-surface dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-full font-semibold text-text dark:text-white"
          >
            <Instagram className="w-5 h-5 text-accent" />
            @berikopi.id
          </a>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaWall;
