
import LandingPage from './LandingPage'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ShieldCheck,
  ShieldAlert,
  Users,
  GraduationCap,
  BookOpen,
  CreditCard,
  Activity,
  Settings,
  Search,
  Bell,
  Database,
  RefreshCw,
  AlertTriangle,
  Clock,
} from 'lucide-react'
import MenuBar from './components/MenuBar'
import Window from './components/Window'
import Dock from './components/Dock'
import './App.css'

const API = 'http://127.0.0.1:5000'

const mono = "'Inter', system-ui, sans-serif"

const panel = 'rounded-xl border border-[#E1E1E6] bg-white shadow-sm'

const pageEndpoints = {
  Users: '/api/users',
  Students: '/api/students',
  Tutors: '/api/tutors',
  Lessons: '/api/lessons',
  Payments: '/api/payments',
}

const pageDescriptions = {
  Dashboard: "Today's activity across the tutoring database.",
  Users: 'Registered accounts across the tutoring platform.',
  Students: 'Student records and account information.',
  Tutors: 'Tutor profiles and account information.',
  Lessons: 'Tutoring lesson records and schedules.',
  Payments: 'Payment records and transaction information.',
  'Security Alerts': 'Detected database security events.',
  'Activity Logs': 'Available security monitoring activity.',
  Settings: 'Console and monitoring information.',
}

const sensitiveColumns = [
  'password',
  'password_hash',
  'hashed_password',
  'hash',
  'token',
  'access_token',
  'refresh_token',
  'secret',
  'api_key',
  'private_key',
  'credential',
]

function isSensitiveColumn(column) {
  const normalized = String(column).toLowerCase()

  return sensitiveColumns.some(secret =>
    normalized.includes(secret)
  )
}

function getRecords(data, key) {
  if (Array.isArray(data)) return data
  return data?.[key] || data?.data || []
}

function formatValue(value) {
  if (value === null || value === undefined || value === '') return '—'

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}

