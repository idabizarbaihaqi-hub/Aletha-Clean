import { Link, useRouter } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  Bath,
  Bed,
  Bell,
  Building,
  Building2,
  CookingPot,
  Home,
  LayoutGrid,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { IMG } from "./data";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden>
      <path d="M116 47V25h16v38" className="fill-logo" />
      <path
        d="M20 65 76 19q5-4 10 0l50 44"
        stroke="currentColor"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-logo"
      />
      <path
        d="M40 62v53h45"
        stroke="currentColor"
        strokeWidth="13"
        fill="none"
        strokeLinecap="square"
        strokeLinejoin="round"
        className="text-logo"
      />
      <g className="fill-logo">
        <rect x="69" y="55" width="14" height="17" rx="2" />
        <rect x="88" y="55" width="14" height="17" rx="2" />
        <rect x="69" y="77" width="14" height="17" rx="2" />
        <rect x="88" y="77" width="14" height="17" rx="2" />
      </g>
      <path d="M81 119c-3-38 19-66 65-69 1 42-20 67-65 69z" className="fill-leaf" />
      <path
        d="M79 123c16-25 32-43 52-56"
        stroke="var(--primary-foreground)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoSmall() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid size-10 place-items-center rounded-full bg-gradient-primary shadow-soft">
        <LogoMark className="size-6 brightness-0 invert" />
      </div>
      <div className="text-[13px] font-extrabold leading-tight text-foreground">
        ALETHA PRO
        <br />
        CLEAN
      </div>
    </div>
  );
}

/** Phone-width app frame: full screen on phones, centered device on larger screens. */
export function AppFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-screen bg-gradient-soft sm:py-8">
      <div
        className={cn(
          "relative mx-auto flex min-h-screen w-full max-w-[420px] flex-col overflow-hidden bg-background sm:min-h-[820px] sm:rounded-[2.5rem] sm:border-8 sm:border-foreground/90 sm:shadow-soft",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function TopBar({ title, right }: { title: string; right?: ReactNode }) {
  const router = useRouter();
  return (
    <div className="sticky top-0 z-10 grid grid-cols-[40px_1fr_40px] items-center bg-background/90 px-4 py-4 backdrop-blur">
      <button
        aria-label="Kembali"
        onClick={() => router.history.back()}
        className="grid size-9 place-items-center rounded-full hover:bg-muted"
      >
        <ArrowLeft className="size-5" />
      </button>
      <h1 className="text-center text-lg font-bold">{title}</h1>
      <div className="flex justify-end">{right}</div>
    </div>
  );
}

export function AppHeader({ count, avatar = IMG.avatarW }: { count: number; avatar?: string }) {
  return (
    <header className="flex items-center justify-between px-4 py-3">
      <LogoSmall />
      <div className="flex items-center gap-3">
        <button
          aria-label="Notifikasi"
          className="relative grid size-10 place-items-center rounded-full bg-card shadow-soft"
        >
          <Bell className="size-5" />
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-destructive text-[10px] font-bold text-primary-foreground">
              {count}
            </span>
          )}
        </button>
        <img
          src={avatar}
          alt="Foto profil"
          className="size-10 rounded-full border-2 border-warning object-cover"
        />
      </div>
    </header>
  );
}

export type NavItem = { key: string; label: string; icon: LucideIcon; badge?: number };
export function BottomNav({
  items,
  active,
  onChange,
}: {
  items: NavItem[];
  active: string;
  onChange: (k: string) => void;
}) {
  return (
    <nav
      className="sticky bottom-0 z-10 mt-auto grid border-t bg-card px-2 pb-3 pt-2"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}
    >
      {items.map((it) => {
        const on = it.key === active;
        return (
          <button
            key={it.key}
            onClick={() => onChange(it.key)}
            className={cn(
              "relative flex flex-col items-center gap-1 py-1 text-[11px] font-medium",
              on ? "text-primary" : "text-muted-foreground",
            )}
          >
            <span className="relative">
              <it.icon className={cn("size-5", on && "fill-primary/20")} />
              {it.badge ? (
                <span className="absolute -right-2 -top-1.5 grid size-4 place-items-center rounded-full bg-destructive text-[9px] font-bold text-primary-foreground">
                  {it.badge}
                </span>
              ) : null}
            </span>
            {it.label}
          </button>
        );
      })}
    </nav>
  );
}

const icons: Record<string, LucideIcon> = {
  home: Home,
  building: Building,
  building2: Building2,
  bath: Bath,
  sofa: Sofa,
  bed: Bed,
  cooking: CookingPot,
  grid: LayoutGrid,
};
export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const I = icons[name] ?? Home;
  return <I className={className} />;
}

export function SectionTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-bold">{title}</h2>
      {action}
    </div>
  );
}

export function SeeAll({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="text-xs font-semibold text-primary">
      Lihat Semua ›
    </button>
  );
}

export function PrimaryButton({
  children,
  className,
  ...p
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...p}
      className={cn(
        "flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary font-semibold text-primary-foreground shadow-soft transition active:scale-[.98]",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "warning",
}: {
  children: ReactNode;
  tone?: "warning" | "success" | "primary";
}) {
  const t = {
    warning: "bg-warning/30 text-foreground",
    success: "bg-success/20 text-success",
    primary: "bg-accent text-accent-foreground",
  }[tone];
  return (
    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", t)}>{children}</span>
  );
}

export { Link };
