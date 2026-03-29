import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Bot, 
  Power, 
  MessageSquare, 
  Command, 
  Activity,
  Settings,
  Smartphone,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useStore } from '../store/useStore'
import { whatsappAPI } from '../services/api'

const quickCommands = [
  { cmd: '.help', desc: 'Show all commands' },
  { cmd: '.menu', desc: 'Open command menu' },
  { cmd: '.ai', desc: 'Ask AI anything' },
  { cmd: '.sticker', desc: 'Create sticker' },
  { cmd: '.tagall', desc: 'Tag all members' },
  { cmd: '.vv', desc: 'Unlock view-once' },
]

const stats = [
  { label: 'Messages Sent', value: '1,234', icon: MessageSquare, color: 'text-blue-400' },
  { label: 'Commands Used', value: '567', icon: Command, color: 'text-purple-400' },
  { label: 'Uptime', value: '99.9%', icon: Activity, color: 'text-emerald-400' },
  { label: 'Response Time', value: '45ms', icon: Clock, color: 'text-yellow-400' },
]

export default function Dashboard() {
  const [autoReply, setAutoReply] = useState(false)
  const [loading, setLoading] = useState(false)
  const { connectionStatus, pairingCode, session } = useStore()

  const toggleAutoReply = async () => {
    setLoading(true)
    try {
      await whatsappAPI.updateSettings({ autoReply: !autoReply })
      setAutoReply(!autoReply)
      toast.success(`Auto-reply ${!autoReply ? 'enabled' : 'disabled'}`)
    } catch (error) {
      toast.error('Failed to update settings')
    } finally {
      setLoading(false)
    }
  }

  const copyCommand = (cmd) => {
    navigator.clipboard.writeText(cmd)
    toast.success(`Copied ${cmd}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-dark-600">Manage your WhatsApp bot</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            connectionStatus === 'connected' 
              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
          }`}>
            {connectionStatus === 'connected' ? (
              <><CheckCircle className="w-4 h-4" /> Connected</>
            ) : (
              <><Clock className="w-4 h-4" /> Connecting</>
            )}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-dark-900 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <p className="text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-dark-600 text-sm">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Connection Status */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 card"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
              <Smartphone className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Connection Status</h3>
              <p className="text-dark-600 text-sm">WhatsApp Web Session</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-dark-900/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  connectionStatus === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-yellow-500'
                }`} />
                <span className="font-medium">Session Status</span>
              </div>
              <span className={`text-sm ${
                connectionStatus === 'connected' ? 'text-emerald-400' : 'text-yellow-400'
              }`}>
                {connectionStatus === 'connected' ? 'Active' : 'Connecting...'}
              </span>
            </div>

            {pairingCode && (
              <div className="p-4 bg-dark-900/50 rounded-xl">
                <p className="text-sm text-dark-600 mb-2">Pairing Code</p>
                <div className="flex items-center gap-3">
                  <code className="flex-1 p-3 bg-dark-800 rounded-lg font-mono text-primary-400">
                    {pairingCode}
                  </code>
                  <button className="btn-secondary">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button className="flex-1 btn-primary flex items-center justify-center gap-2">
                <Power className="w-5 h-5" />
                Reconnect
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </button>
            </div>
          </div>
        </motion.div>

        {/* Auto-Reply Toggle */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Bot className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">AI Auto-Reply</h3>
              <p className="text-dark-600 text-sm">Powered by DeepSeek</p>
            </div>
          </div>

          <p className="text-dark-600 mb-6">
            Let AI respond to messages when you're unavailable. Smart, contextual replies.
          </p>

          <button
            onClick={toggleAutoReply}
            disabled={loading}
            className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              autoReply
                ? 'bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/50'
                : 'bg-dark-700 text-dark-600 border-2 border-dark-600'
            }`}
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : autoReply ? (
              <><CheckCircle className="w-5 h-5" /> Enabled</>
            ) : (
              <><XCircle className="w-5 h-5" /> Disabled</>
            )}
          </button>

          <div className="mt-4 p-4 bg-dark-900/50 rounded-xl">
            <p className="text-xs text-dark-600">
              <strong>Tip:</strong> Use <code className="text-primary-400">.autoreply</code> in WhatsApp to toggle manually
            </p>
          </div>
        </motion.div>
      </div>

      {/* Quick Commands */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h3 className="text-lg font-semibold mb-4">Quick Commands</h3>
        <p className="text-dark-600 mb-6">Click to copy popular commands</p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickCommands.map((item, idx) => (
            <button
              key={item.cmd}
              onClick={() => copyCommand(item.cmd)}
              className="group p-4 bg-dark-800 hover:bg-dark-700 rounded-xl border border-dark-700 hover:border-primary-500/50 transition-all duration-300 text-left"
            >
              <code className="text-primary-400 font-mono text-sm group-hover:text-primary-300">
                {item.cmd}
              </code>
              <p className="text-dark-600 text-xs mt-1 group-hover:text-dark-500">
                {item.desc}
              </p>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
