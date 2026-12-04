import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  Home,
  LogOut,
  MapPin,
  UserRound,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import {
  AppFrame,
  AppHeader,
  Badge,
  BottomNav,
  PrimaryButton,
  SectionTitle,
  SeeAll,
} from "@/components/aletha/ui";
import { OrderTimeline, RouteMap } from "@/components/aletha/order";
import { IMG, rupiah, sampleOrder, timeline } from "@/components/aletha/data";

export const Route = createFileRoute("/petugas")({
  head: () => ({
    meta: [
      { title: "Dashboard Petugas — ALETHA PRO CLEAN" },
      { name: "description", content: "Kelola order dan pendapatan petugas ALETHA PRO CLEAN." },
      { property: "og:title", content: "Dashboard Petugas — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Kelola order dan pendapatan petugas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Petugas,
});

const nav = [
  { key: "beranda", label: "Beranda", icon: Home },
  { key: "order", label: "Order Saya", icon: CalendarDays },
  { key: "pendapatan", label: "Pendapatan", icon: Wallet },
  { key: "profil", label: "Profil", icon: UserRound },
];

function Petugas() {
  const [tab, setTab] = useState("beranda");
  const [online, setOnline] = useState(true);
  const [accepted, setAccepted] = useState(false);
  const [step, setStep] = useState(1);
  return (
    <AppFrame>
      <AppHeader count={2} avatar={IMG.avatarM} />
      <main className="flex-1 pb-6">
        {tab === "beranda" && (
          <>
            <div className="relative rounded-b-[2rem] bg-gradient-primary px-5 pb-14 pt-5 text-primary-foreground">
              <button
                onClick={() => setOnline(!online)}
                className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-semibold text-foreground"
              >
                <span
                  className={
                    online
                      ? "size-2 rounded-full bg-success"
                      : "size-2 rounded-full bg-muted-foreground"
                  }
                />
                {online ? "Online" : "Offline"}
              </button>
              <p className="text-lg font-semibold">Halo,</p>
              <p className="text-2xl font-bold">Budi Santoso 👋</p>
              <p className="mt-1 text-xs opacity-90">
                {online ? "Semangat bekerja hari ini!" : "Anda sedang offline, order tidak masuk."}
              </p>
            </div>
            <div className="relative z-[1] -mt-10 grid grid-cols-3 gap-2.5 px-4">
              {[
                [ClipboardList, "5", "Order Hari Ini"],
                [CheckCircle2, "3", "Selesai"],
                [Wallet, rupiah(375000), "Pendapatan"],
              ].map(([I, v, l]) => {
                const Icon = I as typeof Wallet;
                return (
                  <div
                    key={l as string}
                    className="flex flex-col items-center rounded-2xl bg-card p-3 text-center shadow-soft"
                  >
                    <Icon className="size-7 text-primary" />
                    <div className="mt-1 text-sm font-bold">{v as string}</div>
                    <div className="text-[10px] text-muted-foreground">{l as string}</div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 px-4">
              <SectionTitle title="Order Tersedia" action={<SeeAll />} />
              {online ? (
                <div className="rounded-2xl border bg-card p-4 shadow-soft">
                  <div className="flex justify-between">
                    <span className="font-bold">#AC20261205</span>
                    <Badge tone="success">Baru</Badge>
                  </div>
                  <div className="text-lg font-bold">Cleaning Rumah</div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="size-3.5" /> Hari ini, 13:00
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5 text-destructive" /> Jl. Melati No. 12, Bandung
                  </div>
                  <PrimaryButton
                    disabled={accepted}
                    onClick={() => {
                      setAccepted(true);
                      toast.success("Order diterima");
                      setTab("order");
                    }}
                    className="mt-3 h-10 disabled:opacity-60"
                  >
                    {accepted ? "Sudah Diterima" : "Terima Order"}
                  </PrimaryButton>
                </div>
              ) : (
                <p className="rounded-2xl bg-muted p-4 text-center text-sm text-muted-foreground">
                  Aktifkan status Online untuk melihat order.
                </p>
              )}
            </div>
          </>
        )}
        {tab === "order" && (
          <div className="px-4">
            <SectionTitle title="Order Saya" />
            {accepted ? (
              <div className="rounded-2xl border bg-card p-4 shadow-soft">
                <div className="flex justify-between">
                  <span className="font-bold">#{sampleOrder.id}</span>
                  <Badge>{timeline[step]?.label ?? "Selesai"}</Badge>
                </div>
                <div className="font-bold">{sampleOrder.service}</div>
                <div className="text-xs text-muted-foreground">
                  {sampleOrder.date} • {sampleOrder.time}
                </div>
                <RouteMap />
                <OrderTimeline step={step} />
                <PrimaryButton
                  disabled={step >= timeline.length}
                  onClick={() => setStep(step + 1)}
                  className="mt-4 disabled:opacity-60"
                >
                  {step >= timeline.length ? "Pekerjaan Selesai" : "Update Status"}
                </PrimaryButton>
              </div>
            ) : (
              <p className="rounded-2xl bg-muted p-4 text-center text-sm text-muted-foreground">
                Belum ada order aktif. Terima order di Beranda.
              </p>
            )}
          </div>
        )}
        {tab === "pendapatan" && (
          <div className="px-4">
            <div className="rounded-3xl bg-gradient-primary p-5 text-primary-foreground shadow-soft">
              <p className="text-xs opacity-90">Saldo Pendapatan</p>
              <p className="text-3xl font-bold">{rupiah(2450000)}</p>
              <button className="mt-3 rounded-full bg-card px-4 py-1.5 text-xs font-semibold text-primary">
                Tarik Saldo
              </button>
            </div>
            <div className="mt-4">
              <SectionTitle title="Riwayat" />
            </div>
            {[
              ["Cleaning Rumah", 125000],
              ["Cleaning Sofa", 100000],
              ["Cleaning Kost", 60000],
            ].map(([n, v]) => (
              <div
                key={n as string}
                className="mb-2 flex justify-between rounded-2xl border bg-card p-4 text-sm"
              >
                <span>{n as string}</span>
                <span className="font-semibold text-success">+{rupiah(v as number)}</span>
              </div>
            ))}
          </div>
        )}
        {tab === "profil" && (
          <div className="px-4">
            <div className="flex items-center gap-4 rounded-3xl bg-lavender p-5">
              <img src={IMG.avatarM} alt="" className="size-16 rounded-full object-cover" />
              <div>
                <div className="text-lg font-bold">Budi Santoso</div>
                <div className="text-xs text-muted-foreground">Petugas Terverifikasi • ⭐ 4.9</div>
                <div className="text-xs text-muted-foreground">Bandung</div>
              </div>
            </div>
            <Link
              to="/"
              className="mt-4 flex items-center gap-3 rounded-2xl border bg-card p-4 text-sm text-destructive"
            >
              <LogOut className="size-5" /> Keluar
            </Link>
          </div>
        )}
      </main>
      <BottomNav items={nav} active={tab} onChange={setTab} />
    </AppFrame>
  );
}
