
import {
  ShieldCheck,
  ArrowRight,
  Database,
  ShieldAlert,
  Activity,
  Lock,
  Fingerprint,
  Eye,
  FlaskConical,
  Network,
} from 'lucide-react'

function LandingPage({ onLogin }) {
  const features = [
    {
      title: 'Overview',
      description: 'Monitor your platform security from one central dashboard.',
      detail: 'Get a clear view of security status, database activity and important system information.',
      icon: Eye,
    },
    {
      title: 'Environment',
      description: 'Monitor database connections and platform activity.',
      detail: 'Keep track of your PostgreSQL environment and observe database operations.',
      icon: Network,
    },
    {
      title: 'Rules',
      description: 'Identify suspicious SQL patterns and database operations.',
      detail: 'Apply detection rules to identify potentially harmful SQL queries and operations.',
      icon: ShieldCheck,
    },
    {
      title: 'Testing',
      description: 'Test security detection against simulated threats.',
      detail: 'Evaluate detection behaviour using controlled security test cases.',
      icon: FlaskConical,
    },
    {
      title: 'Attack Detection',
      description: 'Identify SQL injection and brute-force attempts.',
      detail: 'Recognize suspicious query patterns and repeated failed login attempts.',
      icon: ShieldAlert,
    },
    {
      title: 'Alerts',
      description: 'Review detected threats and their severity.',
      detail: 'View recorded security alerts with timestamps, descriptions and severity levels.',
      icon: Activity,
    },
    {
      title: 'Access Control',
      description: 'Monitor sensitive tables and user permissions.',
      detail: 'Identify unauthorized access and suspicious privilege changes.',
      icon: Lock,
    },
    {
      title: 'Database Logs',
      description: 'Inspect PostgreSQL logs for unusual activity.',
      detail: 'Monitor database log entries for authentication failures and privilege changes.',
      icon: Database,
    },
  ]

  const mono = {
    fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace",
  }

  const heading = {
    fontFamily: "'Inter', system-ui, sans-serif",
  }

  return (
    <div
      className="min-h-screen bg-[#0A0E17] text-[#E2E8F0]"
      style={{
        ...heading,
        backgroundImage: `
          linear-gradient(#151C2B 1px, transparent 1px),
          linear-gradient(90deg, #151C2B 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px',
      }}
    >
      {/* NAVBAR */}
      <header className="mx-auto max-w-[1450px] px-6 pt-5">
        <nav className="flex min-h-[65px] items-center justify-between gap-4 border border-[#1F2A3C] bg-[#111827] px-6">
          <div className="flex items-center gap-3">
            <ShieldCheck size={23} className="text-[#22D3EE]" />
            <span className="text-sm font-semibold tracking-wide">
              EDU <span className="text-[#22D3EE]">SENTINEL</span>
            </span>
          </div>

          <div
            className="hidden items-center gap-8 text-xs text-[#64748B] md:flex"
            style={mono}
          >
            <a href="#overview" className="transition hover:text-[#22D3EE]">
              Overview
            </a>
            <a href="#features" className="transition hover:text-[#22D3EE]">
              Features
            </a>
            <a href="#security" className="transition hover:text-[#22D3EE]">
              Security
            </a>
          </div>

          <button
            onClick={onLogin}
            className="flex items-center border border-[#1F2A3C] bg-[#0F1522] px-4 py-2.5 text-xs text-[#22D3EE] transition hover:border-[#22D3EE] hover:bg-[#0E3A46]"
            style={mono}
          >
            Access Console <ArrowRight size={14} className="ml-2" />
          </button>
        </nav>
      </header>

      <main className="mx-auto max-w-[1450px] px-6">
        {/* HERO SECTION */}
        <section
          id="overview"
          className="grid min-h-[590px] items-center gap-12 py-16 lg:grid-cols-2"
        >
          <div>
            <div
              className="mb-7 flex items-center gap-3 text-[10px] tracking-[0.15em] text-[#22D3EE]"
              style={mono}
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              DATABASE SECURITY WORKSPACE
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight md:text-5xl">
              Protect your data
              <span className="block text-[#22D3EE]">before threats</span>
              <span className="block">become breaches.</span>
            </h1>

            <p
              className="mt-7 max-w-lg text-xs leading-7 text-[#64748B]"
              style={mono}
            >
              Monitor database activity, detect suspicious behaviour and
              protect student, tutor, lesson and payment information
              with Edu Sentinel.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={onLogin}
                className="flex items-center border border-[#22D3EE] bg-[#0E3A46] px-6 py-3 text-xs text-[#22D3EE] transition hover:bg-[#124957]"
                style={mono}
              >
                Enter Console <ArrowRight size={15} className="ml-3" />
              </button>

              <a
                href="#features"
                className="border border-[#1F2A3C] bg-[#111827] px-6 py-3 text-xs text-[#94A3B8] transition hover:border-[#22D3EE] hover:text-[#22D3EE]"
                style={mono}
              >
                Explore Features
              </a>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-[#1F2A3C] pt-6">
              {[
                ['06', 'DETECTION MODULES'],
                ['24/7', 'MONITORING DESIGN'],
                ['01', 'SECURITY PLATFORM'],
              ].map(([number, label]) => (
                <div key={label}>
                  <p className="text-xl font-bold text-[#22D3EE]">
                    {number}
                  </p>
                  <p
                    className="mt-2 text-[9px] tracking-wider text-[#64748B]"
                    style={mono}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECURITY CONSOLE PREVIEW */}
          <div className="relative">
            <div className="border border-[#1F2A3C] bg-[#111827]">
              <div className="flex h-12 items-center justify-between border-b border-[#1F2A3C] px-5">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span className="text-[10px] text-[#64748B]" style={mono}>
                    edu_sentinel / security_console
                  </span>
                </div>
                <span className="text-[9px] text-[#10B981]" style={mono}>
                  SYSTEM READY
                </span>
              </div>

              <div className="grid gap-4 p-5 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="border border-[#1F2A3C] bg-[#0F1522] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] tracking-wider text-[#64748B]" style={mono}>
                      THREAT DETECTION
                    </p>
                    <ShieldCheck size={16} className="text-[#22D3EE]" />
                  </div>

                  <h3 className="mt-6 text-sm font-semibold">
                    Security Analysis
                  </h3>
                  <p className="mt-2 text-[10px] text-[#64748B]" style={mono}>
                    Monitoring database activity
                  </p>

                  <div className="mt-7 space-y-5">
                    {[
                      ['SQL Injection', 'Protected', '100%'],
                      ['Brute Force', 'Monitoring', '82%'],
                      ['Access Control', 'Active', '94%'],
                    ].map(([name, status, width]) => (
                      <div key={name}>
                        <div className="mb-2 flex justify-between text-[10px]" style={mono}>
                          <span className="text-[#CBD5E1]">{name}</span>
                          <span className="text-[#22D3EE]">{status}</span>
                        </div>
                        <div className="h-1 rounded-full bg-[#1F2A3C]">
                          <div
                            className="h-1 rounded-full bg-[#22D3EE]"
                            style={{ width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#1F2A3C] bg-[#0F1522] p-5">
                  <p className="text-[10px] tracking-wider text-[#64748B]" style={mono}>
                    SECURITY OVERVIEW
                  </p>
                  <p className="mt-7 text-xl font-bold text-[#E2E8F0]">
                    06
                  </p>
                  <p className="mt-1 text-[10px] text-[#64748B]" style={mono}>
                    Detection modules
                  </p>

                  <div className="mt-6 grid grid-cols-4 gap-2">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-5 border border-[#1F2A3C] ${
                          i % 5 === 0 ? 'bg-[#22D3EE]' : 'bg-[#26364B]'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-5 text-[9px] text-[#22D3EE]" style={mono}>
                    DATABASE MONITORING PREVIEW
                  </p>
                </div>
              </div>

              <div className="mx-5 mb-5 border border-[#1F2A3C] bg-[#0F1522] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] text-[#64748B]" style={mono}>
                    SECURITY ACTIVITY
                  </span>
                  <span className="text-[9px] text-[#22D3EE]" style={mono}>
                    MONITORING PREVIEW
                  </span>
                </div>

                {[
                  [ShieldAlert, 'Threat detection', 'Enabled'],
                  [Fingerprint, 'Login monitoring', 'Enabled'],
                  [Database, 'Database logs', 'Connected'],
                ].map(([Icon, name, status]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between border-t border-[#1F2A3C] py-3"
                  >
                    <span className="flex items-center gap-3 text-[10px] text-[#CBD5E1]" style={mono}>
                      <Icon size={14} className="text-[#22D3EE]" />
                      {name}
                    </span>
                    <span className="text-[9px] text-[#10B981]" style={mono}>
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURE CARDS */}
        <section id="features" className="border-t border-[#1F2A3C] py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className="mb-3 text-[10px] tracking-[0.15em] text-[#22D3EE]"
                style={mono}
              >
                ONE WORKFLOW, EIGHT SECURITY SURFACES
              </p>
              <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
                From database monitoring to measurable protection.
              </h2>
            </div>

            <p className="text-[9px] tracking-wider text-[#64748B]" style={mono}>
              BUILT FOR ONLINE TUTORING PLATFORMS
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, description, detail, icon: Icon }) => (
              <div
                key={title}
                className="group relative h-48 [perspective:1000px]"
              >
                <div className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* FRONT */}
                  <div className="absolute inset-0 border border-[#1F2A3C] bg-[#111827] p-5 transition-colors group-hover:border-[#22D3EE] [backface-visibility:hidden]">
                    <div className="mb-5 inline-flex border border-[#1F2A3C] bg-[#0F1522] p-2 text-[#22D3EE]">
                      <Icon size={19} strokeWidth={1.6} />
                    </div>

                    <h3 className="text-sm font-semibold text-[#E2E8F0]">
                      {title}
                    </h3>

                    <p className="mt-2 text-[10px] leading-5 text-[#64748B]" style={mono}>
                      {description}
                    </p>

                    <span className="mt-3 block text-[9px] tracking-wider text-[#22D3EE]" style={mono}>
                      HOVER TO EXPLORE
                    </span>
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center border border-[#22D3EE] bg-[#111827] p-5 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    <Icon size={23} strokeWidth={1.5} className="mb-3 text-[#22D3EE]" />

                    <h3 className="text-sm font-semibold text-[#22D3EE]">
                      {title}
                    </h3>

                    <p className="mt-3 text-[10px] leading-5 text-[#94A3B8]" style={mono}>
                      {detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER CTA */}
        <section
          id="security"
          className="flex flex-wrap items-center justify-between gap-5 border-t border-[#1F2A3C] py-8"
        >
          <div>
            <p className="text-sm font-semibold">Edu Sentinel</p>
            <p className="mt-1 text-[10px] text-[#64748B]" style={mono}>
              Keeping Education Data Safe.
            </p>
          </div>

          <button
            onClick={onLogin}
            className="flex items-center text-xs text-[#22D3EE] transition hover:text-[#E2E8F0]"
            style={mono}
          >
            Access Security Console
            <ArrowRight size={14} className="ml-2" />
          </button>
        </section>

        <footer
          className="border-t border-[#1F2A3C] py-5 text-center text-[10px] text-[#64748B]"
          style={mono}
        >
          © 2026 Edu Sentinel · Keeping Education Data Safe
        </footer>
      </main>
    </div>
  )
}

export default LandingPage
