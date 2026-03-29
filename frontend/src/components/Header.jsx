import { Menu, Bell, User } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function Header({ admin }) {
  const { toggleSidebar, user, admin: adminData } = useStore()
  const data = admin ? adminData : user

  return (
    <header className="h-16 border-b border-dark-700 bg-dark-800/50 backdrop-blur-xl flex items-center justify-between px-6">
      <button 
        onClick={toggleSidebar}
        className="lg:hidden p-2 hover:bg-dark-700 rounded-lg transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-4 ml-auto">
        <button className="relative p-2 hover:bg-dark-700 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-dark-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full" />
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-dark-700">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="font-medium text-sm">{data?.name || data?.username || 'User'}</p>
            <p className="text-xs text-dark-600">{admin ? 'Administrator' : 'Active'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
