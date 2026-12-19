import { Sparkles } from "lucide-react";

const stars = [
  { top: "17%", left: "8%", delay: "0s" },
  { top: "30%", left: "22%", delay: "0.4s" },
  { top: "19%", right: "13%", delay: "0.8s" },
  { top: "55%", right: "8%", delay: "1.2s" },
  { top: "72%", left: "12%", delay: "1.6s" },
  { top: "82%", right: "22%", delay: "2s" },
  { top: "42%", left: "48%", delay: "0.6s" },
];

export default function Stars() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {stars.map((star, index) => (
        <Sparkles
          key={index}
          size={22}
          strokeWidth={1.7}
          className="absolute text-white edu-twinkle"
          style={{
            top: star.top,
            left: star.left,
            right: star.right,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}