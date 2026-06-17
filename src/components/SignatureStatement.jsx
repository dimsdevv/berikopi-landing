import { motion } from 'framer-motion'

const SignatureStatement = () => {
  return (
    <section className="bg-primary w-full overflow-hidden">
      <div className="max-w-container-max-width mx-auto flex flex-col md:flex-row items-center relative">
        {/* Kolom Teks */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="w-full md:w-1/2 p-10 md:p-20 text-white relative z-10"
        >
          <h2 className="font-h1 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-8">
            More Than Just A Cup We Create Spaces Where Moments Are Made One Perfect Brew at a Time
          </h2>
          <p className="font-body-lg text-lg md:text-xl text-white/90">
            Daily Fresh Bakes Make Your Coffee Pause Memorable
          </p>
        </motion.div>
        
        {/* Kolom Gambar Melayang (Floating) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-50px" }}
          className="w-full md:w-1/2 h-[400px] md:h-[600px] flex items-center justify-center relative"
        >
          {/* Efek Cahaya / Glow di belakang kopi */}
          <div className="absolute inset-0 bg-white/20 blur-[100px] rounded-full transform scale-75"></div>
          
          {/* Gambar Kopi Transparan dengan Animasi Melayang */}
          <motion.img 
            animate={{ 
              y: [-15, 15, -15],
              rotate: [-2, 2, -2]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 6, 
              ease: "easeInOut" 
            }}
            // Menggunakan gambar kopi dari folder public
            src="/download-removebg-preview.png" 
            alt="Floating Iced Coffee" 
            className="w-[70%] h-[70%] object-contain relative z-10 filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default SignatureStatement
