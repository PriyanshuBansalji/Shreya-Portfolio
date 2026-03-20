import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  const experiences = [
    {
      role: 'Freelance Full Stack Developer',
      company: 'Matasree Super Masala',
      type: 'Freelance',
      period: '2026 - Present',
      description: 'Developed and maintained full-stack web applications for e-commerce platform',
      responsibilities: [
        'Built responsive React frontend with Tailwind CSS',
        'Created RESTful APIs with Node.js and Express',
        'Managed MongoDB database and implemented authentication',
        'Optimized application performance and user experience',
      ],
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      website: '#',
    },
    {
      role: 'Intern - MERN Stack Development',
      company: 'Tech Startup',
      type: 'Internship',
      period: '2026',
      description: 'Contributed to the development of internal tools and dashboards',
      responsibilities: [
        'Participated in agile development process',
        'Developed React components and integrated APIs',
        'Fixed bugs and implemented features based on feedback',
        'Collaborated with team members on code reviews',
      ],
      tech: ['React', 'Express', 'MongoDB', 'JavaScript'],
      website: '#',
    },
  ]

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Professional experience and contributions
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-3xl mx-auto">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="mb-8 relative"
              >
                {/* Timeline line */}
                {idx < experiences.length - 1 && (
                  <motion.div
                    className="absolute left-6 top-16 w-1 h-24 bg-gradient-to-b from-primary-500/50 to-transparent"
                    initial={{ height: 0 }}
                    whileInView={{ height: 96 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                  />
                )}

                {/* Timeline dot */}
                <div className="absolute left-0 top-0 w-12 h-12 bg-white dark:bg-dark-900 border-2 border-primary-500 rounded-full flex items-center justify-center">
                  <Briefcase size={20} className="text-primary-400" />
                </div>

                {/* Content */}
                <div className="ml-20 glass-border p-6 rounded-lg hover:border-primary-500/50 transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                      <p className="text-primary-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs rounded-full">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4">
                    <Calendar size={16} />
                    {exp.period}
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>

                  <div className="mb-4">
                    <h4 className="text-gray-900 dark:text-white font-semibold mb-2">Key Responsibilities:</h4>
                    <ul className="space-y-1">
                      {exp.responsibilities.map((resp, rdx) => (
                        <li key={rdx} className="text-gray-500 dark:text-gray-400 text-sm flex items-start gap-2">
                          <span className="text-primary-400 mt-0.5">→</span>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.tech.map((tech, tdx) => (
                      <span
                        key={tdx}
                        className="text-xs px-3 py-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {exp.website !== '#' && (
                    <motion.a
                      href={exp.website}
                      className="text-primary-400 hover:text-primary-300 text-sm font-semibold flex items-center gap-1"
                      whileHover={{ x: 5 }}
                    >
                      Visit Website →
                    </motion.a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