function App() {
  const [showDashboard, setShowDashboard] = useState(
    () => window.history.state?.page === 'dashboard'
  )

  const [activePage, setActivePage] = useState('Dashboard')

  const [stats, setStats] = useState(null)
  const [statsError, setStatsError] = useState('')

  const [alerts, setAlerts] = useState([])
  const [alertError, setAlertError] = useState('')

  const [severityFilter, setSeverityFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const [pageData, setPageData] = useState([])
  const [pageLoading, setPageLoading] = useState(false)
  const [pageError, setPageError] = useState('')

  const [latestUsers, setLatestUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)

  const [pageVisible, setPageVisible] = useState(true)

  const contentRef = useRef(null)
  const fadeTimerRef = useRef(null)

  // Dock navigation mapping
  const dockPageMap = {
  overview: 'Dashboard',
  alerts: 'Security Alerts',
  profile: 'Users',
  students: 'Students',
  tutors: 'Tutors',
  lessons: 'Lessons',
  payments: 'Payments',
  }

  // Browser navigation
  useEffect(() => {
    const handlePopState = event => {
      setShowDashboard(event.state?.page === 'dashboard')
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  // Clean up page transition timer
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current)
      }
    }
  }, [])

  const openDashboard = () => {
    if (!showDashboard) {
      window.history.pushState(
        { page: 'dashboard' },
        '',
        '#dashboard'
      )

      setShowDashboard(true)
    }
  }

  const openLandingPage = () => {
    if (showDashboard) {
      window.history.back()
    }
  }

  // Change page without reloading browser
  const changePage = name => {
    if (name === activePage) return

    setPageVisible(false)

    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current)
    }

    fadeTimerRef.current = setTimeout(() => {
      setActivePage(name)
      setSearchTerm('')
      setSeverityFilter('All')

      if (contentRef.current) {
        contentRef.current.scrollTo({
          top: 0,
          behavior: 'auto',
        })
      }

      window.scrollTo({
        top: 0,
        behavior: 'auto',
      })

      setPageVisible(true)
    }, 150)
  }

  // Dashboard statistics
  useEffect(() => {
    let cancelled = false

    fetch(`${API}/api/dashboard/stats`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Dashboard statistics unavailable')
        }

        return response.json()
      })
      .then(data => {
        if (!cancelled) {
          setStats(data)
          setStatsError('')
        }
      })
      .catch(error => {
        if (!cancelled) {
          setStats(null)
          setStatsError(error.message)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  // Security alerts: refresh every five seconds
  useEffect(() => {
    let cancelled = false

    const fetchAlerts = () => {
      fetch(`${API}/api/security/alerts`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Alerts API unavailable')
          }

          return response.json()
        })
        .then(data => {
          if (cancelled) return

          const records = Array.isArray(data)
            ? data
            : data.alerts || data.data || []

          setAlerts(
            [...records].sort(
              (a, b) =>
                Number(b.alert_id || 0) -
                Number(a.alert_id || 0)
            )
          )

          setAlertError('')
        })
        .catch(() => {
          if (!cancelled) {
            setAlertError('Unable to load security alerts.')
          }
        })
    }

    fetchAlerts()

    const interval = setInterval(fetchAlerts, 5000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  // Latest users for dashboard
  useEffect(() => {
    let cancelled = false

    if (!showDashboard) return

    setUsersLoading(true)

    fetch(`${API}/api/users`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Users API unavailable')
        }

        return response.json()
      })
      .then(data => {
        if (cancelled) return

        setLatestUsers(
          getRecords(data, 'users').slice(0, 5)
        )
      })
      .catch(() => {
        if (!cancelled) {
          setLatestUsers([])
        }
      })
      .finally(() => {
        if (!cancelled) {
          setUsersLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [showDashboard])

  // Database records
  useEffect(() => {
    const endpoint = pageEndpoints[activePage]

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
        if (cancelled) return

        const key = activePage.toLowerCase()

        setPageData(getRecords(data, key))
      })
      .catch(error => {
        if (!cancelled) {
          setPageError(error.message)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setPageLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [activePage, showDashboard])

  // Filter security alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter(alert => {
      const matchesSeverity =
        severityFilter === 'All' ||
        alert.severity?.toLowerCase() === severityFilter.toLowerCase()

      const search = searchTerm.toLowerCase().trim()

      const searchableText = [
        alert.alert_type,
        alert.username,
        alert.ip_address,
        alert.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return matchesSeverity &&
        (!search || searchableText.includes(search))
    })
  }, [alerts, severityFilter, searchTerm])

  // Alert statistics
  const highAlerts = alerts.filter(
    alert => alert.severity?.toLowerCase() === 'high'
  )

  const failedLogins = alerts.filter(alert =>
    `${alert.alert_type || ''} ${alert.description || ''}`
      .toLowerCase()
      .includes('login')
  )

  const flaggedIps = new Set(
    alerts.map(alert => alert.ip_address).filter(Boolean)
  )

  const severityCounts = {
    High: alerts.filter(a => a.severity?.toLowerCase() === 'high').length,
    Medium: alerts.filter(a => a.severity?.toLowerCase() === 'medium').length,
    Low: alerts.filter(a => a.severity?.toLowerCase() === 'low').length,
  }

  const totalSeverity =
    severityCounts.High +
    severityCounts.Medium +
    severityCounts.Low

  const severityGradient = totalSeverity
    ? `conic-gradient(
        #C81E4D 0% ${(severityCounts.High / totalSeverity) * 100}%,
        #D97706 ${(severityCounts.High / totalSeverity) * 100}% ${((severityCounts.High + severityCounts.Medium) / totalSeverity) * 100}%,
        #2E9D2A ${((severityCounts.High + severityCounts.Medium) / totalSeverity) * 100}% 100%
      )`
    : 'conic-gradient(#E8E8EC 0% 100%)'

  const getColumns = records => {
    if (!records.length) return []

    return Object.keys(records[0]).filter(
      column => !isSensitiveColumn(column)
    )
  }

  const statCards = [
    {
      title: 'Total Alerts',
      value: alerts.length,
      featured: true,
      icon: ShieldAlert,
    },
    {
      title: 'High Severity',
      value: highAlerts.length,
      icon: AlertTriangle,
    },
    {
      title: 'Failed Logins',
      value: failedLogins.length,
      icon: ShieldCheck,
    },
    {
      title: 'Flagged IPs',
      value: flaggedIps.size,
      icon: Activity,
    },
  ]

  const renderSeverityBadge = severity => {
    const level = severity?.toLowerCase()

    const styles =
      level === 'high'
        ? 'bg-[#FCE8ED] text-[#B42345]'
        : level === 'medium'
          ? 'bg-[#FFF1DB] text-[#A65B00]'
          : level === 'low'
            ? 'bg-[#E8F5E8] text-[#287A2A]'
            : 'bg-[#F0F0F3] text-[#5B5B66]'

    return (
      <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${styles}`}>
        {severity || 'Unknown'}
      </span>
    )
  }

  const EmptyState = ({ message, children }) => (
    <div className={`${panel} px-5 py-12 text-center`}>
      <Database
        size={30}
        className="mx-auto text-[#A0A0AA]"
        strokeWidth={1.5}
      />

      <p className="mt-4 text-sm text-[#5B5B66]">{message}</p>

      {children}
    </div>
  )

  const ComingSoon = ({ title }) => (
    <div className="flex min-h-[180px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#D9D9E0] bg-white/70 p-6 text-center">
      <Activity size={25} className="text-[#A0A0AA]" />

      <h3 className="mt-3 text-sm font-semibold text-[#34343B]">
        {title}
      </h3>

      <p className="mt-2 text-xs text-[#777783]">
        Coming soon — no connected data available.
      </p>
    </div>
  )

  // Recent alerts
  const renderRecentAlerts = () => (
    <div className="space-y-3">
      {alerts.slice(0, 4).map((alert, index) => {
        const level = alert.severity?.toLowerCase()

        const borderColor =
          level === 'high'
            ? 'border-l-[#C81E4D]'
            : level === 'medium'
              ? 'border-l-[#D97706]'
              : 'border-l-[#2E9D2A]'

        return (
          <div
            key={alert.alert_id || index}
            className={`rounded-lg border border-[#E7E7EC] border-l-4 ${borderColor} bg-white p-4 transition hover:shadow-sm`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-[#1B1B1F]">
                  {alert.alert_type || 'Security alert'}
                </h4>

                <p className="mt-1 text-xs leading-5 text-[#5B5B66]">
                  {alert.description || 'No description available.'}
                </p>
              </div>

              {renderSeverityBadge(alert.severity)}
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#777783]">
              <span>User: {alert.username || 'Unknown'}</span>
              <span>IP: {alert.ip_address || 'Unknown'}</span>
              <span>{alert.timestamp || 'Time unavailable'}</span>
            </div>
          </div>
        )
      })}

      {alerts.length === 0 && (
        <p className="py-8 text-center text-sm text-[#777783]">
          No security alerts recorded.
        </p>
      )}
    </div>
  )

  // Dashboard
  const renderDashboard = () => (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#8B1E4A]">
            EDU SENTINEL / OVERVIEW
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1B1B1F]">
            Security overview
          </h2>

          <p className="mt-2 text-sm text-[#5B5B66]">
            Today's activity across the tutoring database.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#DDE8DC] bg-white px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#2E9D2A]" />
          <span className="text-xs font-semibold text-[#287A2A]">
            Monitoring active
          </span>
        </div>
      </section>

      {statsError && (
        <p className="rounded-lg border border-[#F1D5DB] bg-[#FFF5F7] p-3 text-xs text-[#A12643]">
          Dashboard statistics could not be loaded. Please check the backend.
        </p>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map(stat => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className={`rounded-xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                stat.featured
                  ? 'border-[#8B1E4A] bg-[#8B1E4A] text-white'
                  : 'border-[#E1E1E6] bg-white text-[#1B1B1F] shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className={`text-[13px] font-medium ${
                  stat.featured ? 'text-white/80' : 'text-[#5B5B66]'
                }`}>
                  {stat.title}
                </p>

                <Icon
                  size={19}
                  className={stat.featured ? 'text-white/80' : 'text-[#8B1E4A]'}
                />
              </div>

              <p className="mt-5 text-4xl font-bold tracking-tight tabular-nums">
                {stat.value}
              </p>
            </div>
          )
        })}
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className={`${panel} p-5`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1B1B1F]">
                Severity mix
              </h3>

              <p className="mt-1 text-xs text-[#777783]">
                Distribution of recorded alerts
              </p>
            </div>

            <ShieldAlert size={19} className="text-[#8B1E4A]" />
          </div>

          {alerts.length === 0 ? (
            <div className="mt-5">
              <ComingSoon title="Severity distribution" />
            </div>
          ) : totalSeverity === 0 ? (
            <div className="mt-5">
              <ComingSoon title="Severity distribution" />
            </div>
          ) : (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
              <div
                className="relative h-40 w-40 shrink-0 rounded-full"
                style={{ background: severityGradient }}
              >
                <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-bold text-[#1B1B1F]">
                    {totalSeverity}
                  </span>

                  <span className="text-[11px] text-[#777783]">
                    Classified alerts
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { name: 'High', color: '#C81E4D', count: severityCounts.High },
                  { name: 'Medium', color: '#D97706', count: severityCounts.Medium },
                  { name: 'Low', color: '#2E9D2A', count: severityCounts.Low },
                ].map(item => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="w-16 text-xs text-[#5B5B66]">
                      {item.name}
                    </span>

                    <span className="text-sm font-bold text-[#1B1B1F]">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className={`${panel} p-5`}>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1B1B1F]">
                Alerts per hour
              </h3>

              <p className="mt-1 text-xs text-[#777783]">
                Hourly alert activity
              </p>
            </div>

            <Clock size={19} className="text-[#8B1E4A]" />
          </div>

          <div className="mt-5">
            <ComingSoon title="Hourly alert activity" />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className={`${panel} p-5`}>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#1B1B1F]">
                Recent alerts
              </h3>

              <p className="mt-1 text-xs text-[#777783]">
                Latest detected security events
              </p>
            </div>

            <button
              onClick={() => changePage('Security Alerts')}
              className="text-xs font-semibold text-[#8B1E4A] hover:underline"
            >
              View all
            </button>
          </div>

          {renderRecentAlerts()}
        </div>

        <div className={`${panel} p-5`}>
          <div className="mb-5">
            <h3 className="text-sm font-bold text-[#1B1B1F]">
              Query volume
            </h3>

            <p className="mt-1 text-xs text-[#777783]">
              Database query activity
            </p>
          </div>

          <ComingSoon title="Query volume analytics" />
        </div>
      </section>

      <section className={`${panel} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAF0] p-5">
          <div>
            <h3 className="text-sm font-bold text-[#1B1B1F]">
              Latest users
            </h3>

            <p className="mt-1 text-xs text-[#777783]">
              Recent records returned by the users API
            </p>
          </div>

          <button
            onClick={() => changePage('Users')}
            className="text-xs font-semibold text-[#8B1E4A] hover:underline"
          >
            View users
          </button>
        </div>

        {usersLoading ? (
          <div className="p-8 text-center text-sm text-[#777783]">
            Loading users...
          </div>
        ) : latestUsers.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#777783]">
            No user records available.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left">
              <thead className="bg-[#E4E4E8]">
                <tr>
                  {getColumns(latestUsers).slice(0, 4).map(column => (
                    <th
                      key={column}
                      className="px-5 py-3 text-xs font-semibold text-[#34343B]"
                    >
                      {column.replaceAll('_', ' ')}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {latestUsers.map((user, index) => (
                  <tr
                    key={user.id || user.user_id || index}
                    className="border-t border-[#E1E1E6] hover:bg-[#F7F7F8]"
                  >
                    {getColumns(latestUsers).slice(0, 4).map(column => (
                      <td
                        key={column}
                        className="max-w-[220px] truncate px-5 py-3 text-sm text-[#34343B]"
                      >
                        {formatValue(user[column])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )

  // Security alerts page
  const renderAlerts = () => (
    <div className="space-y-5">
      <section>
        <h2 className="text-2xl font-bold text-[#1B1B1F]">
          Security alerts
        </h2>

        <p className="mt-2 text-sm text-[#5B5B66]">
          Search and review detected security events.
        </p>
      </section>

      <div className={`${panel} flex flex-wrap gap-3 p-4`}>
        <div className="flex min-w-[200px] flex-1 items-center gap-3 rounded-lg border border-[#E1E1E6] bg-[#FAFAFB] px-3">
          <Search size={17} className="text-[#777783]" />

          <input
            value={searchTerm}
            onChange={event => setSearchTerm(event.target.value)}
            placeholder="Search alerts..."
            className="w-full bg-transparent py-3 text-sm text-[#1B1B1F] outline-none placeholder:text-[#A0A0AA]"
          />
        </div>

        <select
          value={severityFilter}
          onChange={event => setSeverityFilter(event.target.value)}
          className="rounded-lg border border-[#E1E1E6] bg-white px-4 py-3 text-sm text-[#34343B] outline-none"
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
          className="rounded-lg border border-[#E1E1E6] bg-white px-4 py-3 text-sm font-semibold text-[#8B1E4A] transition hover:bg-[#FBF0F4]"
        >
          Clear Filters
        </button>
      </div>

      {alertError && (
        <p className="rounded-lg border border-[#F1D5DB] bg-[#FFF5F7] p-4 text-sm text-[#A12643]">
          {alertError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#777783]">
          Detected events / {filteredAlerts.length} records
        </p>

        <p className="text-xs text-[#777783]">
          Auto refresh: 5 seconds
        </p>
      </div>

      {filteredAlerts.length === 0 ? (
        <EmptyState message="No alerts match your filters">
          <button
            onClick={() => {
              setSearchTerm('')
              setSeverityFilter('All')
            }}
            className="mt-4 rounded-lg bg-[#8B1E4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Clear Filters
          </button>
        </EmptyState>
      ) : (
        <div className="space-y-3">
          {filteredAlerts.map(alert => {
            const level = alert.severity?.toLowerCase()

            const borderColor =
              level === 'high'
                ? 'border-l-[#C81E4D]'
                : level === 'medium'
                  ? 'border-l-[#D97706]'
                  : 'border-l-[#2E9D2A]'

            return (
              <div
                key={alert.alert_id}
                className={`${panel} border-l-4 ${borderColor} p-5 transition hover:shadow-md`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <ShieldAlert size={18} className="shrink-0 text-[#8B1E4A]" />

                      <h3 className="text-sm font-bold text-[#1B1B1F]">
                        {alert.alert_type || 'Security alert'}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[#5B5B66]">
                      {alert.description || 'No description available.'}
                    </p>
                  </div>

                  {renderSeverityBadge(alert.severity)}
                </div>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#EEEEF1] pt-4 text-xs text-[#777783]">
                  <span>User: {alert.username || 'Unknown'}</span>
                  <span>IP: {alert.ip_address || 'Unknown'}</span>
                  <span>{alert.timestamp || 'Time unavailable'}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )

  // Database records page
  const renderDataPage = () => {
    if (pageLoading) {
      return (
        <div className={`${panel} flex items-center justify-center gap-3 p-12 text-sm text-[#8B1E4A]`}>
          <RefreshCw className="animate-spin" size={18} />
          Loading {activePage.toLowerCase()}...
        </div>
      )
    }

    if (pageError) {
      return (
        <div className="rounded-xl border border-[#F1D5DB] bg-white p-6">
          <div className="flex items-center gap-3 text-[#A12643]">
            <AlertTriangle size={20} />

            <h3 className="text-sm font-bold">
              Data endpoint not available
            </h3>
          </div>

          <p className="mt-3 text-sm leading-6 text-[#5B5B66]">
            The {activePage} API could not be reached. Please check the Flask
            server. No database records have been changed.
          </p>

          <p className="mt-3 text-xs text-[#777783]">
            Details: {pageError}
          </p>

          <button
            onClick={() => changePage(activePage === 'Dashboard' ? 'Users' : activePage)}
            className="mt-4 rounded-lg bg-[#8B1E4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Retry
          </button>
        </div>
      )
    }

    if (!pageData.length) {
      return <ComingSoon title={`${activePage} data`} />
    }

    const columns = getColumns(pageData)

    return (
      <div className={`${panel} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAF0] px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#777783]">
            {activePage} / Database records
          </p>

          <span className="text-xs font-semibold text-[#8B1E4A]">
            {pageData.length} records
          </span>
        </div>

        {columns.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#777783]">
            No displayable columns are available.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead className="bg-[#E4E4E8]">
                <tr>
                  {columns.map(column => (
                    <th
                      key={column}
                      className="whitespace-nowrap border-b border-[#E1E1E6] px-5 py-4 text-sm font-semibold text-[#34343B]"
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
                    className="border-b border-[#E1E1E6] text-[#34343B] transition hover:bg-[#F7F7F8]"
                  >
                    {columns.map(column => (
                      <td
                        key={column}
                        className="max-w-xs truncate px-5 py-3 text-sm"
                      >
                        {formatValue(record[column])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  }

  // Activity Logs: preserve the existing content
  const renderActivityLogs = () => (
    <div className={`${panel} p-6`}>
      <div className="flex items-center gap-3">
        <Activity size={21} className="text-[#8B1E4A]" />

        <h3 className="text-base font-bold text-[#1B1B1F]">
          Activity Logs
        </h3>
      </div>

      <p className="mt-4 text-sm leading-7 text-[#5B5B66]">
        Security alerts are available in the Security Alerts section. A
        separate activity log viewer requires a dedicated backend endpoint.
      </p>

      <button
        onClick={() => changePage('Security Alerts')}
        className="mt-5 rounded-lg bg-[#8B1E4A] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#72163C]"
      >
        View security alerts
      </button>
    </div>
  )

  // Settings: preserve the existing content
  const renderSettings = () => (
    <div className={`${panel} p-6`}>
      <div className="flex items-center gap-3">
        <Settings size={21} className="text-[#8B1E4A]" />

        <h3 className="text-base font-bold text-[#1B1B1F]">
          Console settings
        </h3>
      </div>

      <div className="mt-5 divide-y divide-[#EEEEF1]">
        {[
          {
            title: 'Alert auto refresh',
            description: 'Security alerts refresh every 5 seconds.',
            value: 'Enabled',
          },
          {
            title: 'Database connection',
            description: 'Status returned by the dashboard API.',
            value: stats?.database_status ?? 'Unavailable',
          },
          {
            title: 'Platform',
            description: 'Online Tutoring Platform IDS.',
            value: 'Edu Sentinel',
          },
        ].map(item => (
          <div
            key={item.title}
            className="flex flex-wrap items-center justify-between gap-4 py-5"
          >
            <div>
              <p className="text-sm font-semibold text-[#1B1B1F]">
                {item.title}
              </p>

              <p className="mt-1 text-xs text-[#777783]">
                {item.description}
              </p>
            </div>

            <span className="text-xs font-semibold text-[#287A2A]">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )

  const pageContent = () => {
    if (activePage === 'Dashboard') return renderDashboard()
    if (activePage === 'Security Alerts') return renderAlerts()

    if (pageEndpoints[activePage]) return renderDataPage()

    if (activePage === 'Activity Logs') return renderActivityLogs()
    if (activePage === 'Settings') return renderSettings()

    return <EmptyState message="Page not available." />
  }

  if (!showDashboard) {
    return <LandingPage onLogin={openDashboard} />
  }

  return (
    <div
      className="min-h-screen overflow-x-hidden pb-[120px] text-[#1B1B1F]"
      style={{ fontFamily: mono }}
    >
      <MenuBar />

      <div className="mx-auto w-full max-w-[1440px] px-3 pb-10 pt-14 sm:px-6 lg:px-10">
        <Window
          title={`Edu Sentinel – ${activePage === 'Dashboard' ? 'Overview' : activePage}`}
          onClose={openLandingPage}
          maxWidth={1280}
        >
          <div
            ref={contentRef}
            className="min-h-[650px] bg-[#F7F7F8] p-4 transition-opacity duration-150 sm:p-6 lg:p-8"
            style={{
              opacity: pageVisible ? 1 : 0,
            }}
          >
            {/* Page heading */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E4A]">
                  Edu Sentinel / Console
                </p>

                <h1 className="mt-2 text-xl font-bold text-[#1B1B1F]">
                  {activePage === 'Dashboard'
                    ? 'Security overview'
                    : activePage}
                </h1>

                <p className="mt-1 text-sm text-[#5B5B66]">
                  {pageDescriptions[activePage]}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 rounded-full border border-[#DDE8DC] bg-white px-3 py-2 sm:flex">
                  <span className="h-2 w-2 rounded-full bg-[#2E9D2A]" />

                  <span className="text-xs font-semibold text-[#287A2A]">
                    Monitoring active
                  </span>
                </div>

                <button
                  onClick={() => changePage('Security Alerts')}
                  aria-label="Open security alerts"
                  className="relative rounded-full border border-[#E1E1E6] bg-white p-2.5 text-[#8B1E4A] transition hover:bg-[#FBF0F4]"
                >
                  <Bell size={17} />

                  {alerts.length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8B1E4A] px-1 text-[9px] font-bold text-white">
                      {alerts.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Main page content */}
            <div
              key={activePage}
              className="animate-[edu-page-in_150ms_ease-out]"
            >
              {pageContent()}
            </div>

            <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5EA] pt-5 text-[11px] text-[#777783]">
              <span>EDU SENTINEL / KEEPING EDUCATION DATA SAFE</span>
              <span>DATABASE INTRUSION DETECTION SYSTEM</span>
            </footer>
          </div>
        </Window>
      </div>

      {/* Bottom navigation dock */}
      <div className="fixed bottom-[calc(14px+env(safe-area-inset-bottom))] left-1/2 z-[100] w-max max-w-[96vw] -translate-x-1/2">
        <Dock
          activePage={
            Object.keys(dockPageMap).find(
              key => dockPageMap[key] === activePage
            ) || 'overview'
          }
          onNavigate={page => {
            changePage(dockPageMap[page] || 'Dashboard')
          }}
        />
      </div>
    </div>
  )
}

export default App
