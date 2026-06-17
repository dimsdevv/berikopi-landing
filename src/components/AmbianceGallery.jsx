import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const AmbianceGallery = () => {
  return (
    <section id="gallery" className="bg-surface-white py-24 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-12 gap-8"
      >
        {/* Kolom Teks Utama */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <div className="mb-10">
            <span className="font-bold text-sm text-primary uppercase tracking-widest mb-4 block">Atmosfer & Ruang</span>
            <h2 className="font-h1 text-5xl md:text-6xl lg:text-7xl font-bold text-on-surface mb-6 leading-tight">
              Ruang<br/>yang Kami <span className="text-primary italic">Rancang</span>
            </h2>
            <p className="text-lg text-text-muted leading-relaxed mb-8">
              Sebuah tempat pelarian sejenak dari hiruk-pikuk kota. Desain minimalis yang hangat, cahaya alami yang melimpah, dan aroma kopi yang menenangkan pikiran.
            </p>
            <div className="flex gap-4">
              <div className="w-16 h-1 bg-primary"></div>
              <div className="w-4 h-1 bg-primary/30"></div>
              <div className="w-4 h-1 bg-primary/30"></div>
            </div>
          </div>
        </div>

        {/* Galeri Grid */}
        <div className="md:col-span-7 grid grid-cols-2 gap-4 md:gap-6 relative">
          
          {/* Floating Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
            viewport={{ once: true }}
            className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:left-0 md:-translate-x-1/4 bg-white p-5 md:p-6 rounded-2xl shadow-2xl border border-border-light w-64 md:w-72"
          >
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-primary text-primary" />)}
            </div>
            <p className="font-medium text-on-surface text-sm md:text-base italic mb-4">
              "Tempat paling nyaman untuk WFC. Kopinya juara dan suasananya sangat mendukung fokus."
            </p>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/150?img=32" alt="Avatar" className="w-10 h-10 rounded-full object-cover border-2 border-primary/20" />
              <div>
                <p className="font-bold text-sm text-on-surface">Sarah M.</p>
                <p className="text-xs text-text-muted">Digital Nomad</p>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 md:gap-6 pt-12 md:pt-24">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden shadow-md h-64 md:h-80"
            >
              <img 
                alt="Close up of coffee beans" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkD_DtDZ-5YEzLW1g-9uYMrW1LxQNgC7m3xTSAIU0KvNKKqDqFOnCfwuTC_FVlDu1Wm-rFQ4s69m287vEfC6Cn6sy3gtSKlkJ40pCCsMb8qtoRNLnry1vkip_uHLOYZHwqjmfNJkoMIKNuH04qVsoCH0PuSv0SxakpwYfmcDjKbqnumCj7Ju4ZFvYqDM0QABN1tCLtaF2ndtYitVGXSGjkAu_mqkXMg4os_qTIB7ToO208O-x7wz5Tiee-tQDz1ABZ8EM8EZAxBqmr"
              />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden shadow-md h-48 md:h-64"
            >
              <img 
                alt="Interior view of a modern cafe" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtTsCFvprlZXOrEYSFogQ-7_1weQsNZ7_phCr-UZ931lSJgIlvCKAjijDYNW4fqxfh05GQM4Xq1QtdWkI8dVRxkoh81WohmH2DyaYwozSoffs9t7bjg9S-IZXwx-R74LOXUTFKKbPXBIE2mu0Bi8qp7pyaGwjty82yt_A311cfq04qrBXyuSh_FN9GOhkM2FbE5QnQT8ukBdRtctVJmvktykeae0CcTVZ9Xj2oOsb3jTpbKA23EmZ0D-QdvRdr-vmXNgoAU6c6SCJu"
              />
            </motion.div>
          </div>

          <div className="flex flex-col gap-4 md:gap-6">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden shadow-md h-56 md:h-72"
            >
              <img 
                alt="People sitting by the window" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5D3Gxa4JvUIP3rpzvhZQvEVXSMu1NMH-_4V2AFKFW2N_QGjm41krKHMrvbbOBTtWWWESgoYYOYn8gnOkwhn6NEdg7gtEk5t3c1C0XSXtLLGS1dKGbTUAQngIrJOT1H59TUP1TfbT925M0C2QlhT9QpUu3OWibYjuu2pw7VB7zwUv1Uyk42V5XZxPfUtl9F3THFmnyNe7ocQrhAEx-SVHo2VGGAY5Pyy6UQsR6cM2amJtKoUjM_4hct-wiE-vgbeRg0xgIQk7f2Qey"
              />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl overflow-hidden shadow-md h-64 md:h-80"
            >
              <img 
                alt="Barista preparing coffee" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0uzB7evd7POxQtBaOP0J4E2LlIar5LotJMAp1xoWZOqS2ZRjYPb9zZnOJ2h1aiSScA-VqFMXq-l1yi9mKuegVeo8cEmXkjN0L1ct-nNVtTqeDsVQtzCnoMir957RWz0cNaSN-6k9ix81fPCyRMBxuRXnUQhayMnAA-DUSZye8aQ98eoPNricSkJJ-fN7BCXv1-sXrGgeG13VDQuec6Hfl14LfuaxDL8ewgDUHQi7xTnLUFuBtDZh8QXG-usnHgzTfIMNhvllVBS9W"
              />
            </motion.div>
          </div>
          
        </div>
      </motion.div>
    </section>
  )
}

export default AmbianceGallery
