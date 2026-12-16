
import { useEffect, useState } from 'react'
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CreditCard,
  ShieldAlert,
  Activity,
  Settings,
  Search,
  Bell,
  Database,
  Lock,
  CheckCircle,
  Clock,
} from 'lucide-react'
import './App.css'

function App() {
  const [stats, setStats] = useState({
    total_users: 0,
    active_lessons: 0,
    database_status: 'Loading...',
  })

  const [alerts, setAlerts] = useState([])
  const [alertError, setAlertError] = useState('')

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/dashboard/stats')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data')
        }
        return response.json()
      })
      .then(data => setStats(data))
      .catch(error => {
        console.error('Dashboard API error:', error)
        setStats({
          total_users: 0,
          active_lessons: 0,
          database_status: 'Offline',
        })
      })
  }, [])

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/security/alerts')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch security alerts')
        }
        return response.json()
      })
      .then(data => {
        setAlerts(data.alerts || [])
        setAlertError('')
      })
      .catch(error => {
        console.error('Security alerts API error:', error)
        setAlertError('Unable to load security alerts.')
      })
  }, [])

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Users', icon: Users },
    { name: 'Students', icon: GraduationCap },
    { name: 'Tutors', icon: BookOpen },
    { name: 'Lessons', icon: BookOpen },
    { name: 'Payments', icon: CreditCard },
    { name: 'Security Alerts', icon: ShieldAlert },
    { name: 'Activity Logs', icon: Activity },
  ]

  const statsCards = [
    {
      title: 'Total Users',
      value: stats.total_users,
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Active Lessons',
      value: stats.active_lessons,
      icon: BookOpen,
      color: 'purple',
    },
    {
      title: 'Security Alerts',
      value: alerts.length,
      icon: ShieldAlert,
      color: 'red',
    },
    {
      title: 'Database Status',
      value: stats.database_status,
      icon: Database,
      color: 'green',
    },
  ]

  const colors = {
    blue: 'bg-blue-100 text-blue-600',
    purple: 'bg-purple-100 text-purple-600',
    red: 'bg-red-100 text-red-600',
    green: 'bg-green-100 text-green-600',
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">

      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-500 p-2">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h1 className="text-lg font-bold">Edu Sentinel</h1>
            <p className="text-xs text-slate-400">
              Database IDS Platform
            </p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                  item.active
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-5">
          <button className="flex items-center gap-3 px-4 py-3 text-sm text-slate-300">
            <Settings size={19} />
            Settings
          </button>
        </div>

        <div className="mt-8 rounded-xl bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="text-sm font-medium">
              System Monitoring
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-400">
            Security monitoring dashboard
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">
              Online Tutoring Platform
            </p>

            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Security Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 bg-white p-3">
              <Search size={19} />
            </button>

            <button className="relative rounded-xl border border-slate-200 bg-white p-3">
              <Bell size={19} />

              {alerts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                  {alerts.length}
                </span>
              )}
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              A
            </div>
          </div>
        </header>

        <section className="mb-8 rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-6 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-indigo-100">
                Welcome back, Admin
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Your Database Security Overview
              </h3>

              <p className="mt-2 text-sm text-indigo-100">
                Monitor users, database activity and suspicious behaviour.
              </p>
            </div>

            <ShieldCheck size={65} className="opacity-80" />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statsCards.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-2xl font-bold">
                      {stat.value}
                    </h3>
                  </div>

                  <div className={`rounded-xl p-3 ${colors[stat.color]}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            )
          })}
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                Security Status
              </h3>

              <ShieldCheck className="text-indigo-500" />
            </div>

            <div className={`mt-6 flex items-center gap-4 rounded-xl p-5 ${
              alerts.length > 0
                ? 'bg-red-50'
                : 'bg-green-50'
            }`}>
              {alerts.length > 0 ? (
                <ShieldAlert size={35} className="text-red-600" />
              ) : (
                <CheckCircle size={35} className="text-green-600" />
              )}

              <div>
                <p className={`font-semibold ${
                  alerts.length > 0
                    ? 'text-red-800'
                    : 'text-green-800'
                }`}>
                  {alerts.length > 0
                    ? 'Security Alerts Detected'
                    : 'No Security Alerts'}
                </p>

                <p className={`text-sm ${
                  alerts.length > 0
                    ? 'text-red-700'
                    : 'text-green-700'
                }`}>
                  {alerts.length} recorded security alert(s).
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">
                  SQL Injection Detection
                </span>

                <span className="font-medium text-green-600">
                  Implemented
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Brute Force Detection
                </span>

                <span className="font-medium text-green-600">
                  Implemented
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">
                  Access Monitoring
                </span>

                <span className="font-medium text-green-600">
                  Basic detection
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                Recent Activity
              </h3>

              <Clock className="text-indigo-500" />
            </div>

            <div className="mt-6 space-y-5">

              <div className="flex gap-3">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                  <Lock size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Authentication module ready
                  </p>

                  <p className="text-xs text-slate-500">
                    Authentication setup completed
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
                  <Database size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    PostgreSQL database created
                  </p>

                  <p className="text-xs text-slate-500">
                    Database configuration completed
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="rounded-lg bg-green-100 p-2 text-green-600">
                  <CheckCircle size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    Security alerts API connected
                  </p>

                  <p className="text-xs text-slate-500">
                    SQLite alert retrieval enabled
                  </p>
                </div>
              </div>

            </div>
          </div>

        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Security Alerts
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Alerts retrieved from the SQLite database
              </p>
            </div>

            <ShieldAlert className="text-red-500" size={25} />
          </div>

          {alertError ? (
            <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {alertError}
            </p>
          ) : alerts.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
              No security alerts recorded.
            </p>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.alert_id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {alert.alert_type}
                      </h4>

                      <p className="mt-1 text-sm text-slate-600">
                        {alert.description}
                      </p>
                    </div>

                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      alert.severity?.toLowerCase() === 'high'
                        ? 'bg-red-100 text-red-700'
                        : alert.severity?.toLowerCase() === 'medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-blue-100 text-blue-700'
                    }`}>
                      {alert.severity}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
                    <span>
                      User: {alert.username || 'Unknown'}
                    </span>

                    <span>
                      IP: {alert.ip_address || 'Unknown'}
                    </span>

                    <span>
                      {alert.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-8 border-t border-slate-200 pt-5 text-center text-xs text-slate-500">
          Edu Sentinel · Keeping Education Data Safe
        </footer>

      </main>
    </div>
  )
}

export default App
