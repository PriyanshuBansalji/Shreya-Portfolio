import { motion } from 'framer-motion'
import { Award, Cloud, Bot, Code, Binary } from 'lucide-react'

export default function Certifications() {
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

  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2024',
      description: 'Demonstrated knowledge of AWS services and cloud architecture',
      credentialId: 'CC-XXXXX',
      verifyUrl: '#',
      icon: <Cloud size={40} className="text-primary-400" />,
    },
    {
      title: 'AWS Certified Machine Learning Engineer Associate',
      issuer: 'Amazon Web Services',
      date: '2024',
      description: 'Expertise in ML services on AWS platform',
      credentialId: 'ML-XXXXX',
      verifyUrl: '#',
      icon: <Bot size={40} className="text-emerald-400" />,
    },
    {
      title: 'Full Stack Web Development Specialization',
      issuer: 'Coursera',
      date: '2023',
      description: 'Comprehensive training in MERN stack development',
      credentialId: 'FSWD-XXXXX',
      verifyUrl: '#',
      icon: <Code size={40} className="text-blue-400" />,
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'InterviewBit',
      date: '2023',
      description: 'Mastered DSA concepts for competitive programming',
      credentialId: 'DSA-XXXXX',
      verifyUrl: '#',
      icon: <Binary size={40} className="text-orange-400" />,
    },
  ]

  return (
    <section id="certifications" className="py-20 relative">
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
              Certifications & <span className="text-gradient">Credentials</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Professional certifications and verified credentials
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-border p-6 rounded-xl hover:border-primary-500/50 transition group relative overflow-hidden"
                whileHover={{ y: -5 }}
              >
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-secondary-500/0 opacity-0 group-hover:opacity-20 transition"
                  initial={false}
                  whileHover={{ opacity: 0.2 }}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{cert.icon}</div>
                    <Award size={20} className="text-primary-400" />
                  </div>

                  {/* Title and Issuer */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-primary-400 font-semibold text-sm mb-2">
                    {cert.issuer}
                  </p>

                  {/* Description */}
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                    {cert.description}
                  </p>

                  {/* Details */}
                  <div className="bg-white/5 rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-500 dark:text-gray-400 text-sm">Credential ID:</span>
                      <span className="text-gray-900 dark:text-white font-mono text-sm">{cert.credentialId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 dark:text-gray-400 text-sm">Issued:</span>
                      <span className="text-gray-900 dark:text-white font-semibold text-sm">{cert.date}</span>
                    </div>
                  </div>

                  {/* Verify Button */}
                  <motion.a
                    href={cert.verifyUrl}
                    className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-semibold text-sm transition"
                    whileHover={{ x: 5 }}
                  >
                    Verify Credential →
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            variants={itemVariants}
            className="mt-12 text-center max-w-2xl mx-auto glass-border p-8 rounded-xl"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Actively Learning</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              I&apos;m continuously expanding my skills and pursuing additional certifications in emerging technologies. Currently exploring advanced cloud architecture, Kubernetes, and DevOps practices.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Kubernetes', 'Docker', 'CI/CD', 'Advanced AWS', 'GraphQL'].map((skill, idx) => (
                <motion.span
                  key={idx}
                  className="px-4 py-2 bg-primary-500/10 border border-primary-500/30 text-primary-400 rounded-full text-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
