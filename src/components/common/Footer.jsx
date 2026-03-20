import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { label: 'GitHub', icon: Github, href: 'https://github.com/shreya-jain12' },
    { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/shreya-jain-725745303/' },
    { label: 'Email', icon: Mail, href: 'mailto:shreyajain5903@gmail.com' },
  ]

  return (
    <footer className="border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mb-4">
              <span className="text-gray-900 dark:text-white font-bold">SJ</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Shreya Jain</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Building scalable software solutions with modern technologies.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-500 dark:text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-primary-400 transition">About</a></li>
              <li><a href="#skills" className="hover:text-primary-400 transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-primary-400 transition">Projects</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition">Contact</a></li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-primary-500/20 transition"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <link.icon size={18} className="text-primary-400" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 dark:text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Shreya Jain. All rights reserved.</p>
          <p>Designed with <span className="text-accent-500">♥</span> and built with React, Framer Motion & Tailwind CSS</p>
        </motion.div>
      </div>
    </footer>
  )
}
