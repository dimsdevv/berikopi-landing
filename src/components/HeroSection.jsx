import { motion } from 'framer-motion'

const HeroSection = () => {
  return (
    <header id="home" className="pt-10 md:pt-16 pb-8 relative overflow-hidden">
      <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max-width mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16 relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-h1 text-6xl md:text-8xl lg:text-[100px] font-bold text-primary max-w-4xl leading-[1.05] tracking-tighter"
        >
          Your Perfect Break Starts Right Here
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="mt-8 md:mt-0 max-w-xs text-left md:text-right flex flex-col items-start md:items-end"
        >
          <p className="font-h2 text-xl font-bold text-primary mb-6">
            Taste The Freshness Feel The Warmth Only In Store
          </p>
          <button 
            onClick={() => {
              const el = document.getElementById('outlet');
              if (el) {
                window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
              } else {
                console.warn('Element outlet not found');
              }
            }}
            className="bg-primary text-white rounded-full font-medium text-sm px-8 py-3 shadow-sm hover:bg-brand-red-dark transition-colors"
          >
            Visit Our Cafe
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        className="relative w-full mt-10"
      >
        {/* Checkered Background Pattern */}
        <div className="absolute bottom-0 left-0 w-full h-48 md:h-[400px] checkered-pattern" />
        
        {/* Image Area */}
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max-width mx-auto relative z-10 flex justify-center items-end pb-8 pt-8">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200&h=700" 
            alt="Coffee and croissant" 
            className="w-full max-w-5xl h-[300px] md:h-[500px] object-cover rounded-[32px] md:rounded-[48px] shadow-2xl border-8 border-white"
          />
          
          {/* Floating Pill 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute right-[5%] md:right-[15%] top-[20%] md:top-[30%] bg-white px-4 py-2 md:px-6 md:py-3 rounded-full shadow-lg font-bold text-xs md:text-sm text-on-surface"
          >
            Morning Energy Booster
          </motion.div>

          {/* Floating Pill 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute left-[10%] md:left-[20%] bottom-[15%] md:bottom-[20%] bg-white px-4 py-2 md:px-6 md:py-3 rounded-full shadow-lg font-bold text-xs md:text-sm text-on-surface"
          >
            The Must-Have Breakfast Bread
          </motion.div>
        </div>
      </motion.div>
    </header>
  )
}

export default HeroSection
