import { motion } from 'framer-motion';

const experiences = [
  {
    id: 1,
    title: 'B.Tech Computer Science',
    institution: 'University / College Name',
    date: '2023 - Present',
    description: 'Pursuing my degree in Computer Science, focusing on web development, cloud computing, and problem solving.',
    icon: '🎓',
  },
  {
    id: 2,
    title: 'Self-Taught Developer',
    institution: 'Online Platforms',
    date: '2023 - 2024',
    description: 'Learned React, Node.js, and database management through various hands-on projects and online courses.',
    icon: '💻',
  },
  {
    id: 3,
    title: 'Hackathon Participant',
    institution: 'Tech Fest',
    date: '2024',
    description: 'Participated in a regional hackathon, building an AI-based smart agriculture prototype using React and Python.',
    icon: '🚀',
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[var(--text-main)] uppercase tracking-wider">
            Learning Journey
          </h2>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-700 -translate-x-1/2"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xl shadow-lg shadow-primary/30 z-10 -translate-x-1/2 border-4 border-[var(--bg-color)]">
                  {exp.icon}
                </div>

                {/* Content */}
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-12 flex flex-col">
                  <div className={`glass-panel p-6 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <span className="text-primary font-bold tracking-widest text-sm uppercase mb-2 block">
                      {exp.date}
                    </span>
                    <h3 className="text-xl font-display font-bold text-[var(--text-main)] mb-1">
                      {exp.title}
                    </h3>
                    <h4 className="text-[var(--text-muted)] text-sm mb-4">
                      {exp.institution}
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
