
import {
  BookOpen,
  FileQuestion,
  FileText,
  Users,
  ArrowUpRight,
  Clock
} from 'lucide-react'

const statistics = [
  {
    title: 'Total Courses',
    value: '12',
    icon: BookOpen,
    color: 'bg-blue-50 text-blue-700',
  },
  {
    title: 'Question Bank',
    value: '248',
    icon: FileQuestion,
    color: 'bg-teal-50 text-teal-700',
  },
  {
    title: 'Papers Generated',
    value: '36',
    icon: FileText,
    color: 'bg-purple-50 text-purple-700',
  },
  {
    title: 'Faculty Members',
    value: '18',
    icon: Users,
    color: 'bg-orange-50 text-orange-700',
  },
]

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Here's an overview of your examination management system.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statistics.map((stat) => {
          const Icon = stat.icon

          return (
            <div key={stat.title} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <h2 className="text-3xl font-bold text-gray-800 mt-3">
                    {stat.value}
                  </h2>
                </div>

                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <div className="flex items-center gap-1 mt-5 text-xs text-gray-400">
                <ArrowUpRight size={14} />
                Sample dashboard data
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        <div className="xl:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 text-lg">
            Recent Activity
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Latest actions across the system.
          </p>

          <div className="mt-8 text-center py-10">
            <Clock size={32} className="mx-auto text-gray-300" />
            <p className="text-sm text-gray-500 mt-3">
              No recent activity to display.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="font-semibold text-gray-800 text-lg">
            Quick Actions
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Frequently used functions.
          </p>

          <div className="mt-6 space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm text-gray-700">
              + Add a Question
            </button>

            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm text-gray-700">
              + Generate Paper
            </button>

            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-sm text-gray-700">
              + Manage Courses
            </button>
          </div>
        </div>

      </div>

    </div>
  )
}
