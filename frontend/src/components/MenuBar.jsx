
import { useEffect, useState } from "react";
import { ShieldCheck, Wifi, BatteryFull } from "lucide-react";

export default function MenuBar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());

    const timer = setInterval(updateTime, 30000);

    return () => clearInterval(timer);
  }, []);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(currentTime);

  return (
    <header className="edu-menubar flex items-center justify-between px-3 sm:px-5">
      <div className="flex items-center gap-3 sm:gap-5">
        <div className="flex items-center gap-1.5 font-bold">
          <ShieldCheck size={16} />
          <span>Edu Sentinel</span>
        </div>

        <nav className="hidden items-center gap-4 md:flex" aria-label="Menu">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
          <span>Help</span>
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Wifi size={15} aria-label="Wi-Fi" />
        <BatteryFull size={16} aria-label="Battery" />

        <span className="text-[11px] sm:text-xs" aria-live="off">
          {formattedDate}
        </span>
      </div>
    </header>
  );
}
