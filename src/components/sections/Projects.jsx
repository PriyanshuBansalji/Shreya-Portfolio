import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowRight, HeartPulse, ShieldCheck, Accessibility, Laptop } from 'lucide-react'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('all')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const projects = [
    {
      title: 'LifeBridge',
      description: 'Full stack organ donation platform connecting donors and recipients',
      longDescription: 'A comprehensive platform built with MERN stack that helps connect organ donors with recipients. Features include user authentication, donor registration, recipient matching, and real-time notifications.',
      image: <HeartPulse size={80} className="text-primary-400 opacity-80" />,
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT Auth'],
      github: 'https://github.com/shreya-jain12/LifeBridge',
      live: 'https://github.com/shreya-jain12/LifeBridge',
      category: 'fullstack',
      highlights: [
        'Real-time donor-recipient matching',
        'Secure authentication system',
        'Responsive design across all devices',
      ],
    },
    {
      title: 'Phishing Website Detector',
      description: 'ML-based phishing detection system using XGBoost algorithm',
      longDescription: 'A machine learning application that detects and prevents phishing attacks by analyzing website features and patterns using XGBoost classifier.',
      image: <ShieldCheck size={80} className="text-emerald-400 opacity-80" />,
      tech: ['Python', 'XGBoost', 'Scikit-learn', 'Flask', 'pandas'],
      github: 'https://github.com/shreya-jain12/Phishing-Website-Detector',
      live: 'https://github.com/shreya-jain12/Phishing-Website-Detector',
      category: 'ml',
      highlights: [
        '95% accuracy rate',
        'Real-time prediction',
        'Feature analysis included',
      ],
    },
    {
      title: 'AccessILearn',
      description: 'Learning accessibility platform for inclusive education',
      longDescription: 'An accessible learning management system built with Flask and PostgreSQL that ensures equal access to education for all students including those with disabilities.',
      image: <Accessibility size={80} className="text-blue-400 opacity-80" />,
      tech: ['Flask', 'PostgreSQL', 'HTML/CSS', 'JavaScript', 'Accessibility APIs'],
      github: 'https://github.com/shreya-jain12/AccessILearn',
      live: 'https://github.com/shreya-jain12/AccessILearn',
      category: 'fullstack',
      highlights: [
        'WCAG 2.1 AA compliant',
        'Multi-language support',
        'Screen reader optimized',
      ],
    },
    {
      title: 'Portfolio Website',
      description: 'Premium animated portfolio built with React and Framer Motion',
      longDescription: 'This very portfolio showcasing advanced animations, 3D graphics, and smooth interactions built with cutting-edge web technologies.',
      image: <Laptop size={80} className="text-pink-400 opacity-80" />,
      tech: ['React', 'Framer Motion', 'Three.js', 'Tailwind CSS', 'GSAP'],
      github: '#',
      live: '#',
      category: 'frontend',
      highlights: [
        'Smooth animations',
        '3D graphics',
        'Optimized performance',
      ],
    },
  ]

  const categories = ['all', 'fullstack', 'frontend', 'ml']

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Showcasing my best work and real-world applications
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat
                    ? 'btn-primary'
                    : 'glass hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            layout
          >
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                layout
                className="group glass-border rounded-xl overflow-hidden hover:border-primary-500/50 transition cursor-pointer"
                onClick={() => setSelectedProject(project)}
                whileHover={{ y: -10 }}
              >
                {/* Image Area */}
                <div className="relative overflow-hidden bg-gradient-to-br from-primary-500/10 to-secondary-500/10 h-48 flex items-center justify-center text-6xl group-hover:scale-110 transition duration-500">
                  {project.image}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-400 transition">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 3).map((tech, tdx) => (
                      <span
                        key={tdx}
                        className="text-xs px-3 py-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-3 py-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 rounded-full">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-primary-500/20 rounded-lg transition text-gray-900 dark:text-white text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} />
                      GitHub
                    </motion.a>
                    <motion.a
                      href={project.live}
                      className="flex items-center gap-2 px-4 py-2 bg-primary-500/20 hover:bg-primary-500/30 rounded-lg transition text-primary-400 text-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </motion.a>
                  </div>

                  {/* View Details */}
                  <motion.div
                    className="mt-4 text-primary-400 text-sm font-semibold flex items-center gap-2 group-hover:translate-x-1 transition"
                  >
                    View Details <ArrowRight size={16} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Project Modal */}
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="glass-border rounded-xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="float-right text-2xl text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white"
                >
                  ✕
                </button>

                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{selectedProject.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{selectedProject.longDescription}</p>

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, idx) => (
                      <span key={idx} className="px-4 py-2 bg-primary-500/20 border border-primary-500/50 text-primary-400 rounded-lg">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Highlights</h3>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-gray-600 dark:text-gray-300 flex items-start gap-3">
                        <span className="text-primary-400 mt-1">✓</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <motion.a
                    href={selectedProject.github}
                    className="btn-primary flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={18} />
                    GitHub
                  </motion.a>
                  <motion.a
                    href={selectedProject.live}
                    className="btn-secondary flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
