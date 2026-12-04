import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  BarChart3,
  ClipboardList,
  Clock,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  UserCheck,
  UserRound,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { AppFrame, Badge, BottomNav, SectionTitle, SeeAll } from "@/components/aletha/ui";
import { rupiah } from "@/components/aletha/data";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin — ALETHA PRO CLEAN" },
      { name: "description", content: "Kelola pelanggan, petugas, dan pesanan ALETHA PRO CLEAN." },
      { property: "og:title", content: "Dashboard Admin — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Panel admin ALETHA PRO CLEAN." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Admin,
});

const nav = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "pesanan", label: "Pesanan", icon: ClipboardList },
  { key: "pengguna", label: "Pengguna", icon: Users },
  { key: "laporan", label: "Laporan", icon: BarChart3 },
  { key: "pengaturan", label: "Pengaturan", icon: Settings },
];

const pending = [
  { n: "Dewi Lestari", c: "Bandung" },
  { n: "Agus Pratama", c: "Cimahi" },
];

function Admin() {
  const [tab, setTab] = useState("dashboard");
  const [userTab, setUserTab] = useState<"pelanggan" | "petugas">("pelanggan");
  const [verified, setVerified] = useState<string[]>([]);
  const titles: Record<string, string> = {
    dashboard: "Dashboard Admin",
    pesanan: "Manajemen Pesanan",
    pengguna: "Manajemen Pengguna",
    laporan: "Laporan",
    pengaturan: "Pengaturan",
  };
  return (
    <AppFrame>
      <header className="flex items-center gap-3 px-4 py-4">
        <Menu className="size-5" />
        <h1 className="flex-1 text-lg font-bold">{titles[tab]}</h1>
        <Bell className="size-5" />
      </header>
      <main className="flex-1 px-4 pb-6">
        {tab === "dashboard" && (
          <>
            <div className="grid grid-cols-2 gap-3">
              {[
                [Users, "1.250", "Pelanggan", "bg-lavender"],
                [UserRound, "320", "Petugas", "bg-accent"],
                [UserCheck, "280", "Petugas Aktif", "bg-success/15"],
                [Clock, String(40 - verified.length), "Menunggu Verifikasi", "bg-warning/25"],
              ].map(([I, v, l, bg]) => {
                const Icon = I as typeof Users;
                return (
                  <div
                    key={l as string}
                    className={`flex flex-col items-center rounded-2xl p-4 text-center shadow-soft ${bg as string}`}
                  >
                    <Icon className="size-7 text-primary" />
                    <div className="mt-1 text-xl font-bold">{v as string}</div>
                    <div className="text-xs">{l as string}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5">
              <SectionTitle
                title="Statistik Pesanan"
                action={<SeeAll onClick={() => setTab("laporan")} />}
              />
            </div>
            <div className="flex items-center gap-5 rounded-2xl border bg-card p-4 shadow-soft">
              <div
                className="relative grid size-32 shrink-0 place-items-center rounded-full"
                style={{
                  background:
                    "conic-gradient(var(--chart-2) 0 70%, var(--primary) 70% 90%, var(--warning) 90% 100%)",
                }}
              >
                <div className="grid size-24 place-items-center rounded-full bg-card text-center">
                  <div>
                    <div className="text-xl font-bold">1.850</div>
                    <div className="text-[10px]">Total Pesanan</div>
                  </div>
                </div>
              </div>
              <ul className="flex-1 space-y-2 text-sm">
                {[
                  ["Selesai", "70%", "bg-chart-2"],
                  ["Diproses", "20%", "bg-primary"],
                  ["Pending", "10%", "bg-warning"],
                ].map(([l, p, c]) => (
                  <li key={l} className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${c}`} />
                    <span className="flex-1">{l}</span>
                    <b>{p}</b>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-3 rounded-2xl bg-gradient-primary p-4 text-primary-foreground shadow-soft">
              <p className="text-xs opacity-90">Pendapatan Bulan Ini</p>
              <p className="text-2xl font-bold">{rupiah(48750000)}</p>
            </div>
            <h2 className="mt-5 mb-3 text-base font-bold">Menu Kelola</h2>
            <div className="grid grid-cols-4 gap-2.5">
              {[
                [ClipboardList, "Pesanan", "pesanan"],
                [Users, "Pelanggan", "pengguna"],
                [UserRound, "Petugas", "pengguna-petugas"],
                [BarChart3, "Laporan", "laporan"],
              ].map(([I, l, k]) => {
                const Icon = I as typeof Users;
                return (
                  <button
                    key={l as string}
                    onClick={() => {
                      if (k === "pengguna-petugas") {
                        setUserTab("petugas");
                        setTab("pengguna");
                      } else {
                        setUserTab("pelanggan");
                        setTab(k as string);
                      }
                    }}
                    className="flex flex-col items-center gap-1.5 rounded-2xl bg-lavender py-3 text-[11px] font-medium shadow-soft"
                  >
                    <Icon className="size-6 text-primary" />
                    {l as string}
                  </button>
                );
              })}
            </div>
          </>
        )}
        {tab === "pesanan" &&
          [
            ["AC20261205", "Cleaning Rumah", "Menuju Lokasi", "warning"],
            ["AC20261204", "Cleaning Sofa", "Selesai", "success"],
            ["AC20261203", "Cleaning Kost", "Pending", "primary"],
          ].map(([id, s, st, t]) => (
            <div key={id} className="mb-3 rounded-2xl border bg-card p-4 shadow-soft">
              <div className="flex justify-between">
                <b>#{id}</b>
                <Badge tone={t as "warning"}>{st}</Badge>
              </div>
              <div className="text-sm">{s}</div>
              <div className="text-xs text-muted-foreground">
                Pelanggan: Siti Rahma • Petugas: Budi Santoso
              </div>
            </div>
          ))}
        {tab === "pengguna" && (
          <>
            <div className="mb-4 grid grid-cols-2 rounded-xl bg-muted p-1 text-sm">
              {(["pelanggan", "petugas"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setUserTab(t)}
                  className={
                    userTab === t
                      ? "rounded-lg bg-card py-2 font-semibold capitalize text-primary shadow-soft"
                      : "py-2 capitalize text-muted-foreground"
                  }
                >
                  {t}
                </button>
              ))}
            </div>
            {userTab === "pelanggan" ? (
              ["Siti Rahma", "Andi Wijaya", "Rina Marlina"].map((n) => (
                <div
                  key={n}
                  className="mb-2 flex items-center justify-between rounded-2xl border bg-card p-4 text-sm"
                >
                  <span className="font-medium">{n}</span>
                  <Badge tone="success">Aktif</Badge>
                </div>
              ))
            ) : (
              <>
                <SectionTitle title="Menunggu Verifikasi" />
                {pending.map(({ n, c }) => (
                  <div
                    key={n}
                    className="mb-2 flex items-center justify-between rounded-2xl border bg-card p-4 text-sm"
                  >
                    <div>
                      <div className="font-medium">{n}</div>
                      <div className="text-xs text-muted-foreground">{c}</div>
                    </div>
                    {verified.includes(n) ? (
                      <Badge tone="success">Terverifikasi</Badge>
                    ) : (
                      <button
                        onClick={() => {
                          setVerified([...verified, n]);
                          toast.success(`${n} diverifikasi`);
                        }}
                        className="flex items-center gap-1 rounded-full bg-gradient-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                      >
                        <ShieldCheck className="size-3.5" /> Verifikasi
                      </button>
                    )}
                  </div>
                ))}
                <div className="mt-4">
                  <SectionTitle title="Petugas Aktif" />
                </div>
                <div className="flex items-center justify-between rounded-2xl border bg-card p-4 text-sm">
                  <span className="font-medium">Budi Santoso</span>
                  <Badge tone="success">Online</Badge>
                </div>
              </>
            )}
          </>
        )}
        {tab === "laporan" &&
          [
            ["Pesanan bulan ini", "1.850"],
            ["Pendapatan bulan ini", rupiah(48750000)],
            ["Rata-rata rating", "4.8"],
            ["Pelanggan baru", "142"],
          ].map(([l, v]) => (
            <div
              key={l}
              className="mb-2 flex justify-between rounded-2xl border bg-card p-4 text-sm"
            >
              <span>{l}</span>
              <b>{v}</b>
            </div>
          ))}
        {tab === "pengaturan" && (
          <div className="divide-y rounded-2xl border bg-card text-sm">
            {["Profil Admin", "Tarif Layanan", "Area Layanan", "Notifikasi"].map((l) => (
              <div key={l} className="p-4">
                {l}
              </div>
            ))}
            <Link to="/" className="flex items-center gap-2 p-4 text-destructive">
              <LogOut className="size-4" /> Keluar
            </Link>
          </div>
        )}
      </main>
      <BottomNav items={nav} active={tab} onChange={setTab} />
    </AppFrame>
  );
}
