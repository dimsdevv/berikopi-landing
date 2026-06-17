import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, Sun, Moon } from 'lucide-react'

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'outlet', label: 'Outlet' },
]

const TopNavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [hoveredTab, setHoveredTab] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Initialize dark mode based on localStorage or OS preference
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  };

  // Deteksi scroll untuk mengubah style navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Memberikan ruang untuk navbar yang sticky
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      console.warn(`Element with id ${id} not found`);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full top-0 sticky z-50 transition-all duration-300 ${
        isScrolled 
          ? 'py-4 bg-surface-offwhite/90 backdrop-blur-md shadow-sm border-b border-border-light' 
          : 'pt-8 pb-4 bg-transparent'
      }`}
    >
      <div className="px-6 md:px-12 max-w-7xl mx-auto flex justify-between items-center relative">
        {/* Logo */}
        <div className="flex-1">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => scrollToSection(e, 'home')}
            className="text-2xl font-h1 font-black text-primary tracking-tighter cursor-pointer inline-block"
          >
            beri kopi.
          </motion.div>
        </div>
        
        {/* Center Desktop Navigation */}
        <div className="hidden md:flex justify-center items-center absolute left-1/2 -translate-x-1/2">
          <div className="bg-white dark:bg-surface-white rounded-full p-1.5 shadow-sm border border-border-light flex items-center">
            <ul className="flex items-center relative">
              {navLinks.map((link) => (
                <li 
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setHoveredTab(link.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                >
                  {/* Efek Hover Abu-abu Lembut */}
                  {hoveredTab === link.id && activeTab !== link.id && (
                    <motion.div
                      layoutId="nav-hover"
                      className="absolute inset-0 bg-gray-100 dark:bg-gray-800 rounded-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}

                  {/* Efek Indikator Aktif Merah yang Meluncur (Sliding) */}
                  {activeTab === link.id && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-primary rounded-full shadow-md"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}

                  <a 
                    className={`relative px-6 py-2 rounded-full font-bold text-sm block transition-colors duration-300 z-10 ${
                      activeTab === link.id ? 'text-white' : 'text-text-body dark:text-gray-300 hover:text-primary dark:hover:text-primary'
                    }`} 
                    href={`#${link.id}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Controls (Dark Mode & CTA) */}
        <div className="hidden md:flex items-center justify-end gap-4 flex-1">
          {/* Dark Mode Toggle */}
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleDarkMode}
            className="w-10 h-10 rounded-full bg-white dark:bg-surface-white shadow-sm border border-border-light flex items-center justify-center text-text-body hover:text-primary transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          {/* CTA Button */}
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "#000" }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => scrollToSection(e, 'outlet')}
            className="bg-primary text-white rounded-full font-bold text-sm px-7 py-3 shadow-md transition-colors"
          >
            Contact Us
          </motion.button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex-1 flex justify-end">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="text-primary bg-white dark:bg-surface-white p-2.5 rounded-full shadow-sm border border-border-light"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

export default TopNavBar
