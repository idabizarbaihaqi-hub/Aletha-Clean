import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronRight,
  Gift,
  Home,
  LogOut,
  MapPin,
  ReceiptText,
  UserRound,
} from "lucide-react";
import {
  AppFrame,
  AppHeader,
  Badge,
  BottomNav,
  SectionTitle,
  SeeAll,
  ServiceIcon,
} from "@/components/aletha/ui";
import { IMG, rupiah, sampleOrder, services } from "@/components/aletha/data";

export const Route = createFileRoute("/pelanggan/")({
  head: () => ({
    meta: [
      { title: "Beranda — ALETHA PRO CLEAN" },
      {
        name: "description",
        content: "Pesan layanan cleaning rumah, kost, apartemen dan lainnya.",
      },
      { property: "og:title", content: "Beranda — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Rumah Bersih, Hidup Lebih Nyaman." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pelanggan,
});

const nav = [
  { key: "beranda", label: "Beranda", icon: Home },
  { key: "pesanan", label: "Pesanan", icon: CalendarDays },
  { key: "notif", label: "Notifikasi", icon: Bell, badge: 1 },
  { key: "akun", label: "Akun", icon: UserRound },
];

function Pelanggan() {
  const [tab, setTab] = useState("beranda");
  return (
    <AppFrame>
      <AppHeader count={1} />
      <main className="flex-1 px-4 pb-6">
        {tab === "beranda" && <Beranda />}
        {tab === "pesanan" && <Pesanan />}
        {tab === "notif" && <Notif />}
        {tab === "akun" && <Akun />}
      </main>
      <BottomNav items={nav} active={tab} onChange={setTab} />
    </AppFrame>
  );
}

function Beranda() {
  const navigate = useNavigate();
  return (
    <>
      <p className="mb-3 text-sm text-muted-foreground">
        Halo, <span className="font-semibold text-foreground">Siti Rahma</span> 👋
      </p>
      <div className="relative h-40 overflow-hidden rounded-3xl bg-gradient-primary shadow-soft">
        <img
          src={IMG.room}
          alt=""
          className="absolute inset-y-0 right-0 h-full w-3/5 object-cover opacity-90 [mask-image:linear-gradient(to_right,transparent,black_40%)]"
        />
        <div className="relative p-5 text-primary-foreground">
          <h2 className="text-xl font-bold leading-snug">
            Rumah Bersih,
            <br />
            Hidup Lebih Nyaman
          </h2>
          <Link
            to="/pelanggan/pesan/$id"
            params={{ id: "rumah" }}
            className="mt-3 inline-flex items-center gap-1 rounded-full bg-card px-4 py-2 text-xs font-semibold text-primary"
          >
            Pesan Sekarang <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="mt-5">
        <SectionTitle title="Layanan Kami" action={<SeeAll />} />
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {services.map((s) => (
          <button
            key={s.id}
            onClick={() => navigate({ to: "/pelanggan/pesan/$id", params: { id: s.id } })}
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-lavender px-1 py-3 text-center shadow-soft transition active:scale-95"
          >
            <ServiceIcon name={s.icon} className="size-7 text-primary" />
            <span className="whitespace-pre-line text-[10px] font-medium leading-tight">
              {s.short}
            </span>
          </button>
        ))}
      </div>

      <div className="relative mt-5 overflow-hidden rounded-3xl bg-gradient-primary p-5 text-primary-foreground shadow-soft">
        <h3 className="text-base font-bold leading-snug">
          Diskon Spesial
          <br />
          Untuk Pelanggan Baru
        </h3>
        <p className="mt-1 text-[11px] opacity-90">Hemat hingga</p>
        <p className="text-xl font-extrabold">Rp50.000</p>
        <button className="mt-2 rounded-full bg-card px-4 py-1.5 text-xs font-semibold text-primary">
          Claim Sekarang
        </button>
        <Gift
          className="absolute bottom-4 right-4 size-24 text-warning drop-shadow-lg"
          strokeWidth={1.5}
        />
      </div>

      <div className="mt-5">
        <SectionTitle title="Pesanan Saya" />
      </div>
      <OrderCard />
    </>
  );
}

function OrderCard() {
  return (
    <Link
      to="/pelanggan/order/$id"
      params={{ id: sampleOrder.id }}
      className="block rounded-2xl border bg-card p-4 shadow-soft"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="font-bold">#{sampleOrder.id}</div>
          <div className="text-sm font-semibold">{sampleOrder.service}</div>
        </div>
        <Badge>Menuju Lokasi</Badge>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <CalendarDays className="size-3.5" /> {sampleOrder.date} • {sampleOrder.time}
      </div>
      <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
        <MapPin className="size-3.5 text-destructive" /> {sampleOrder.address}
      </div>
    </Link>
  );
}

function Pesanan() {
  return (
    <>
      <SectionTitle title="Pesanan Saya" />
      <OrderCard />
      <div className="mt-3 rounded-2xl border bg-card p-4 opacity-80">
        <div className="flex justify-between">
          <span className="font-bold">#AC20261120</span>
          <Badge tone="success">Selesai</Badge>
        </div>
        <div className="text-sm font-semibold">Cleaning Sofa</div>
        <div className="text-xs text-muted-foreground">20 Nov 2026 • {rupiah(120000)}</div>
      </div>
    </>
  );
}

function Notif() {
  const items = [
    ["Petugas menuju lokasi", "Budi Santoso sedang menuju alamat Anda."],
    ["Promo pelanggan baru", "Hemat hingga Rp50.000 untuk pesanan pertama."],
  ];
  return (
    <>
      <SectionTitle title="Notifikasi" />
      {items.map(([t, d]) => (
        <div key={t} className="mb-3 flex gap-3 rounded-2xl bg-lavender p-4">
          <Bell className="mt-0.5 size-5 shrink-0 text-primary" />
          <div>
            <div className="text-sm font-semibold">{t}</div>
            <div className="text-xs text-muted-foreground">{d}</div>
          </div>
        </div>
      ))}
    </>
  );
}

function Akun() {
  return (
    <>
      <div className="flex items-center gap-4 rounded-3xl bg-gradient-primary p-5 text-primary-foreground shadow-soft">
        <img
          src={IMG.avatarW}
          alt=""
          className="size-16 rounded-full border-2 border-card object-cover"
        />
        <div>
          <div className="text-lg font-bold">Siti Rahma</div>
          <div className="text-xs opacity-90">siti.rahma@email.com</div>
          <div className="text-xs opacity-90">0812-1111-2222</div>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border bg-card p-4">
        <div className="mb-2 flex justify-between text-sm font-bold">
          Alamat Saya <button className="text-xs font-semibold text-primary underline">Ubah</button>
        </div>
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="mt-0.5 size-4 text-primary" />
          <div>
            <div className="font-semibold">Rumah</div>
            <div className="text-muted-foreground">Jl. Melati No. 12, Bandung</div>
          </div>
        </div>
      </div>
      <div className="mt-4 divide-y rounded-2xl border bg-card">
        {[
          ["Riwayat Pembayaran", ReceiptText],
          ["Promo Saya", Gift],
        ].map(([l, I]) => {
          const Icon = I as typeof Gift;
          return (
            <div key={l as string} className="flex items-center gap-3 p-4 text-sm">
              <Icon className="size-5 text-primary" />
              <span className="flex-1">{l as string}</span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </div>
          );
        })}
        <Link to="/" className="flex items-center gap-3 p-4 text-sm text-destructive">
          <LogOut className="size-5" /> Keluar
        </Link>
      </div>
    </>
  );
}
