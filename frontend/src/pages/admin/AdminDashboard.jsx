import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Server, 
  Activity, 
  AlertTriangle,
  Power,
  Lock,
  Unlock,
  Search,
  Filter,
  MoreVertical,
  CheckCircle,
  XCircle
} from 'lucide-react'
import toast from 'react-hot-toast'
import { adminAPI } from '../../services/api'

const mockUsers = [
  { id: 1, name: 'John Doe', phone: '+1234567890', status: 'active', server: 'server-1', joined: '2024-01-15' },
  { id: 2, name: 'Jane Smith', phone: '+44123456789', status: 'inactive', server: 'server-2', joined: '2024-01-14' },
  { id: 3, name: 'Bob Wilson', phone: '+919876543210', status: 'active', server: 'server-1', joined: '2024-01-13' },
]

const mockSessions = [
  { id: 1, user: 'John Doe', phone: '+1234567890', status: 'connected', server: 'server-1', uptime: '2h 34m' },
  { id: 2, user: 'Bob Wilson', phone: '+919876543210', status: 'connected', server: 'server-1', uptime: '5h 12m' },
]

const servers = [
  { id: 'server-1', name: 'US East', status: 'online', users: 45, load: '45%' },
  { id: 'server-2', name: 'US West', status: 'online', users: 32, load: '32%' },
  { id: 'server-3', name: 'EU Central', status: 'locked', users: 0, load: '0%' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [users, setUsers] = useState(mockUsers)
  const [sessions, setSessions] = useState(mockSessions)
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState({})

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await adminAPI.getDashboard()
      // Update with real data when available
    } catch (error) {
      console.error('Failed to fetch dashboard data')
    }
  }

  const stopSession = async (sessionId) => {
    setLoading({ ...loading, [sessionId]: true })
    try {
      await adminAPI.stopSession({ sessionId })
      setSessions(sessions.filter(s => s.id !== sessionId))
      toast.success('Session stopped successfully')
    } catch (error) {
      toast.error('Failed to stop session')
    } finally {
      setLoading({ ...loading, [sessionId]: false })
    }
  }

  const toggleServerLock = async (serverId, currentStatus) => {
    const action = currentStatus === 'locked' ? 'unlock' : 'lock'
    try {
      if (action === 'lock') {
        await adminAPI.lockServer({ serverId, reason: 'Maintenance' })
      } else {
        await adminAPI.unlockServer({ serverId })
      }
      toast.success(`Server ${action}ed successfully`)
    } catch (error) {
      toast.error(`Failed to ${action} server`)
    }
  }

  const stats = [
    { label: 'Total Users', value: users.length, icon: Users, color: 'bg-blue-500' },
    { label: 'Active Sessions', value: sessions.length, icon: Activity, color: 'bg-emerald-500' },
    { label: 'Servers Online', value: servers.filter(s => s.status === 'online').length, icon: Server, color: 'bg-purple-500' },
    { label: 'Alerts', value: 0, icon: AlertTriangle, color: 'bg-yellow-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-dark-600">System overview and management</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium border border-emerald-500/20">
            <CheckCircle className="w-4 h-4" />
            System Operational
          </span>
        </div>
      </div>

      {/* Stats */}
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
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl ${stat.color} bg-opacity-20`}>
                  <Icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
              <p className="text-3xl font-bold mt-4">{stat.value}</p>
              <p className="text-dark-600 text-sm">{stat.label}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-dark-700">
        {['overview', 'users', 'sessions', 'servers'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium capitalize transition-all ${
              activeTab === tab
                ? 'text-primary-400 border-b-2 border-primary-500'
                : 'text-dark-600 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
              <div className="space-y-3">
                {users.slice(0, 5).map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 bg-dark-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-sm font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-dark-600">{user.phone}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-dark-700 text-dark-600'
                    }`}>
                      {user.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Active Sessions</h3>
              <div className="space-y-3">
                {sessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-3 bg-dark-800 rounded-lg">
                    <div>
                      <p className="font-medium">{session.user}</p>
                      <p className="text-xs text-dark-600">{session.server} • {session.uptime}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <button 
                        onClick={() => stopSession(session.id)}
                        disabled={loading[session.id]}
                        className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
                      >
                        <Power className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-600" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-12"
                />
              </div>
              <button className="btn-secondary flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-dark-600 border-b border-dark-700">
                    <th className="pb-4 font-medium">User</th>
                    <th className="pb-4 font-medium">Phone</th>
                    <th className="pb-4 font-medium">Server</th>
                    <th className="pb-4 font-medium">Status</th>
                    <th className="pb-4 font-medium">Joined</th>
                    <th className="pb-4 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-700">
                  {users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.phone.includes(searchQuery)).map((user) => (
                    <tr key={user.id} className="group">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-sm font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-dark-600">{user.phone}</td>
                      <td className="py-4 text-dark-600">{user.server}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-dark-700 text-dark-600'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 text-dark-600">{user.joined}</td>
                      <td className="py-4">
                        <button className="p-2 hover:bg-dark-700 rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'sessions' && (
          <div className="card">
            <h3 className="text-lg font-semibold mb-6">Active Sessions</h3>
            <div className="space-y-4">
              {sessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 bg-dark-800 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <Activity className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium">{session.user}</p>
                      <p className="text-sm text-dark-600">{session.phone} • {session.server}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-emerald-400">Connected</p>
                      <p className="text-xs text-dark-600">Uptime: {session.uptime}</p>
                    </div>
                    <button
                      onClick={() => stopSession(session.id)}
                      disabled={loading[session.id]}
                      className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors flex items-center gap-2"
                    >
                      {loading[session.id] ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <><Power className="w-4 h-4" /> Stop</>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'servers' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servers.map((server) => (
              <motion.div
                key={server.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      server.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'
                    }`} />
                    <h3 className="font-semibold">{server.name}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    server.status === 'online' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}>
                    {server.status}
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-600">Active Users</span>
                    <span className="font-medium">{server.users}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-600">Server Load</span>
                    <span className="font-medium">{server.load}</span>
                  </div>
                  <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary-500 to-emerald-500 transition-all duration-500"
                      style={{ width: server.load }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => toggleServerLock(server.id, server.status)}
                  className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                    server.status === 'locked'
                      ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                      : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                  }`}
                >
                  {server.status === 'locked' ? (
                    <><Unlock className="w-4 h-4" /> Unlock Server</>
                  ) : (
                    <><Lock className="w-4 h-4" /> Lock Server</>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
