
const navigationItems = [
  { id: 'overview', label: 'Dashboard', color: 'dashboard' },
  { id: 'alerts', label: 'Alerts', color: 'alerts' },
  { id: 'profile', label: 'Profile', color: 'profile' },
  { id: 'students', label: 'Students', color: 'students' },
  { id: 'tutors', label: 'Teachers', color: 'teachers' },
  { id: 'lessons', label: 'Calendar', color: 'calendar' },
  { id: 'payments', label: 'Payments', color: 'payments' },
]

function DockIcon({ type }) {
  const common = {
    viewBox: '0 0 64 64',
    fill: 'none',
    className: 'h-[42px] w-[42px] relative z-10 drop-shadow-md',
    'aria-hidden': true,
  }

  switch (type) {
    case 'overview':
      return (
        <svg {...common}>
          <path d="M7 53H57" stroke="#80521A" strokeWidth="4" strokeLinecap="round"/>
          <rect x="11" y="31" width="12" height="22" rx="3" fill="#1683D5"/>
          <rect x="26" y="16" width="12" height="37" rx="3" fill="#43B84D"/>
          <rect x="41" y="24" width="12" height="29" rx="3" fill="#F49A37"/>
          <path d="M12 34V31H22V34M27 19V16H37V19M42 27V24H52V27"
            stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      )

    case 'alerts':
      return (
        <svg {...common}>
          <circle cx="32" cy="27" r="25" fill="white" opacity=".2"/>
          <path d="M17 41V29C17 19 23 11 32 11S47 19 47 29V41Z"
            fill="#F52F43" stroke="#A7192C" strokeWidth="2"/>
          <path d="M22 27C22 19 26 15 32 15"
            stroke="#FFD6D6" strokeWidth="4" strokeLinecap="round"/>
          <path d="M13 41H51V47H13Z" fill="#A7192C"/>
          <path d="M9 48H55V53H9Z" fill="#6E1525"/>
          <path d="M32 3V7M9 15L14 19M55 15L50 19"
            stroke="white" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      )

    case 'profile':
      return (
        <svg {...common}>
          <circle cx="32" cy="20" r="12" fill="#172B53"/>
          <path d="M10 55C10 41 19 33 32 33S54 41 54 55V58H10Z"
            fill="#101C3D"/>
          <path d="M22 39C25 43 39 43 42 39"
            stroke="#47659B" strokeWidth="2"/>
          <ellipse cx="27" cy="16" rx="3" ry="2" fill="#647EB2" opacity=".5"/>
        </svg>
      )

    case 'students':
      return (
        <svg {...common}>
          <path d="M5 25L32 10L59 25L32 40Z"
            fill="#172B53" stroke="#101B38" strokeWidth="2"/>
          <path d="M16 32V43C25 51 39 51 48 43V32L32 41Z"
            fill="#263D6D"/>
          <path d="M54 27V45" stroke="#F5C34E" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="54" cy="27" r="3" fill="#FFE38A"/>
          <path d="M54 45L50 51H58Z" fill="#D99416"/>
          <path d="M15 24L32 15L49 24" stroke="#8296C1" strokeWidth="2"/>
        </svg>
      )

    case 'tutors':
      return (
        <svg {...common}>
          <path d="M5 47H59V52H5Z" fill="#754A2D"/>
          <path d="M11 52V59M53 52V59" stroke="#754A2D" strokeWidth="4"/>
          <rect x="7" y="37" width="11" height="9" rx="1" fill="#E9A23B"/>
          <rect x="45" y="38" width="12" height="8" rx="1" fill="#4775B9"/>
          <path d="M18 47V36C18 28 24 25 32 25S46 28 46 36V47Z" fill="#BBD9F2"/>
          <path d="M28 28L32 35L36 28" fill="#3A5C91"/>
          <ellipse cx="32" cy="19" rx="12" ry="13" fill="#F1B987"/>
          <path d="M20 18C18 8 26 5 34 7C41 7 45 13 44 19C40 14 37 13 32 13C27 13 24 16 20 18Z"
            fill="#50352D"/>
          <circle cx="27" cy="20" r="4.5" stroke="#243B5D" strokeWidth="2"/>
          <circle cx="37" cy="20" r="4.5" stroke="#243B5D" strokeWidth="2"/>
          <path d="M31.5 20H32.5M29 26Q32 29 35 26"
            stroke="#243B5D" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )

    case 'lessons':
      return (
        <svg {...common}>
          <rect x="9" y="10" width="46" height="45" rx="6"
            fill="white" stroke="#D9D3E8" strokeWidth="2"/>
          <path d="M9 17C9 13 12 10 16 10H48C52 10 55 13 55 17V23H9Z"
            fill="#F1E7FF"/>
          <path d="M21 7V17M43 7V17"
            stroke="white" strokeWidth="5" strokeLinecap="round"/>
          <path d="M21 7V17M43 7V17"
            stroke="#A9A0BB" strokeWidth="2" strokeLinecap="round"/>
          <g fill="#A98ACD">
            <circle cx="20" cy="31" r="2.5"/>
            <circle cx="32" cy="31" r="2.5"/>
            <circle cx="44" cy="31" r="2.5"/>
            <circle cx="20" cy="41" r="2.5"/>
            <circle cx="32" cy="41" r="2.5"/>
          </g>
          <circle cx="44" cy="41" r="4" fill="#B65BEB" stroke="white" strokeWidth="1.5"/>
        </svg>
      )

    case 'payments':
      return (
        <svg {...common}>
          <rect x="6" y="12" width="52" height="37" rx="7"
            fill="#559DCE" stroke="#D4F3FF" strokeWidth="2"/>
          <path d="M6 22H58V29H6Z" fill="#F8FCFF"/>
          <rect x="13" y="34" width="12" height="9" rx="2"
            fill="#E9B943" stroke="#B67C18"/>
          <path d="M19 34V43M13 38.5H25"
            stroke="#B67C18" strokeWidth="1"/>
          <path d="M34 37H49M36 42H46"
            stroke="#EAF9FF" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M12 16H30" stroke="white" strokeWidth="2" opacity=".7"/>
        </svg>
      )

    default:
      return null
  }
}

export default function Dock({
  activePage = 'overview',
  onNavigate,
}) {
  return (
    <nav className="edu-dock" aria-label="Dashboard navigation">
      {navigationItems.map((item) => {
        const isActive = activePage === item.id

        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onNavigate?.(item.id)}
            className={`
              dock-button ${item.color}
              group relative flex h-[52px] w-[52px]
              shrink-0 items-center justify-center
              rounded-[17px] overflow-hidden
              shadow-[0_4px_8px_rgba(0,0,0,0.16)]
              transition-all duration-200 ease-out
              hover:-translate-y-2 hover:scale-110
              active:scale-95
              ${isActive ? '-translate-y-1 ring-2 ring-white' : ''}
            `}
          >
            <DockIcon type={item.id} />
          </button>
        )
      })}
    </nav>
  )
}
