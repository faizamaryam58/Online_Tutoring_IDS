
import { X } from "lucide-react";

export default function Window({
  title = "Edu Sentinel",
  onClose,
  children,
  className = "",
  maxWidth = 880,
}) {
  return (
    <main
      className={`edu-window mx-auto w-full ${className}`}
      style={{
        maxWidth: `${maxWidth}px`,
      }}
    >
      {/* Desktop window title bar */}
      <div className="edu-titlebar flex min-h-[42px] items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-[6px]" aria-hidden="true">
            <span className="h-[11px] w-[11px] rounded-full bg-[#FF5F57]" />
            <span className="h-[11px] w-[11px] rounded-full bg-[#FEBC2E]" />
            <span className="h-[11px] w-[11px] rounded-full bg-[#28C840]" />
          </div>

          <span className="ml-3 text-xs font-medium text-[#777780]">
            {title}
          </span>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to landing page"
            title="Close"
            className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[#666670] transition-colors hover:bg-[#E5E5EA] hover:text-[#8B1E4A]"
          >
            <X size={13} />
            <span>Close</span>
          </button>
        )}
      </div>

      {/* Window content */}
      <div className="min-w-0">
        {children}
      </div>
    </main>
  );
}n
