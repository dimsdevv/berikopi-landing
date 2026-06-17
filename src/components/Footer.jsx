const Footer = () => {
  return (
    <footer className="bg-surface-offwhite text-on-surface w-full py-16 flex flex-col items-center gap-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-border-light relative overflow-hidden">
      
      <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="font-h1 text-5xl md:text-6xl font-black text-primary tracking-tighter mb-2">Beri Kopi</div>
          <p className="font-bold tracking-widest uppercase text-xs md:text-sm text-text-muted">Specialty Cafe. Locally Rooted.</p>
        </div>
        
        <ul className="flex flex-wrap justify-center gap-6 md:gap-10">
          <li><a className="font-bold text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors" href="#">Instagram</a></li>
          <li><a className="font-bold text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors" href="#">Menu</a></li>
          <li><a className="font-bold text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors" href="#">Lokasi</a></li>
          <li><a className="font-bold text-sm uppercase tracking-widest text-on-surface hover:text-primary transition-colors" href="#">Karir</a></li>
        </ul>
      </div>

      <div className="w-full border-t border-black/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-medium text-xs text-text-muted uppercase tracking-widest">© 2024 Beri Kopi. All rights reserved.</div>
        <div className="font-medium text-xs text-text-muted uppercase tracking-widest">Designed with Passion</div>
      </div>
    </footer>
  )
}

export default Footer
