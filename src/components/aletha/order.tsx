import { Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { timeline } from "./data";

export function RouteMap() {
  return (
    <div className="relative mt-3 h-32 overflow-hidden rounded-2xl bg-success/15">
      <svg
        viewBox="0 0 300 120"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden
      >
        <g stroke="white" strokeWidth="6" fill="none">
          <path d="M0 40h300M0 90h300M60 0v120M170 0v120M250 0v120" />
        </g>
        <path
          d="M40 100 L90 70 L140 85 L200 50 L255 30"
          stroke="currentColor"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          className="text-primary"
        />
        <circle cx="40" cy="100" r="6" className="fill-primary" />
      </svg>
      <div className="absolute right-8 top-3 grid size-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-soft">
        <Home className="size-4" />
      </div>
    </div>
  );
}

export function OrderTimeline({ step }: { step: number }) {
  return (
    <ol className="mt-4 pl-2">
      {timeline.map((t, i) => {
        const done = i < step,
          cur = i === step;
        return (
          <li key={t.label} className="relative flex gap-4 pb-4 last:pb-0">
            {i < timeline.length - 1 && (
              <span
                className={cn(
                  "absolute left-[9px] top-5 h-full w-0.5",
                  done ? "bg-success" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "relative z-[1] grid size-5 shrink-0 place-items-center rounded-full border-2",
                done
                  ? "border-success bg-success"
                  : cur
                    ? "border-primary bg-card"
                    : "border-muted-foreground/40 bg-card",
              )}
            >
              {cur && <span className="size-2 rounded-full bg-primary" />}
              {done && (
                <svg viewBox="0 0 12 12" className="size-3">
                  <path d="M2 6l3 3 5-6" stroke="white" strokeWidth="2" fill="none" />
                </svg>
              )}
            </span>
            <div className="-mt-0.5">
              <div
                className={cn(
                  "text-sm font-semibold",
                  cur ? "text-primary" : !done && "font-normal text-muted-foreground",
                )}
              >
                {t.label}
              </div>
              {(done || cur) && t.time && (
                <div className={cn("text-xs", cur ? "text-primary" : "text-muted-foreground")}>
                  {t.time}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
