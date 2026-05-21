import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, Lock, Zap, BarChart3, Users, Eye } from 'lucide-react'

const LandingPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true }
  }

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }

  const features = [
    { icon: Zap, title: 'Fast Predictions', desc: 'Predict customer churn in seconds' },
    { icon: Eye, title: 'Clear Insights', desc: 'Understand exactly why customers churn' },
    { icon: Users, title: 'Multi-User', desc: 'Collaborate with your team securely' },
    { icon: BarChart3, title: 'Smart Analytics', desc: 'Business-focused dashboards & reports' },
    { icon: Lock, title: 'Secure', desc: 'Enterprise-grade encryption & privacy' },
    { icon: Check, title: 'Human-Validated', desc: 'Review predictions before action' }
  ]

  return (
    <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 min-h-screen text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/30 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            RetainAI
          </h1>
          <div className="flex gap-4">
            <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
              Sign In
            </Link>
            <Link to="/register" className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl font-bold mb-6 leading-tight"
          >
            Predict Churn.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Retain Customers.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto"
          >
            AI-powered churn prediction system with explainable insights. Make smarter retention decisions with human validation and confidence scores.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/register"
              className="px-8 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 inline-block"
            >
              Get Started Free
            </Link>
            <a
              href="#features"
              className="px-8 py-3 border border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.h3
            {...fadeInUp}
            className="text-4xl font-bold text-center mb-16"
          >
            Powerful Features
          </motion.h3>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-6 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 hover:border-blue-400/50 transition-all group"
              >
                <feature.icon className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
                <p className="text-slate-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.h3
            {...fadeInUp}
            className="text-4xl font-bold text-center mb-16"
          >
            How It Works
          </motion.h3>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {[
              { num: '1', title: 'Upload Data', desc: 'Upload your customer CSV file. We validate and analyze data quality automatically.' },
              { num: '2', title: 'Analyze', desc: 'Our ML model predicts churn risk and explains key factors influencing each prediction.' },
              { num: '3', title: 'Review', desc: 'Examine predictions with confidence scores. Validate and correct predictions as needed.' },
              { num: '4', title: 'Act', desc: 'Export results and take retention actions with confidence—no surprises.' }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="flex gap-6 items-start"
              >
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 font-bold text-lg">
                  {step.num}
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
                  <p className="text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3
            {...fadeInUp}
            className="text-4xl font-bold mb-8"
          >
            🔒 Privacy & Security
          </motion.h3>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: '🔐', title: 'Encrypted', desc: 'All data encrypted in transit and at rest' },
              { icon: '🛡️', title: 'Secure Auth', desc: 'Multi-user authentication with JWT tokens' },
              { icon: '👁️', title: 'Private', desc: 'Your data stays yours. Never shared or sold.' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h3
            {...fadeInUp}
            className="text-3xl font-bold mb-6"
          >
            Ready to reduce churn?
          </motion.h3>
          <motion.p
            {...fadeInUp}
            className="text-lg text-slate-300 mb-8"
          >
            Start with a free account. No credit card required.
          </motion.p>
          <motion.div
            {...fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/register"
              className="px-8 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 inline-block"
            >
              Sign Up Free
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 border border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-all inline-block"
            >
              Already Have an Account?
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">RetainAI</h3>
              <p className="text-slate-400 text-sm">AI-powered churn prediction for smart retention.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2026 RetainAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
