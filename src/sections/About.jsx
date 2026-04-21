import { motion } from 'framer-motion';
import profileImg from '../assets/hero.jpeg';

const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-6 flex items-center relative z-10">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Side: Photo */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full z-0"></div>
          
          <div className="relative z-10 w-full max-w-sm aspect-[3/4] bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
            <img src={profileImg} alt="Kartik Chourasiya" className="w-full h-full object-cover" />
            
            {/* Floating particles effect placeholder */}
            <div className="absolute bottom-4 left-4 w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
            <div className="absolute top-1/4 right-4 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
          </div>
        </motion.div>

        {/* Right Side: Info */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-8">
            <h3 className="text-primary text-sm font-bold tracking-widest uppercase mb-2">Hello, I Am</h3>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-[var(--text-main)] uppercase">Kartik Chourasiya</h2>
          </div>

          <div className="mb-12 space-y-4 text-gray-300 font-light leading-relaxed">
            <h4 className="text-2xl font-display font-semibold text-[var(--text-main)] mb-4">ABOUT ME</h4>
            <p>
              I am currently a 2nd-year B.Tech Computer Science Engineering student with a strong passion for coding, web development, and exploring new technologies.
            </p>
            <p>
              I love building interactive and dynamic applications. My journey involves continuously learning and applying my skills to create user-centric and visually engaging digital experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h4 className="text-xl font-display font-semibold text-[var(--text-main)] mb-4 uppercase">Education</h4>
              <div className="relative pl-4 border-l border-gray-700">
                <div className="absolute w-2 h-2 bg-primary rounded-full -left-[5px] top-2"></div>
                <p className="text-sm text-gray-400 mb-1">Present</p>
                <p className="font-medium text-[var(--text-main)]">B.Tech Computer Science</p>
                <p className="text-sm text-gray-500">2nd Year Student</p>
              </div>
            </div>

            {/* Quick Skills */}
            <div>
              <h4 className="text-xl font-display font-semibold text-[var(--text-main)] mb-4 uppercase">Focus Areas</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Web Development</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Problem Solving</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Cloud Computing</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
