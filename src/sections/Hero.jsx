import { motion } from 'framer-motion';
import profileImg from '../assets/hero.jpeg';

const Hero = () => {
  return (
    <section id="profile" className="min-h-screen relative flex flex-col justify-center items-center px-6 pt-20">
      <div className="max-w-6xl w-full flex flex-col items-center">
        
        {/* Name and Image Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative w-full flex justify-center items-center mb-12"
        >
          {/* Background Accent Shape */}
          <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-64 h-32 bg-primary rounded-l-full z-0 opacity-80 blur-[2px]"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 w-full justify-center">
            {/* Profile Image Placeholder */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-background shadow-2xl relative bg-gray-800"
            >
              <img src={profileImg} alt="Kartik Chourasiya" className="w-full h-full object-cover" />
            </motion.div>

            {/* Main Title */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-5xl md:text-8xl font-black text-[var(--text-main)] font-display uppercase tracking-tighter shadow-black drop-shadow-lg">
                PORTFOLIO
              </h1>
              <div className="flex items-center gap-4 mt-2">
                <div className="w-12 h-px bg-primary"></div>
                <p className="text-xl md:text-2xl text-[var(--text-muted)] font-light tracking-widest uppercase">
                  Kartik Chourasiya
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Roles / Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center gap-3 text-sm md:text-base tracking-[0.3em] text-[var(--text-muted)] mt-8"
        >
          <div className="w-2 h-2 bg-[var(--text-main)] rounded-full"></div>
          <p>B.TECH CSE STUDENT</p>
          <div className="w-2 h-2 bg-primary rounded-full ml-4"></div>
          <p>ASPIRING SOFTWARE DEVELOPER</p>
        </motion.div>

        {/* Menu Items matching reference image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex flex-col gap-4 text-center font-display"
        >
          {['START', 'OPTIONS', 'EXIT'].map((item, idx) => (
            <motion.a 
              key={idx}
              href={item === 'START' ? '#about' : '#'}
              whileHover={{ x: 10, color: '#fff' }}
              className="text-[var(--text-muted)] text-sm tracking-[0.2em] hover:text-[var(--text-main)] transition-colors cursor-pointer"
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
