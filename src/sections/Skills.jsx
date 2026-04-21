import { motion } from 'framer-motion';

const skills = [
  { name: 'C++', level: 85, color: '#00599C' },
  { name: 'JavaScript', level: 90, color: '#F7DF1E' },
  { name: 'React', level: 80, color: '#61DAFB' },
  { name: 'DBMS', level: 75, color: '#4479A1' },
  { name: 'Cloud Computing', level: 65, color: '#FF9900' },
  { name: 'Networking', level: 70, color: '#00B4EB' },
];

const Skills = () => {
  return (
    <section className="py-20 px-6 relative z-10 bg-background/50">
      <div className="max-w-6xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-wider">
            SOFTWARE SKILLS
          </h2>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto md:mx-0"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="flex justify-between items-center text-white font-display">
                <span className="text-lg tracking-widest">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              
              <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden relative glass-panel p-0 border-0">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
                  className="h-full rounded-full relative overflow-hidden"
                  style={{ backgroundColor: skill.color }}
                >
                  {/* Shimmer effect inside the bar */}
                  <div className="absolute top-0 left-0 w-full h-full bg-white/20 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
