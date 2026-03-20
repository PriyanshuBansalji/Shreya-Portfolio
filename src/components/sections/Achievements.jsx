import { motion } from 'framer-motion'
import { Trophy, Star } from 'lucide-react'

export default function Achievements() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const achievements = [
    {
      title: 'Hackathon Finalist',
      description: 'Selected as finalist in major hackathon competition for innovative full-stack solution',
      icon: Trophy,
      date: '2024',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      title: 'Internshala Selection',
      description: 'Selected for competitive MERN Stack internship program among thousands of applicants',
      icon: Star,
      date: '2026',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Problem Solver',
      description: 'Solved 200+ DSA problems on competitive programming platforms',
      icon: Trophy,
      date: '2023-2024',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Open Source Contributor',
      description: 'Active contributor to multiple open-source projects with merged pull requests',
      icon: Star,
      date: '2023-Present',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="achievements" className="py-20 relative">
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
              Achievements & <span className="text-gradient">Milestones</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Recognitions and accomplishments in my journey
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-border p-8 rounded-xl hover:border-primary-500/50 transition group"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${achievement.color} flex items-center justify-center group-hover:scale-110 transition`}>
                    <achievement.icon size={28} className="text-gray-900 dark:text-white" />
                  </div>
                  <span className="px-3 py-1 bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs rounded-full">
                    {achievement.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {achievement.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {achievement.description}
                </p>

                {/* Animated line */}
                <motion.div
                  className="mt-4 h-1 bg-gradient-to-r from-primary-500 to-transparent"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass-border p-8 rounded-xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">By The Numbers</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: '15+', label: 'Projects Delivered' },
                { number: '100+', label: 'DSA Problems Solved' },
                { number: '5+', label: 'Technologies Mastered' },
                { number: '2+', label: 'Years of Experience' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.number}
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
