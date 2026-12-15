
import { Bell, Search } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">

      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Question Paper Generator
        </h2>
        <p className="text-sm text-gray-500">
          Examination Management System
        </p>
      </div>

      <div className="flex items-center gap-6">

        <button className="text-gray-500 hover:text-gray-800">
          <Search size={20} />
        </button>

        <button className="relative text-gray-500 hover:text-gray-800">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-3 border-l pl-6 border-gray-200">
          <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-semibold">
            U
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800">User</p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>

      </div>
    </header>
  )
}
