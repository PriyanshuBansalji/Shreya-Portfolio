import { motion } from 'framer-motion'
import { Code2, Coffee, FileCode2, Zap, Settings, Database, Atom, Layout, Target, Wand2, Box, Server, Link, Leaf, HardDrive, GitBranch, Laptop, Terminal } from 'lucide-react'

export default function Skills() {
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

  const skillCategories = [
    {
      category: 'Languages',
      skills: [
        { name: 'Java', proficiency: 90, icon: <Coffee size={18} className="text-orange-400" /> },
        { name: 'Python', proficiency: 85, icon: <FileCode2 size={18} className="text-blue-400" /> },
        { name: 'JavaScript', proficiency: 88, icon: <Zap size={18} className="text-yellow-400" /> },
        { name: 'C/C++', proficiency: 80, icon: <Settings size={18} className="text-gray-500 dark:text-gray-400" /> },
        { name: 'PHP', proficiency: 75, icon: <Server size={18} className="text-indigo-400" /> },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'React', proficiency: 92, icon: <Atom size={18} className="text-cyan-400" /> },
        { name: 'HTML/CSS', proficiency: 95, icon: <Layout size={18} className="text-orange-500" /> },
        { name: 'Tailwind CSS', proficiency: 90, icon: <Target size={18} className="text-teal-400" /> },
        { name: 'Framer Motion', proficiency: 85, icon: <Wand2 size={18} className="text-pink-400" /> },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', proficiency: 88, icon: <Box size={18} className="text-green-500" /> },
        { name: 'Express', proficiency: 87, icon: <Server size={18} className="text-gray-600 dark:text-gray-300" /> },
        { name: 'RESTful APIs', proficiency: 90, icon: <Link size={18} className="text-primary-400" /> },
      ],
    },
    {
      category: 'Database & Tools',
      skills: [
        { name: 'MongoDB', proficiency: 85, icon: <Leaf size={18} className="text-green-400" /> },
        { name: 'PostgreSQL', proficiency: 82, icon: <Database size={18} className="text-blue-500" /> },
        { name: 'MySQL', proficiency: 80, icon: <HardDrive size={18} className="text-blue-300" /> },
        { name: 'Git', proficiency: 90, icon: <GitBranch size={18} className="text-orange-500" /> },
        { name: 'VS Code', proficiency: 95, icon: <Laptop size={18} className="text-blue-400" /> },
        { name: 'Linux', proficiency: 85, icon: <Terminal size={18} className="text-yellow-200" /> },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 relative">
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
              Technical <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Tools and technologies I work with to build amazing products
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIdx) => (
              <motion.div
                key={catIdx}
                variants={itemVariants}
                className="glass-border p-8 rounded-xl"
              >
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <Code2 size={24} className="text-primary-400" />
                  {category.category}
                </h3>

                <div className="space-y-6">
                  {category.skills.map((skill, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-900 dark:text-white font-semibold flex items-center gap-2">
                          <span className="flex items-center justify-center bg-white/5 p-1.5 rounded-md border border-white/10">{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-primary-400 text-sm">{skill.proficiency}%</span>
                      </div>
                      <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary-500 to-secondary-500"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div
            variants={itemVariants}
            className="mt-12 glass-border p-8 rounded-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Other Competencies</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {['Problem Solving', 'Data Structures', 'Algorithms', 'Software Design', 'Agile Methodology', 'Machine Learning'].map((skill, idx) => (
                <motion.div
                  key={idx}
                  className="px-4 py-3 bg-primary-500/10 border border-primary-500/30 rounded-lg text-primary-400 text-center hover:bg-primary-500/20 transition"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
