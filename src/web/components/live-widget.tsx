import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, CalendarCheck, Users } from "lucide-react";
import { useLanguage } from "./language-context";

// Generate a stable random number from a seed string
function seededRandom(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function getToday() {
  return new Date().toISOString().split("T")[0]; // e.g. "2026-03-26"
}

function getHour() {
  return new Date().getHours();
}

function getStoredStats() {
  try {
    const raw = localStorage.getItem("centro_live_stats");
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data.date !== getToday()) return null; // expired, new day
    return data;
  } catch {
    return null;
  }
}

function initStats() {
  const existing = getStoredStats();
  if (existing) return existing;

  const today = getToday();
  const seed = seededRandom(today + "centro");

  // Base numbers for the day — consistent per day
  const baseViews = 45 + (seed % 60); // 45-104
  const baseBooked = 2 + (seed % 5);  // 2-6

  // Add hour-based growth (more views as day progresses)
  const hour = getHour();
  const hourlyViews = Math.floor(hour * (3 + (seed % 4))); // grows through the day

  const stats = {
    date: today,
    baseViews,
    baseBooked,
    views: baseViews + hourlyViews,
    booked: baseBooked,
    lastUpdate: Date.now(),
  };

  localStorage.setItem("centro_live_stats", JSON.stringify(stats));
  return stats;
}

export function LiveWidget() {
  const { t } = useLanguage();
  const [stats, setStats] = useState(() => initStats());
  const [live, setLive] = useState(() => {
    const seed = seededRandom(getToday() + "live" + Math.floor(Date.now() / 60000));
    return 2 + (seed % 7); // 2-8
  });
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    // Slowly increment views over time (every 15-30 seconds)
    const viewInterval = setInterval(() => {
      setStats((prev) => {
        const now = Date.now();
        const timeSinceUpdate = now - prev.lastUpdate;
        // Only add a view if enough time passed (15-30s)
        if (timeSinceUpdate < 15000) return prev;

        const newViews = prev.views + 1;
        const updated = { ...prev, views: newViews, lastUpdate: now };
        localStorage.setItem("centro_live_stats", JSON.stringify(updated));
        return updated;
      });
    }, 20000); // check every 20s

    // Fluctuate "live now" viewers naturally (every 10-15s)
    const liveInterval = setInterval(() => {
      setLive((prev) => {
        const change = Math.random() < 0.4 ? (Math.random() < 0.5 ? 1 : -1) : 0;
        return Math.max(1, Math.min(12, prev + change));
      });
    }, 12000);

    return () => {
      clearInterval(viewInterval);
      clearInterval(liveInterval);
    };
  }, []);

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-xl border border-border p-4 w-[200px] mb-2"
          >
            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-muted-foreground/50 hover:text-foreground text-xs cursor-pointer"
            >
              ✕
            </button>

            {/* Live pulse */}
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-green-600">Live</span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Eye className="w-3.5 h-3.5 text-coral shrink-0" strokeWidth={2} />
                <div>
                  <motion.span
                    key={stats.views}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-semibold text-foreground"
                  >
                    {stats.views}
                  </motion.span>
                  <span className="text-[10px] text-muted-foreground ml-1">{t("widget.viewing")}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <CalendarCheck className="w-3.5 h-3.5 text-coral shrink-0" strokeWidth={2} />
                <div>
                  <span className="text-sm font-semibold text-foreground">
                    {stats.booked}
                  </span>
                  <span className="text-[10px] text-muted-foreground ml-1">{t("widget.booked")}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Users className="w-3.5 h-3.5 text-green-500 shrink-0" strokeWidth={2} />
                <div>
                  <motion.span
                    key={live}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-semibold text-foreground"
                  >
                    {live}
                  </motion.span>
                  <span className="text-[10px] text-muted-foreground ml-1">{t("widget.live")}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="bg-white rounded-full shadow-lg border border-border w-10 h-10 flex items-center justify-center cursor-pointer hover:shadow-xl transition-shadow"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
        </motion.button>
      )}
    </div>
  );
}
