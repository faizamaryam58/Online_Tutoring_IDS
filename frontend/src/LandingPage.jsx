
import {
  ArrowUp,
  ShieldCheck,
  Bell,
  Lock,
} from "lucide-react";

import MenuBar from "./components/MenuBar";
import Window from "./components/Window";
import Stars from "./components/Stars";

export default function LandingPage({ onLogin }) {
  return (
    <div className="relative flex h-dvh min-h-[560px] items-center justify-center overflow-hidden px-3 pb-4 pt-10 max-[819px]:h-auto max-[819px]:min-h-dvh max-[819px]:overflow-y-auto max-[819px]:py-14 max-[480px]:px-2">
      <MenuBar />
      <Stars />

      <div className="relative z-10 w-full max-w-[880px]">
        {/* Floating context menu */}
        <div className="edu-context-menu edu-menu-loop absolute -top-[52px] left-1/2 hidden -translate-x-1/2 items-center whitespace-nowrap rounded-[10px] border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-medium text-[#222222] shadow-[0_6px_18px_rgba(0,0,0,0.25)] md:flex">
          <span className="px-2">Scan</span>
          <span className="text-[#D58AA8]">|</span>
          <span className="px-2">Detect</span>
          <span className="text-[#D58AA8]">|</span>
          <span className="px-2">Alert</span>
          <span className="text-[#D58AA8]">|</span>
          <span className="px-2">Report</span>
          <span className="pl-1">›</span>
        </div>

        <Window title="edusentinel.local" maxWidth={880}>
          <div className="relative flex min-h-[510px] flex-col items-center justify-center overflow-hidden px-5 py-9 text-center sm:px-10 sm:py-10 max-[760px]:min-h-[470px] max-[760px]:py-7 max-[480px]:min-h-[490px]">
            {/* Floating Alerts decoration */}
            <div
              className="edu-floating-decoration edu-float absolute right-10 top-14 hidden w-[62px] rounded-lg border border-white bg-[#F8B6CF] px-2 py-3 text-center text-[#8B1E4A] shadow-[0_4px_10px_rgba(0,0,0,0.2)] lg:block"
              aria-hidden="true"
            >
              <Bell size={19} className="mx-auto mb-2" />
              <span className="text-[11px] font-semibold [text-shadow:0_1px_2px_rgba(255,255,255,0.7)]">
                Alerts
              </span>
            </div>

            {/* Floating Lock decoration */}
            <div
              className="edu-floating-decoration edu-float absolute bottom-14 right-20 hidden h-[62px] w-[62px] items-center justify-center border-4 border-white bg-gradient-to-br from-[#FBCFE0] to-[#C9E4FF] text-[#8B1E4A] shadow-[0_4px_10px_rgba(0,0,0,0.3)] lg:flex"
              style={{ animationDelay: "1.5s" }}
              aria-hidden="true"
            >
              <Lock size={25} />
            </div>

            {/* Main content */}
            <section className="mx-auto flex w-full max-w-[650px] flex-col items-center">
              <div className="mb-5 flex items-center gap-2 rounded-full border border-[#E1E1E6] bg-white px-4 py-2 text-[11px] font-semibold tracking-wide text-[#8B1E4A] shadow-sm sm:text-xs">
                <ShieldCheck size={16} />
                DATABASE INTRUSION DETECTION SYSTEM
              </div>

              {/* Pink tagline */}
              <p
                className="edu-highlight mb-3 inline-block px-3 py-1 text-[clamp(22px,3.6vw,34px)] italic leading-tight text-[#8B1E4A]"
                style={{ fontFamily: '"Instrument Serif", serif' }}
              >
                [ Keeping Education Data Safe. ]
              </p>

              {/* Main title */}
              <h1 className="my-2 text-[clamp(46px,10.5vw,112px)] font-bold leading-none tracking-[-0.055em] text-[#1B1B1F] max-[760px]:text-[clamp(42px,9vw,76px)]">
                edu sentinel
              </h1>

              {/* Description */}
              <p className="mb-5 mt-3 max-w-[520px] text-sm leading-[1.5] text-[#5B5B66] sm:text-[15px]">
                Edu Sentinel watches the database behind your online tutoring
                platform. It detects suspicious logins, risky queries and
                permission changes, and raises security alerts for review.
              </p>

              {/* Enter Console bar */}
              <button
                type="button"
                onClick={onLogin}
                aria-label="Enter Console"
                className="group inline-flex min-h-[54px] w-full max-w-[510px] items-center gap-3 rounded-full border border-[#E1E1E6] bg-white p-2 pl-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E4A]"
              >
                <span className="text-[#8B1E4A]">|</span>

                <span className="flex min-w-0 flex-1 items-center rounded-md border-l-2 border-r-2 border-[#8B1E4A] bg-[#FBCFE0] px-3 py-[7px] text-left font-sans text-xs text-[#1B1B1F] sm:text-sm">
                  <span className="truncate">
                    localhost:5173/console
                  </span>
                  <span className="edu-cursor ml-1 text-[#8B1E4A]">
                    |
                  </span>
                </span>

                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#8B1E4A] text-white transition-transform duration-200 group-hover:scale-110">
                  <ArrowUp size={18} />
                </span>
              </button>

              {/* Feature chips */}
              <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
                {[
                  "SQL injection detection",
                  "Brute force detection",
                  "Alerts saved for review",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E1E1E6] bg-white px-3.5 py-1.5 text-[13px] font-normal text-[#5B5B66]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </Window>
      </div>
    </div>
  );
}
