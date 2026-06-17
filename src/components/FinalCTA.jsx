import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'

const FinalCTA = () => {
  return (
    <section id="outlet" className="relative w-full">
      {/* Decorative Checkered Divider */}
      <div className="h-8 md:h-12 w-full checkered-pattern border-t-4 border-b-4 border-black"></div>

      {/* Main CTA Content */}
      <div className="bg-primary text-white py-32 px-6 md:px-12 text-center overflow-hidden relative">
        {/* Abstract Background Element */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[50%] -left-[10%] w-[80%] h-[200%] border-[40px] border-white/5 rounded-full pointer-events-none"
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative z-10 max-w-5xl mx-auto flex flex-col items-center w-full"
        >
          <span className="font-bold text-sm md:text-base uppercase tracking-[0.3em] mb-6 opacity-80">
            Tunggu Apa Lagi?
          </span>
          <h2 className="font-h1 text-7xl md:text-8xl lg:text-[10rem] font-black mb-12 leading-[0.8] tracking-tighter">
            SIAP <span className="italic font-light">SINGGAH?</span>
          </h2>
          
          <div className="w-full max-w-4xl mb-12 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-white/5">
             <iframe 
               src={`https://maps.google.com/maps?q=${encodeURIComponent("Jl. Pahlawan No.56, Neglasari, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40124")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
               width="100%" 
               height="400" 
               style={{ border: 0 }}
               allowFullScreen="" 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
               title="Beri Kopi Location"
               className="w-full h-[300px] md:h-[450px]"
             ></iframe>
          </div>

          <motion.button 
            onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Jl. Pahlawan No.56, Neglasari, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40124")}`, '_blank')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group bg-white text-primary font-bold text-lg md:text-xl px-10 py-5 rounded-full uppercase tracking-widest shadow-2xl flex items-center gap-4 transition-all hover:bg-black hover:text-white"
          >
            <MapPin size={24} className="group-hover:animate-bounce" />
            Buka di Google Maps 
            <ArrowRight size={24} className="transform group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default FinalCTA
