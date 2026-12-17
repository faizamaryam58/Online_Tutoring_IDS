
import LandingPage from './LandingPage'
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
  CheckCircle,
  ArrowLeft,
  RefreshCw,
  Menu,
  X,
  AlertTriangle,
} from 'lucide-react'
import './App.css'

const API = 'http://127.0.0.1:5000'

const menuGroups = [
  {
    label: 'MAIN WORKSPACE',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'PLATFORM DATA',
    items: [
      { name: 'Users', icon: Users },
      { name: 'Students', icon: GraduationCap },
      { name: 'Tutors', icon: BookOpen },
      { name: 'Lessons', icon: BookOpen },
      { name: 'Payments', icon: CreditCard },
    ],
  },
  {
    label: 'SECURITY OPERATIONS',
    items: [
      { name: 'Security Alerts', icon: ShieldAlert },
      { name: 'Activity Logs', icon: Activity },
    ],
  },
  {
    label: 'CONFIGURATION',
    items: [
      { name: 'Settings', icon: Settings },
    ],
  },
]

const mono = "'JetBrains Mono', 'IBM Plex Mono', monospace"

const panel = 'border border-[#1F2A3C] bg-[#111827] rounded-[7px]'
const muted = 'text-[#64748B]'
const cyan = 'text-[#22D3EE]'

