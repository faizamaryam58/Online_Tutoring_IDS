
import {
  LayoutDashboard,
  Bell,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
  CreditCard,
} from "lucide-react";

const navigationItems = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    color: "from-[#DCE9FC] to-[#B8D2F5]",
  },
  {
    id: "alerts",
    label: "Alerts",
    icon: Bell,
    color: "from-[#FADCE8] to-[#F5BBD0]",
  },
  {
    id: "users",
    label: "Users",
    icon: Users,
    color: "from-[#E9DDF7] to-[#D3BCEC]",
  },
  {
    id: "students",
    label: "Students",
    icon: GraduationCap,
    color: "from-[#DDF0DB] to-[#BCE1B7]",
  },
  {
    id: "tutors",
    label: "Tutors",
    icon: BookOpen,
    color: "from-[#F8E8C9] to-[#F0D39D]",
  },
  {
    id: "lessons",
    label: "Lessons",
    icon: CalendarDays,
    color: "from-[#D8EBF5] to-[#B6D8EA]",
  },
  {
    id: "payments",
    label: "Payments",
    icon: CreditCard,
    color: "from-[#F5DDE9] to-[#EBC0D5]",
  },
];

export default function Dock({
  activePage = "overview",
  onNavigate,
}) {
  return (
    <nav
      className="edu-dock"
      aria-label="Dashboard navigation"
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = activePage === item.id;

        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
            onClick={() => onNavigate?.(item.id)}
            className={`
              group relative flex h-[46px] w-[46px] shrink-0
              flex-col items-center justify-center
              rounded-xl bg-gradient-to-br ${item.color}
              text-[#403746]
              shadow-sm
              transition-all duration-200
              hover:-translate-y-2 hover:scale-110
              focus-visible:outline-2 focus-visible:outline-[#8B1E4A]
              ${isActive ? "ring-2 ring-white/90" : ""}
            `}
          >
            <Icon size={21} strokeWidth={1.8} />

            {isActive && (
              <span
                className="absolute -bottom-[6px] h-[4px] w-[4px] rounded-full bg-white"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
