import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light');
    } else {
      document.body.classList.remove('light');
    }
  }, [isLightMode]);

  const navItems = [
    { name: 'PROFILE', href: '#profile' },
    { name: 'PROJECT', href: '#projects' },
    { name: 'CONTACT PERSON', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center"
    >
      <div className="text-2xl font-display font-bold">
        <span className="text-[var(--text-main)]">K</span>
        <span className="text-primary">C</span>
      </div>

      <div className="hidden md:flex gap-8 bg-glass backdrop-blur-md px-8 py-3 rounded-full border border-glassBorder">
        {navItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors tracking-widest relative group"
          >
            {item.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4 text-[var(--text-main)]">
        <button 
          onClick={() => setIsLightMode(!isLightMode)}
          className="p-2 rounded-full hover:bg-[var(--glass-bg)] transition-colors z-50 pointer-events-auto cursor-pointer"
          style={{ pointerEvents: 'auto' }}
        >
          {isLightMode ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        {/* Mobile menu button (placeholder) */}
        <div className="md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