function App() {
  const [showDashboard, setShowDashboard] = useState(
    () => window.history.state?.page === 'dashboard'
  )

  const [activePage, setActivePage] = useState('Dashboard')
  const [mobileMenu, setMobileMenu] = useState(false)

  const [stats, setStats] = useState({
    total_users: 0,
    active_lessons: 0,
    database_status: 'Loading...',
  })

  const [alerts, setAlerts] = useState([])
  const [alertError, setAlertError] = useState('')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const [pageData, setPageData] = useState([])
  const [pageLoading, setPageLoading] = useState(false)
  const [pageError, setPageError] = useState('')

  // Browser navigation
  useEffect(() => {
    const handlePopState = (event) => {
      setShowDashboard(event.state?.page === 'dashboard')
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const openDashboard = () => {
    if (!showDashboard) {
      window.history.pushState({ page: 'dashboard' }, '', '#dashboard')
      setShowDashboard(true)
    }
  }

  const openLandingPage = () => {
    if (showDashboard) {
      window.history.back()
    }
  }

  // Dashboard statistics
  useEffect(() => {
    fetch(`${API}/api/dashboard/stats`)
      .then(response => {
        if (!response.ok) throw new Error('Dashboard API unavailable')
        return response.json()
      })
      .then(setStats)
      .catch(() => {
        setStats({
          total_users: 0,
          active_lessons: 0,
          database_status: 'Offline',
        })
      })
  }, [])

  // Security alerts auto-refresh
  useEffect(() => {
    const fetchAlerts = () => {
      fetch(`${API}/api/security/alerts`)
        .then(response => {
          if (!response.ok) throw new Error('Alerts API unavailable')
          return response.json()
        })
        .then(data => {
          setAlerts(
            (data.alerts || []).sort(
              (a, b) => b.alert_id - a.alert_id
            )
          )
          setAlertError('')
        })
        .catch(() => setAlertError('Unable to load security alerts.'))
    }

    fetchAlerts()
    const interval = setInterval(fetchAlerts, 5000)

    return () => clearInterval(interval)
  }, [])

  // Fetch database records
  useEffect(() => {
    const endpoints = {
      Users: '/api/users',
      Students: '/api/students',
      Tutors: '/api/tutors',
      Lessons: '/api/lessons',
      Payments: '/api/payments',
    }

    const endpoint = endpoints[activePage]

    if (!endpoint || !showDashboard) {
      setPageData([])
      setPageError('')
      return
    }

    let cancelled = false

    setPageLoading(true)
    setPageError('')
    setPageData([])

    fetch(`${API}${endpoint}`)
      .then(async response => {
        if (!response.ok) {
          throw new Error(`API not available (${response.status})`)
        }
        return response.json()
      })
      .then(data => {
        if (!cancelled) {
          const records = Array.isArray(data)
            ? data
            : data.users ||
              data.students ||
              data.tutors ||
              data.lessons ||
              data.payments ||
              data.data ||
              []

          setPageData(records)
        }
      })
      .catch(error => {
        if (!cancelled) setPageError(error.message)
      })
      .finally(() => {
        if (!cancelled) setPageLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [activePage, showDashboard])

  if (!showDashboard) {
    return <LandingPage onLogin={openDashboard} />
  }

  // Filter security alerts
  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity =
      severityFilter === 'All' ||
      alert.severity?.toLowerCase() === severityFilter.toLowerCase()

    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      !search ||
      alert.alert_type?.toLowerCase().includes(search) ||
      alert.username?.toLowerCase().includes(search) ||
      alert.ip_address?.toLowerCase().includes(search)

    return matchesSeverity && matchesSearch
  })

  const statsCards = [
    { title: 'Total Users', value: stats.total_users, icon: Users },
    { title: 'Active Lessons', value: stats.active_lessons, icon: BookOpen },
    { title: 'Security Alerts', value: alerts.length, icon: ShieldAlert },
    { title: 'Database Status', value: stats.database_status, icon: Database },
  ]

  const changePage = name => {
    setActivePage(name)
    setMobileMenu(false)
  }

  const getColumns = records => {
    if (!records.length) return []
    return Object.keys(records[0])
  }

  const titleDescription = {
    Dashboard: 'Monitor your tutoring platform security.',
    Users: 'Manage registered platform accounts.',
    Students: 'View student records and information.',
    Tutors: 'View tutor profiles and details.',
    Lessons: 'Monitor scheduled tutoring lessons.',
    Payments: 'Review payment records and statuses.',
    'Security Alerts': 'Monitor and investigate detected threats.',
    'Activity Logs': 'Review security monitoring activity.',
    Settings: 'Manage platform configuration.',
  }

  const smallLabel = 'text-[10px] uppercase tracking-[0.12em] text-[#64748B]'
  const monoText = { fontFamily: mono }

  // Security alerts section
  const renderAlerts = () => (
    <section className="space-y-5">
      <div className={`${panel} flex flex-wrap gap-3 p-3`}>
        <div className="flex min-w-[200px] flex-1 items-center gap-3 border border-[#1F2A3C] bg-[#0F1522] px-3">
          <Search size={16} className="text-[#64748B]" />
          <input
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search alerts..."
            className="w-full bg-transparent py-3 text-xs text-[#E2E8F0] outline-none placeholder:text-[#64748B]"
            style={monoText}
          />
        </div>

        <select
          value={severityFilter}
          onChange={e => setSeverityFilter(e.target.value)}
          className="border border-[#1F2A3C] bg-[#0F1522] px-4 py-3 text-xs text-[#E2E8F0] outline-none"
          style={monoText}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button
          onClick={() => {
            setSearchTerm('')
            setSeverityFilter('All')
          }}
          className="border border-[#1F2A3C] bg-[#172235] px-4 py-3 text-xs text-[#22D3EE] transition hover:border-[#22D3EE]"
          style={monoText}
        >
          Clear Filters
        </button>
      </div>

      {alertError && (
        <p className="border border-red-500/30 bg-red-500/5 p-4 text-xs text-red-300" style={monoText}>
          {alertError}
        </p>
      )}

      <div className="flex items-center justify-between">
        <p className={smallLabel} style={monoText}>
          DETECTED EVENTS / {filteredAlerts.length} RECORDS
        </p>
        <p className="text-[10px] text-[#64748B]" style={monoText}>
          AUTO REFRESH: 5 SEC
        </p>
      </div>

      {filteredAlerts.length === 0 ? (
        <EmptyState message="No matching security alerts found." />
      ) : (
        <div className="space-y-3">
          {filteredAlerts.map(alert => (
            <div
              key={alert.alert_id}
              className={`${panel} p-5 transition hover:border-[#33445E]`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <ShieldAlert size={16} className="shrink-0 text-[#22D3EE]" />
                    <h3 className="text-sm font-semibold text-[#E2E8F0]">
                      {alert.alert_type}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-[#94A3B8]" style={monoText}>
                    {alert.description}
                  </p>
                </div>

                <SeverityBadge severity={alert.severity} />
              </div>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#1F2A3C] pt-4 text-[10px] text-[#64748B]" style={monoText}>
                <span>USER: {alert.username || 'Unknown'}</span>
                <span>IP: {alert.ip_address || 'Unknown'}</span>
                <span>{alert.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )

  // Dashboard section
  const renderDashboard = () => (
    <>
      <section className={`${panel} mb-5 p-6 md:p-7`}>
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className={smallLabel} style={monoText}>
              ADMINISTRATOR / SECURITY WORKSPACE
            </p>

            <h2 className="mt-4 text-xl font-bold text-[#E2E8F0]">
              Your Security Overview
            </h2>

            <p className="mt-3 max-w-xl text-xs leading-6 text-[#64748B]" style={monoText}>
              Keep your online tutoring platform protected with continuous
              database security monitoring.
            </p>
          </div>

          <div className="border border-[#1F2A3C] bg-[#0F1522] p-3">
            <ShieldCheck size={25} strokeWidth={1.5} className="text-[#22D3EE]" />
          </div>
        </div>

        <button
          onClick={() => changePage('Security Alerts')}
          className="mt-6 flex items-center gap-2 border border-[#1F2A3C] bg-[#0E3A46] px-4 py-3 text-xs text-[#22D3EE] transition hover:border-[#22D3EE]"
          style={monoText}
        >
          <ShieldAlert size={15} />
          View Security Alerts
          <ArrowLeft size={13} className="rotate-180" />
        </button>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {statsCards.map(stat => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className={`${panel} p-5 transition hover:border-[#33445E]`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className={smallLabel} style={monoText}>
                  {stat.title}
                </p>
                <Icon size={17} strokeWidth={1.6} className="text-[#22D3EE]" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#E2E8F0]">
                {stat.value}
              </h3>

              <div className="mt-4 h-[2px] w-full bg-[#1F2A3C]">
                <div className="h-full w-1/3 bg-[#22D3EE]" />
              </div>
            </div>
          )
        })}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className={`${panel} p-5`}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#E2E8F0]">
              Security Status
            </h3>
            <span className={smallLabel} style={monoText}>LIVE STATUS</span>
          </div>

          <div className="mt-5 flex items-center gap-4 border border-[#1F2A3C] bg-[#0F1522] p-4">
            {alerts.length ? (
              <ShieldAlert size={26} className="shrink-0 text-red-400" />
            ) : (
              <CheckCircle size={26} className="shrink-0 text-[#10B981]" />
            )}

            <div>
              <p className="text-xs font-semibold text-[#E2E8F0]">
                {alerts.length ? 'Alerts Detected' : 'Monitoring Active'}
              </p>
              <p className="mt-1 text-[10px] text-[#64748B]" style={monoText}>
                {alerts.length} recorded security alerts
              </p>
            </div>

            <span className="ml-auto h-2 w-2 rounded-full bg-[#10B981]" />
          </div>

          <div className="mt-5 space-y-4">
            {[
              'SQL Injection Detection',
              'Brute Force Detection',
              'Unauthorized Access Detection',
              'Privilege Escalation Detection',
              'Statistical Anomaly Detection',
            ].map(name => (
              <div
                key={name}
                className="flex items-center justify-between gap-3 border-b border-[#1F2A3C] pb-3"
              >
                <span className="text-[11px] text-[#94A3B8]" style={monoText}>
                  {name}
                </span>
                <span className="flex items-center gap-2 text-[10px] text-[#10B981]" style={monoText}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  Enabled
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${panel} p-5`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-[#E2E8F0]">
              Recent Security Alerts
            </h3>

            <button
              onClick={() => changePage('Security Alerts')}
              className="text-[10px] text-[#22D3EE] hover:text-white"
              style={monoText}
            >
              VIEW ALL →
            </button>
          </div>

          <div className="mt-5 space-y-1">
            {alerts.slice(0, 4).map(alert => (
              <div
                key={alert.alert_id}
                className="flex items-start gap-3 border-b border-[#1F2A3C] py-4"
              >
                <div className="border border-[#1F2A3C] bg-[#0F1522] p-2 text-[#22D3EE]">
                  <AlertTriangle size={15} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#E2E8F0]">
                    {alert.alert_type}
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#64748B]" style={monoText}>
                    {alert.description}
                  </p>
                </div>

                <SeverityBadge severity={alert.severity} />
              </div>
            ))}

            {!alerts.length && (
              <p className="py-10 text-center text-xs text-[#64748B]" style={monoText}>
                NO SECURITY ALERTS RECORDED
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )

  // Database records section
  const renderDataPage = () => {
    if (pageLoading) {
      return (
        <div className={`${panel} flex items-center justify-center gap-3 p-12 text-xs text-[#22D3EE]`} style={monoText}>
          <RefreshCw className="animate-spin" size={17} />
          Loading {activePage.toLowerCase()}...
        </div>
      )
    }

    if (pageError) {
      return (
        <div className="border border-amber-500/30 bg-[#111827] p-6">
          <div className="flex items-center gap-3 text-amber-300">
            <AlertTriangle size={19} />
            <h3 className="text-sm font-semibold">Data endpoint not available</h3>
          </div>

          <p className="mt-3 text-xs leading-6 text-[#94A3B8]" style={monoText}>
            The {activePage} API could not be reached. Your database has not
            been changed. Please check the Flask server.
          </p>

          <p className="mt-3 text-[10px] text-[#64748B]" style={monoText}>
            DETAILS: {pageError}
          </p>
        </div>
      )
    }

    if (!pageData.length) {
      return (
        <EmptyState
          message={`No ${activePage.toLowerCase()} records returned by the API.`}
        />
      )
    }

    const columns = getColumns(pageData)

    return (
      <div className={`${panel} overflow-x-auto`}>
        <div className="flex items-center justify-between border-b border-[#1F2A3C] px-5 py-4">
          <p className={smallLabel} style={monoText}>
            {activePage.toUpperCase()} / DATABASE RECORDS
          </p>
          <span className="text-[10px] text-[#22D3EE]" style={monoText}>
            {pageData.length} RECORDS
          </span>
        </div>

        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-[#0F1522]">
            <tr>
              {columns.map(column => (
                <th
                  key={column}
                  className="whitespace-nowrap border-b border-[#1F2A3C] px-5 py-4 text-[10px] font-normal uppercase tracking-wider text-[#64748B]"
                  style={monoText}
                >
                  {column.replaceAll('_', ' ')}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageData.map((record, index) => (
              <tr
                key={
                  record.id ||
                  record.user_id ||
                  record.student_id ||
                  record.tutor_id ||
                  record.lesson_id ||
                  record.payment_id ||
                  index
                }
                className="border-b border-[#1F2A3C] text-[#CBD5E1] transition hover:bg-[#0F1522]"
              >
                {columns.map(column => (
                  <td
                    key={column}
                    className="max-w-xs truncate px-5 py-4 text-[11px]"
                    style={monoText}
                  >
                    {record[column] === null
                      ? '—'
                      : typeof record[column] === 'object'
                        ? JSON.stringify(record[column])
                        : String(record[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen bg-[#0A0E17] text-[#E2E8F0] md:flex"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* BACKGROUND GRID */}
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(#151C2B 1px, transparent 1px),
            linear-gradient(90deg, #151C2B 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
        }}
      />

      {/* MOBILE OVERLAY */}
      {mobileMenu && (
        <button
          aria-label="Close menu"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-30 bg-black/70 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-[#1F2A3C] bg-[#111827] p-4 transition-transform duration-300 md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 ${
          mobileMenu ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* BRAND */}
        <div className="mb-7 flex items-center justify-between border-b border-[#1F2A3C] px-2 pb-5">
          <div className="flex items-center gap-3">
            <div className="border border-[#1F2A3C] bg-[#0F1522] p-2 text-[#22D3EE]">
              <ShieldCheck size={22} strokeWidth={1.6} />
            </div>

            <div>
              <h1 className="text-sm font-semibold tracking-wide">
                EDU <span className="text-[#22D3EE]">SENTINEL</span>
              </h1>
              <p className="mt-1 text-[10px] text-[#64748B]" style={monoText}>
                SECURITY CONSOLE
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            aria-label="Close navigation"
            className="text-[#64748B] hover:text-[#22D3EE] md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* GROUPED NAVIGATION */}
        <nav className="flex-1 space-y-4 overflow-y-auto">
          {menuGroups.map(group => (
            <div key={group.label} className="border border-[#1F2A3C] p-2">
              <p className="mb-2 px-2 pt-1 text-[9px] tracking-[0.12em] text-[#64748B]" style={monoText}>
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map(item => {
                  const Icon = item.icon
                  const active = activePage === item.name

                  return (
                    <button
                      key={item.name}
                      onClick={() => changePage(item.name)}
                      className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left text-[11px] transition ${
                        active
                          ? 'border-[#155466] bg-[#0E3A46] text-[#22D3EE]'
                          : 'border-transparent text-[#94A3B8] hover:border-[#1F2A3C] hover:bg-[#0F1522] hover:text-[#E2E8F0]'
                      }`}
                      style={monoText}
                    >
                      <Icon size={16} strokeWidth={1.6} />
                      <span>{item.name}</span>

                      {active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* SYSTEM STATUS */}
        <div className="mt-4 border border-[#1F2A3C] bg-[#0F1522] p-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span className="text-[10px] text-[#10B981]" style={monoText}>
              SYSTEM MONITORING
            </span>
          </div>
          <p className="mt-2 text-[9px] text-[#64748B]" style={monoText}>
            EDU SENTINEL / ACTIVE
          </p>
        </div>

        {/* BACK BUTTON */}
        <button
          onClick={openLandingPage}
          className="mt-3 flex items-center gap-2 border border-[#1F2A3C] bg-[#172235] px-3 py-3 text-left text-[10px] text-[#94A3B8] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
          style={monoText}
        >
          <ArrowLeft size={15} />
          Back to Landing Page
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="relative z-10 min-w-0 flex-1 p-4 md:p-7">
        {/* HEADER */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2A3C] pb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              aria-label="Open navigation"
              className="border border-[#1F2A3C] bg-[#111827] p-2 text-[#94A3B8] md:hidden"
            >
              <Menu size={19} />
            </button>

            <div>
              <p className="text-[9px] tracking-[0.12em] text-[#64748B]" style={monoText}>
                EDU SENTINEL / CONSOLE / {activePage.toUpperCase()}
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#E2E8F0]">
                {activePage}
              </h2>

              <p className="mt-1 text-[10px] text-[#64748B]" style={monoText}>
                {titleDescription[activePage]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 border border-[#1F2A3C] bg-[#111827] px-3 py-2 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
              <span className="text-[9px] text-[#10B981]" style={monoText}>
                CONSOLE ACTIVE
              </span>
            </div>

            <div className="flex h-9 w-9 items-center justify-center border border-[#1F2A3C] bg-[#111827] text-xs font-semibold text-[#22D3EE]">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-xs font-semibold text-[#E2E8F0]">
                Administrator
              </p>
              <p className="mt-1 text-[9px] text-[#64748B]" style={monoText}>
                ADMIN ACCOUNT
              </p>
            </div>

            <button
              onClick={() => changePage('Security Alerts')}
              aria-label="Open security alerts"
              className="relative border border-[#1F2A3C] bg-[#111827] p-2.5 text-[#94A3B8] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              <Bell size={17} strokeWidth={1.6} />

              {alerts.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center bg-[#22D3EE] px-1 text-[9px] font-bold text-[#0A0E17]">
                  {alerts.length}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        {activePage === 'Dashboard' && renderDashboard()}
        {activePage === 'Security Alerts' && renderAlerts()}

        {[
          'Users',
          'Students',
          'Tutors',
          'Lessons',
          'Payments',
        ].includes(activePage) && renderDataPage()}

        {/* ACTIVITY LOGS */}
        {activePage === 'Activity Logs' && (
          <div className={`${panel} p-6`}>
            <div className="flex items-center gap-3">
              <Activity size={20} className="text-[#22D3EE]" />
              <h3 className="text-sm font-semibold">Activity Logs</h3>
            </div>

            <p className="mt-4 text-xs leading-7 text-[#94A3B8]" style={monoText}>
              Security alerts are currently available in the Security Alerts
              section. A separate activity log viewer requires a dedicated
              backend endpoint.
            </p>

            <button
              onClick={() => changePage('Security Alerts')}
              className="mt-5 border border-[#1F2A3C] bg-[#0E3A46] px-4 py-3 text-[10px] text-[#22D3EE] hover:border-[#22D3EE]"
              style={monoText}
            >
              VIEW SECURITY ALERTS
            </button>
          </div>
        )}

        {/* SETTINGS */}
        {activePage === 'Settings' && (
          <div className={`${panel} p-6`}>
            <div className="flex items-center gap-3">
              <Settings size={20} className="text-[#22D3EE]" />
              <h3 className="text-sm font-semibold">Console Settings</h3>
            </div>

            <div className="mt-5 divide-y divide-[#1F2A3C]">
              <SettingRow
                title="Alert Auto Refresh"
                description="Refresh security alerts every 5 seconds."
                value="ENABLED"
                monoText={monoText}
              />

              <SettingRow
                title="Database Connection"
                description="PostgreSQL connection status."
                value={stats.database_status}
                monoText={monoText}
              />

              <SettingRow
                title="Platform"
                description="Online Tutoring Platform IDS"
                value="EDU SENTINEL"
                monoText={monoText}
              />
            </div>
          </div>
        )}

        {/* FOOTER */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F2A3C] pt-5 text-[9px] text-[#64748B]" style={monoText}>
          <span>EDU SENTINEL / KEEPING EDUCATION DATA SAFE</span>
          <span>SECURITY CONSOLE</span>
        </footer>
      </main>
    </div>
  )
}

function SeverityBadge({ severity }) {
  const level = severity?.toLowerCase()

  const styles =
    level === 'high'
      ? 'border-red-500/30 bg-red-500/10 text-red-300'
      : level === 'medium'
        ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
        : 'border-[#1F2A3C] bg-[#0F1522] text-[#22D3EE]'

  return (
    <span
      className={`inline-flex shrink-0 items-center border px-2 py-1 text-[9px] uppercase tracking-wider ${styles}`}
      style={{ fontFamily: mono }}
    >
      {severity || 'Unknown'}
    </span>
  )
}

function SettingRow({ title, description, value, monoText }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-5">
      <div>
        <p className="text-xs font-semibold text-[#E2E8F0]">{title}</p>
        <p className="mt-1 text-[10px] text-[#64748B]" style={monoText}>
          {description}
        </p>
      </div>

      <span className="text-[10px] text-[#10B981]" style={monoText}>
        {value}
      </span>
    </div>
  )
}

function EmptyState({ message }) {
  return (
    <div className="border border-[#1F2A3C] bg-[#111827] px-5 py-14 text-center">
      <Database size={28} className="mx-auto text-[#64748B]" strokeWidth={1.4} />
      <p className="mt-4 text-[11px] text-[#94A3B8]" style={{ fontFamily: mono }}>
        {message}
      </p>
    </div>
  )
}

export default App
