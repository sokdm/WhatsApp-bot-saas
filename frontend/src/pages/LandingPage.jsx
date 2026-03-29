import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Bot, 
  Zap, 
  Shield, 
  Globe, 
  MessageSquare, 
  Command,
  ChevronRight,
  Star,
  Users,
  Activity
} from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI-Powered',
    desc: 'Smart auto-replies with DeepSeek AI integration'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Instant responses with optimized performance'
  },
  {
    icon: Shield,
    title: 'Secure',
    desc: 'End-to-end encryption for all your data'
  },
  {
    icon: Globe,
    title: 'Multi-Server',
    desc: 'Deploy across multiple servers globally'
  },
  {
    icon: MessageSquare,
    title: '160+ Commands',
    desc: 'Huge collection of useful bot commands'
  },
  {
    icon: Command,
    title: 'Easy Setup',
    desc: 'Connect in seconds with pairing code'
  }
]

const stats = [
  { label: 'Active Users', value: '10K+', icon: Users },
  { label: 'Commands Used', value: '1M+', icon: Command },
  { label: 'Uptime', value: '99.9%', icon: Activity },
  { label: 'Rating', value: '4.9', icon: Star },
]

function FloatingElement({ delay = 0, children }) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 6, repeat: Infinity, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-dark-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark-900/80 backdrop-blur-xl border-b border-dark-700' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">BotSaaS</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-dark-600 hover:text-white transition-colors">Features</a>
            <a href="#stats" className="text-dark-600 hover:text-white transition-colors">Stats</a>
            <Link to="/get-started" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                <span>Now with 160+ Commands</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Power Up Your{' '}
                <span className="gradient-text">WhatsApp</span>
                {' '}with AI
              </h1>
              
              <p className="text-xl text-dark-600 mb-8 max-w-lg">
                The ultimate WhatsApp bot platform with AI auto-replies, 
                160+ commands, and seamless multi-server management.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/get-started" className="btn-primary flex items-center gap-2 text-lg">
                  Get Started Free
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <button className="btn-secondary flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  View Demo
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <FloatingElement>
                <div className="glass-strong rounded-3xl p-6 max-w-md mx-auto">
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-dark-700">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-auto text-xs text-dark-600">Bot Console</span>
                  </div>
                  
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-2 text-primary-400">
                      <span className="text-dark-600">$</span>
                      <span>connecting to whatsapp...</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <span className="text-dark-600">✓</span>
                      <span>session established</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-dark-600">$</span>
                      <span className="text-white">pairing code: 123-456</span>
                    </div>
                    <div className="flex items-center gap-2 text-primary-400">
                      <span className="text-dark-600">$</span>
                      <span className="animate-pulse">_</span>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-dark-900/50 rounded-xl border border-dark-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-emerald-500" />
                      <div>
                        <p className="font-medium">Bot Status</p>
                        <p className="text-xs text-emerald-400 flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          Online
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="p-2 bg-dark-800 rounded-lg">
                        <p className="text-primary-400 font-bold">160+</p>
                        <p className="text-dark-600">Commands</p>
                      </div>
                      <div className="p-2 bg-dark-800 rounded-lg">
                        <p className="text-primary-400 font-bold">AI</p>
                        <p className="text-dark-600">Powered</p>
                      </div>
                      <div className="p-2 bg-dark-800 rounded-lg">
                        <p className="text-primary-400 font-bold">24/7</p>
                        <p className="text-dark-600">Uptime</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FloatingElement>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-6 border-y border-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <Icon className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                  <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                  <p className="text-dark-600">{stat.label}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
            <p className="text-dark-600 max-w-2xl mx-auto">
              Everything you need to supercharge your WhatsApp experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="card group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-dark-600">{feature.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-emerald-500/10" />
            
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-dark-600 mb-8 max-w-lg mx-auto">
                Join thousands of users already using BotSaaS to power their WhatsApp experience.
              </p>
              <Link to="/get-started" className="btn-primary inline-flex items-center gap-2 text-lg">
                Start Free Trial
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">BotSaaS</span>
          </div>
          <p className="text-dark-600 text-sm">
            © 2024 BotSaaS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
