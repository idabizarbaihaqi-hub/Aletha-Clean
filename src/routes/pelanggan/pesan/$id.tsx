import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { CalendarDays, Clock, MapPin, Star } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, PrimaryButton, TopBar } from "@/components/aletha/ui";
import { rupiah, sampleOrder, services } from "@/components/aletha/data";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export const Route = createFileRoute("/pelanggan/pesan/$id")({
  loader: ({ params }) => {
    const s = services.find((x) => x.id === params.id);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Pemesanan"} — ALETHA PRO CLEAN` },
      { name: "description", content: "Pilih jadwal dan pesan layanan cleaning profesional." },
      { property: "og:title", content: `${loaderData?.name ?? "Pemesanan"} — ALETHA PRO CLEAN` },
      {
        property: "og:description",
        content: "Pilih jadwal dan pesan layanan cleaning profesional.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: () => <div className="p-8 text-center">Gagal memuat layanan.</div>,
  notFoundComponent: () => <div className="p-8 text-center">Layanan tidak ditemukan.</div>,
  component: Pesan,
});

const dates = ["Sab, 06 Des 2026", "Min, 07 Des 2026", "Sen, 08 Des 2026"];
const times = ["09:00 - 11:00", "13:00 - 15:00", "16:00 - 18:00"];

function Pesan() {
  const s = Route.useLoaderData();
  const navigate = useNavigate();
  const [date, setDate] = useState(dates[0] ?? "");
  const [time, setTime] = useState(times[0] ?? "");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const hemat = Math.round((1 - s.price / s.old) * 100);
  const cycle = (arr: string[], v: string) => arr[(arr.indexOf(v) + 1) % arr.length] ?? v;

  const handleOrder = async () => {
    setLoading(true);
    try {
      const orderNo = "AC" + Date.now().toString().slice(-8);
      const customerId = auth.currentUser?.uid || "guest";
      const docRef = await addDoc(collection(db, "orders"), {
        orderNo,
        customerId,
        workerId: null,
        serviceId: s.id,
        serviceName: s.name,
        price: s.price,
        scheduleDate: date,
        scheduleTime: time,
        address: sampleOrder.address,
        notes: note,
        status: "Menunggu Petugas",
        createdAt: serverTimestamp(),
      });

      toast.success("Pesanan berhasil dibuat!");
      navigate({ to: "/pelanggan/order/$id", params: { id: docRef.id } });
    } catch (error: unknown) {
      const err = error as Error;
      toast.error(err.message || "Gagal membuat pesanan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppFrame>
      <TopBar title="Pemesanan" />
      <div className="flex-1 px-4 pb-4">
        <img src={s.img} alt={s.name} className="h-44 w-full rounded-2xl object-cover" />
        <h2 className="mt-3 text-xl font-bold">{s.name}</h2>
        <p className="text-sm text-muted-foreground">Rumah lebih bersih, lebih nyaman</p>
        <p className="mt-1 flex items-center gap-1 text-sm">
          <Star className="size-4 fill-warning text-warning" /> {s.rating} ({s.reviews} ulasan)
        </p>
        <div className="mt-3 flex items-center gap-2 border-y py-3">
          <span className="text-xl font-bold text-primary">{rupiah(s.price)}</span>
          <span className="text-xs text-muted-foreground line-through">{rupiah(s.old)}</span>
          <span className="ml-auto rounded-full bg-warning/40 px-2.5 py-1 text-[11px] font-semibold">
            Hemat {hemat}%
          </span>
        </div>

        <h3 className="mt-4 font-bold">Pilih Jadwal</h3>
        <div className="mt-2 flex gap-2">
          <button
            onClick={() => setDate(cycle(dates, date))}
            className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium"
          >
            <CalendarDays className="size-4" /> {date}
          </button>
          <button
            onClick={() => setTime(cycle(times, time))}
            className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium"
          >
            <Clock className="size-4" /> {time}
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between border-t pt-3">
          <h3 className="font-bold">Alamat Lokasi</h3>
          <button className="text-xs font-semibold text-primary underline">Ubah</button>
        </div>
        <p className="mt-1 flex items-center gap-2 text-sm">
          <MapPin className="size-4" /> {sampleOrder.address}
        </p>

        <h3 className="mt-4 border-t pt-3 font-bold">Catatan Tambahan</h3>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          aria-label="Catatan Tambahan"
          placeholder="Contoh: fokus di ruang tamu..."
          className="mt-2 h-11 w-full rounded-xl border px-3 text-sm outline-hidden focus:border-primary"
        />
      </div>
      <div className="sticky bottom-0 border-t bg-card px-4 pb-5 pt-3">
        <div className="mb-3 flex justify-between">
          <span className="text-sm font-medium">Total Pembayaran</span>
          <span className="font-bold">{rupiah(s.price)}</span>
        </div>
        <PrimaryButton disabled={loading} onClick={handleOrder}>
          {loading ? "Memproses..." : "Pesan Sekarang"}
        </PrimaryButton>
      </div>
    </AppFrame>
  );
}
