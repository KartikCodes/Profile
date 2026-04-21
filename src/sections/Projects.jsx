import { motion } from 'framer-motion';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'React + API',
    description: 'A full-featured e-commerce website with product listings, cart functionality, and payment gateway integration.',
    image: 'bg-gradient-to-br from-blue-900 to-indigo-800',
  },
  {
    title: 'Auth System',
    category: 'Security',
    description: 'Robust authentication system featuring Login, Register, and protected routes using Context API and JWT.',
    image: 'bg-gradient-to-br from-red-900 to-pink-800',
  },
  {
    title: 'CRUD Application',
    category: 'Full Stack',
    description: 'Comprehensive CRUD app allowing users to create, read, update, and delete records seamlessly.',
    image: 'bg-gradient-to-br from-green-900 to-emerald-800',
  },
  {
    title: 'Smart Agriculture',
    category: 'AI Project Concept',
    description: 'AI-based system designed to optimize farming practices through predictive analytics and IoT sensor data.',
    image: 'bg-gradient-to-br from-yellow-900 to-orange-800',
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-wider text-center">
            RECAP PROJECT 2025
          </h2>
          <p className="text-primary mt-2 tracking-[0.2em] text-sm font-semibold">NO AI. PURE CODE.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative h-80 rounded-xl overflow-hidden cursor-pointer"
            >
              {/* Project Background/Image Placeholder */}
              <div className={`absolute inset-0 ${project.image} transition-transform duration-700 group-hover:scale-110`}></div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 transition-colors duration-300"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-primary text-xs font-bold tracking-widest mb-2 uppercase translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {project.category}
                </span>
                <h3 className="text-xl font-display font-bold text-white mb-2 uppercase">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm line-clamp-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                  {project.description}
                </p>
                
                {/* View Project Button */}
                <div className="mt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                  <span className="text-white text-xs tracking-widest border-b border-primary pb-1">VIEW PROJECT</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
