import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, HardHat, UserRound } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, PrimaryButton, TopBar } from "@/components/aletha/ui";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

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
  const navigate = useNavigate();
  const [jenis, setJenis] = useState<Jenis | null>(null);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [password, setPassword] = useState("");
  const [alamat, setAlamat] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !email || !hp || !password || !alamat) {
      toast.error("Semua field wajib diisi");
      return;
    }
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;
      const role = jenis === "petugas" ? "petugas" : "pelanggan";

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: nama,
        email,
        phone: hp,
        role,
        createdAt: serverTimestamp(),
      });

      if (jenis === "petugas") {
        await setDoc(doc(db, "workers", user.uid), {
          userId: user.uid,
          fullName: nama,
          email,
          whatsapp: hp,
          address: alamat,
          status: "pending",
          isOnline: false,
          createdAt: serverTimestamp(),
        });
        toast.success("Pendaftaran petugas terkirim. Menunggu verifikasi admin.");
      } else {
        toast.success("Akun pelanggan berhasil dibuat. Silakan masuk.");
      }
      navigate({ to: "/" });
    } catch (error: unknown) {
      const err = error as Error;
      toast.error(err.message || "Gagal mendaftarkan akun.");
    } finally {
      setLoading(false);
    }
  };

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
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              required
              aria-label="Nama Lengkap"
              placeholder="Nama Lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
            />
            <input
              required
              aria-label="Email"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
            />
            <input
              required
              aria-label="No. HP"
              placeholder="No. HP / WhatsApp"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
            />
            <input
              required
              aria-label="Kata Sandi"
              placeholder="Kata Sandi"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
            />
            <input
              required
              aria-label={jenis === "petugas" ? "Kota Domisili" : "Alamat"}
              placeholder={jenis === "petugas" ? "Kota Domisili" : "Alamat"}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="h-12 rounded-xl border bg-card px-4 text-sm outline-hidden focus:border-primary"
            />
            <PrimaryButton type="submit" disabled={loading} className="mt-3">
              {loading ? "Memproses..." : "Daftar"}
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
