
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  FileQuestion,
  ClipboardList,
  FileText,
  Users,
  Settings,
  GraduationCap
} from 'lucide-react'

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ]
  },
  {
    title: 'ACADEMICS',
    items: [
      { name: 'Courses', path: '/courses', icon: BookOpen },
      { name: 'Question Bank', path: '/questions', icon: FileQuestion },
      { name: 'Patterns & Blueprints', path: '/patterns', icon: ClipboardList },
      { name: 'Paper Generation', path: '/papers', icon: FileText },
    ]
  },
  {
    title: 'ADMINISTRATION',
    items: [
      { name: 'User Management', path: '/users', icon: Users },
      { name: 'Settings', path: '/settings', icon: Settings },
    ]
  }
]

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col">
      
      <div className="h-20 flex items-center px-6 gap-3 border-b border-gray-100">
        <div className="bg-teal-700 text-white p-2 rounded-lg">
          <GraduationCap size={24} />
        </div>
        <div>
          <h1 className="font-bold text-gray-800 text-lg">QPG System</h1>
          <p className="text-xs text-gray-500">Question Paper Management</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-7">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="text-xs font-semibold text-gray-400 tracking-wider px-3 mb-3">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-teal-50 text-teal-800 font-semibold'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`
                    }
                  >
                    <Icon size={19} />
                    {item.name}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">Question Paper Generator</p>
        <p className="text-xs text-gray-500 mt-1">Version 1.0</p>
      </div>

    </aside>
  )
}
