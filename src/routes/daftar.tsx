import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, HardHat, UserRound } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, PrimaryButton, TopBar } from "@/components/aletha/ui";

export const Route = createFileRoute("/daftar")({
  head: () => ({
    meta: [
      { title: "Daftar Akun — ALETHA PRO CLEAN" },
      {
        name: "description",
        content: "Daftar sebagai pelanggan atau mitra petugas cleaning ALETHA PRO CLEAN.",
      },
      { property: "og:title", content: "Daftar Akun — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Daftar sebagai pelanggan atau petugas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Daftar,
});

type Jenis = "pelanggan" | "petugas";

function Daftar() {
  const [jenis, setJenis] = useState<Jenis | null>(null);
  const opts = [
    {
      k: "pelanggan" as const,
      t: "Daftar sebagai Pelanggan",
      d: "Pesan jasa cleaning untuk kebutuhan Anda",
      I: UserRound,
    },
    {
      k: "petugas" as const,
      t: "Daftar sebagai Petugas",
      d: "Bergabung sebagai mitra petugas cleaning",
      I: HardHat,
    },
  ];
  return (
    <AppFrame>
      <TopBar
        title={
          jenis ? (jenis === "pelanggan" ? "Daftar Pelanggan" : "Daftar Petugas") : "Daftar Akun"
        }
      />
      <div className="flex flex-1 flex-col px-6 pb-10">
        {!jenis ? (
          <>
            <p className="mx-auto max-w-60 text-center text-sm">
              Pilih jenis akun yang ingin Anda daftarkan
            </p>
            <div className="mt-8 flex flex-col gap-5">
              {opts.map(({ k, t, d, I }) => (
                <button
                  key={k}
                  onClick={() => setJenis(k)}
                  className="grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border bg-lavender p-5 text-left shadow-soft transition active:scale-[.98]"
                >
                  <div className="grid size-18 place-items-center rounded-2xl bg-card">
                    <I className="size-10 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg font-bold leading-tight">{t}</div>
                    <div className="mt-1 text-xs text-primary/80">{d}</div>
                  </div>
                  <ChevronRight className="size-5 text-primary" />
                </button>
              ))}
            </div>
            <p className="mt-16 text-center text-sm">
              Sudah punya akun?{" "}
              <Link to="/" className="font-semibold text-primary underline">
                Masuk di sini
              </Link>
            </p>
            <div className="-mx-6 mt-auto h-32 rounded-t-[60%] bg-gradient-primary opacity-80" />
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success(
                jenis === "petugas"
                  ? "Pendaftaran terkirim. Menunggu verifikasi admin."
                  : "Akun berhasil dibuat. Silakan masuk.",
              );
              setJenis(null);
            }}
            className="flex flex-col gap-3"
          >
            {[
              "Nama Lengkap",
              "Email",
              "No. HP",
              "Kata Sandi",
              ...(jenis === "petugas" ? ["Kota Domisili"] : ["Alamat"]),
            ].map((f) => (
              <input
                key={f}
                required
                aria-label={f}
                placeholder={f}
                type={f === "Kata Sandi" ? "password" : f === "Email" ? "email" : "text"}
                className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
              />
            ))}
            <PrimaryButton type="submit" className="mt-3">
              Daftar
            </PrimaryButton>
            <button type="button" onClick={() => setJenis(null)} className="text-sm text-primary">
              Ganti jenis akun
            </button>
          </form>
        )}
      </div>
    </AppFrame>
  );
}
