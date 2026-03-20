import { motion } from 'framer-motion'
import { Code, Zap, Target } from 'lucide-react'
import profileImg from '../../assets/16.jpeg'
import galleryImg2 from '../../assets/4.jpeg'
import galleryImg3 from '../../assets/5.jpeg'
import galleryImg4 from '../../assets/9.jpeg'

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const stats = [
    { label: 'Projects Completed', value: '15+', icon: Code },
    { label: 'Years of Experience', value: '2+', icon: Zap },
    { label: 'Problems Solved', value: '100+', icon: Target },
  ]

  return (
    <section id="about" className="py-20 relative">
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
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Passionate about building scalable software solutions and exploring modern technologies
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left - Profile Card */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <div className="glass-border p-8 rounded-xl">
                <div className="aspect-square rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
                  <img
                    src={profileImg}
                    alt="Shreya Jain"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Shreya Jain</h3>
                <p className="text-primary-400 font-semibold mb-4">Software Engineer</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  Computer Science & Engineering student with a passion for full-stack development and solving complex problems using modern technologies.
                </p>
              </div>

              {/* Decorative elements */}
              <motion.div
                className="absolute -top-6 -right-6 w-20 h-20 border border-primary-500/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>

            {/* Right - About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">My Journey</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  I&apos;m on a journey to master full-stack development and create meaningful digital experiences. With a strong foundation in computer science fundamentals and hands-on experience with modern web technologies, I&apos;m building products that matter.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Zap size={20} className="text-primary-400" />
                  What I Do
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">→</span>
                    <span>Build full-stack web applications with React, Node.js, and MongoDB</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">→</span>
                    <span>Create responsive, accessible UI with Tailwind CSS and modern frameworks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">→</span>
                    <span>Develop ML models and data-driven solutions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary-400 mt-1">→</span>
                    <span>Collaborate with teams to bring ideas to life</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid sm:grid-cols-3 gap-6 mt-16"
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                className="glass-border p-6 rounded-lg text-center hover:glass-border group transition"
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-center mb-4">
                  <stat.icon size={32} className="text-primary-400 group-hover:scale-110 transition" />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{stat.value}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Photo Gallery */}
          <motion.div variants={itemVariants} className="mt-20">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Moments & Memories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { src: profileImg, alt: 'Professional Portrait 1' },
                { src: galleryImg2, alt: 'Gallery Shot 2' },
                { src: galleryImg3, alt: 'Gallery Shot 3' },
                { src: galleryImg4, alt: 'Gallery Shot 4' },
              ].map((img, idx) => (
                <motion.div
                  key={idx}
                  className="relative rounded-lg overflow-hidden card-hover aspect-square"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
