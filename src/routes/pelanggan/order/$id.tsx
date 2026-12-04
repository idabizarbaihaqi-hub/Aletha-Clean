import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Check, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { AppFrame, Badge, TopBar } from "@/components/aletha/ui";
import { OrderTimeline, RouteMap } from "@/components/aletha/order";
import { sampleOrder } from "@/components/aletha/data";

export const Route = createFileRoute("/pelanggan/order/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `Pesanan #${params.id} — ALETHA PRO CLEAN` },
      { name: "description", content: "Lacak status dan timeline pengerjaan pesanan Anda." },
      { property: "og:title", content: `Pesanan #${params.id} — ALETHA PRO CLEAN` },
      { property: "og:description", content: "Lacak status pesanan Anda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Order,
});

function Order() {
  const { id } = Route.useParams();
  const [tab, setTab] = useState<"aktif" | "riwayat">("aktif");
  const o = sampleOrder;
  return (
    <AppFrame>
      <TopBar title="Detail Order" />
      <div className="mx-4 grid grid-cols-2 rounded-xl bg-muted p-1 text-sm">
        {(["aktif", "riwayat"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              tab === t
                ? "rounded-lg bg-card py-2 font-semibold text-primary shadow-soft"
                : "py-2 text-muted-foreground"
            }
          >
            {t === "aktif" ? "Aktif (1)" : "Riwayat"}
          </button>
        ))}
      </div>
      {tab === "riwayat" ? (
        <div className="m-4 rounded-2xl border bg-card p-4 text-sm">
          <div className="flex justify-between">
            <b>#AC20261120</b>
            <Badge tone="success">Selesai</Badge>
          </div>
          Cleaning Sofa • 20 Nov 2026
        </div>
      ) : (
        <div className="flex-1 px-4 pb-6">
          <div className="mt-4 rounded-2xl border bg-card p-4 shadow-soft">
            <div className="flex items-start justify-between">
              <div className="text-lg font-bold">#{id}</div>
              <Badge>Menuju Lokasi</Badge>
            </div>
            <div className="font-bold">{o.service}</div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" /> {o.date} • {o.time}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-destructive" /> {o.address}
            </div>
          </div>
          <RouteMap />
          <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-lavender p-3">
            <img src={o.officer.avatar} alt="" className="size-12 rounded-full object-cover" />
            <div className="min-w-0">
              <div className="truncate font-semibold">{o.officer.name}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="size-3 fill-warning text-warning" /> {o.officer.rating} • Petugas
                Terverifikasi <Check className="size-3 text-success" />
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href={`tel:${o.officer.phone}`}
                aria-label="Telepon petugas"
                className="grid size-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground"
              >
                <Phone className="size-4" />
              </a>
              <a
                href={`https://wa.me/6281234567890`}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat petugas"
                className="grid size-10 place-items-center rounded-full bg-card text-primary shadow-soft"
              >
                <MessageCircle className="size-4" />
              </a>
            </div>
          </div>
          <OrderTimeline step={1} />
        </div>
      )}
    </AppFrame>
  );
}
