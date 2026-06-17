import { motion } from 'framer-motion'

const InfiniteMarquee = () => {
  const content = (
    <div className="flex space-x-12 items-center pr-12 shrink-0">
      <span className="font-black text-4xl md:text-5xl text-white tracking-widest uppercase">100% ARABICA BEANS</span>
      <span className="text-white text-2xl md:text-3xl">✦</span>
      <span className="font-black text-4xl md:text-5xl text-transparent tracking-widest uppercase" style={{ WebkitTextStroke: '2px white' }}>FRESHLY BREWED</span>
      <span className="text-white text-2xl md:text-3xl">✦</span>
      <span className="font-black text-4xl md:text-5xl text-white tracking-widest uppercase">COZY AMBIANCE</span>
      <span className="text-white text-2xl md:text-3xl">✦</span>
      <span className="font-black text-4xl md:text-5xl text-transparent tracking-widest uppercase" style={{ WebkitTextStroke: '2px white' }}>BEST COFFEE IN BANDUNG</span>
      <span className="text-white text-2xl md:text-3xl">✦</span>
    </div>
  )

  return (
    <div className="w-full bg-primary dark:bg-[#6c140d] py-5 md:py-8 overflow-hidden flex whitespace-nowrap border-y-4 border-black dark:border-white/10 relative z-20 shadow-2xl">
      <motion.div 
        className="flex flex-nowrap shrink-0"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
      >
        <div className="flex shrink-0">
          {content}
          {content}
        </div>
        <div className="flex shrink-0">
          {content}
          {content}
        </div>
      </motion.div>
    </div>
  )
}

export default InfiniteMarquee
