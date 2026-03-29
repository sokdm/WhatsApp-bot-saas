import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function Layout({ admin = false }) {
  return (
    <div className="min-h-screen bg-dark-900 flex">
      <Sidebar admin={admin} />
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header admin={admin} />
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
