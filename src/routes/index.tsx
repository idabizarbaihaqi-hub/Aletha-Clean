import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, LogoMark, PrimaryButton } from "@/components/aletha/ui";
import { roleFromEmail } from "@/components/aletha/data";
import loginCleaner from "@/assets/login-cleaner.jpg.asset.json";
import splashCleaner from "@/assets/splash-cleaner.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — ALETHA PRO CLEAN" },
      {
        name: "description",
        content: "Masuk ke ALETHA PRO CLEAN untuk memesan jasa cleaning profesional.",
      },
      { property: "og:title", content: "Masuk — ALETHA PRO CLEAN" },
      { property: "og:description", content: "Solusi Kebersihan, Hidup Lebih Nyaman." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Login,
});

function BrandLockup({ splash = false }: { splash?: boolean }) {
  return (
    <div className="text-center">
      <LogoMark className={splash ? "mx-auto h-36 w-44" : "mx-auto h-28 w-36"} />
      <h1
        className={`${splash ? "mt-2 text-[42px]" : "mt-1 text-[36px]"} font-extrabold leading-[0.95] tracking-tight text-logo`}
      >
        ALETHA
        <br />
        PRO CLEAN
      </h1>
      <p className={`${splash ? "mt-3" : "mt-2"} whitespace-nowrap text-sm font-bold text-primary`}>
        Solusi Kebersihan, Hidup Lebih Nyaman
      </p>
    </div>
  );
}

function SplashScreen() {
  return (
    <AppFrame className="bg-card">
      <div
        className="relative flex flex-1 flex-col overflow-hidden bg-auth"
        role="status"
        aria-label="Membuka ALETHA PRO CLEAN"
      >
        <div className="relative z-10 px-4 pt-[clamp(6.5rem,15vh,8rem)]">
          <BrandLockup splash />
        </div>
        <img
          src={splashCleaner.url}
          alt="Petugas ALETHA PRO CLEAN memberikan jempol di ruang keluarga"
          className="absolute inset-x-0 bottom-0 h-[50%] w-full object-cover object-top"
          fetchPriority="high"
        />
      </div>
    </AppFrame>
  );
}

function Login() {
  const nav = useNavigate();
  const [showSplash, setShowSplash] = useState(true);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const preload = new Image();
    preload.src = loginCleaner.url;
    if (sessionStorage.getItem("aletha-splash-seen")) {
      setShowSplash(false);
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("aletha-splash-seen", "true");
      setShowSplash(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !pw) {
      toast.error("Masukkan email dan kata sandi");
      return;
    }
    const role = roleFromEmail(email);
    nav({ to: role === "admin" ? "/admin" : role === "petugas" ? "/petugas" : "/pelanggan" });
  };

  if (showSplash) return <SplashScreen />;

  return (
    <AppFrame className="bg-card">
      <div className="flex flex-1 flex-col bg-auth">
        <div className="px-4 pt-[clamp(3.5rem,9vh,4.75rem)]">
          <BrandLockup />
        </div>
        <div className="mt-3 h-[clamp(13rem,29vh,15.5rem)] overflow-hidden">
          <img
            src={loginCleaner.url}
            alt="Petugas ALETHA PRO CLEAN tersenyum di ruang keluarga"
            className="h-full w-full object-cover object-top"
            fetchPriority="high"
          />
        </div>
        <form
          onSubmit={submit}
          className="relative z-10 -mt-4 flex flex-1 flex-col gap-3.5 rounded-t-[2rem] bg-card px-6 pb-6 pt-6 shadow-soft"
        >
          <label className="flex h-14 items-center gap-4 rounded-2xl border-primary/15 bg-card px-5 shadow-soft focus-within:border-primary">
            <Mail className="size-6 shrink-0 text-primary" strokeWidth={2.2} />
            <input
              type="email"
              aria-label="Email"
              placeholder="Email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-base font-semibold outline-hidden placeholder:font-semibold placeholder:text-muted-foreground"
            />
          </label>
          <label className="flex h-14 items-center gap-4 rounded-2xl border-primary/15 bg-card px-5 shadow-soft focus-within:border-primary">
            <LockKeyhole className="size-6 shrink-0 text-primary" strokeWidth={2.2} />
            <input
              type={show ? "text" : "password"}
              aria-label="Kata Sandi"
              placeholder="Kata Sandi"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-base font-semibold outline-hidden placeholder:font-semibold placeholder:text-muted-foreground"
            />
            <button
              type="button"
              aria-label="Tampilkan sandi"
              onClick={() => setShow(!show)}
              className="text-muted-foreground"
            >
              {show ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
            </button>
          </label>
          <PrimaryButton type="submit" className="mt-1 h-14 rounded-2xl text-lg font-bold">
            Masuk <ArrowRight className="size-6" />
          </PrimaryButton>
          <button
            type="button"
            onClick={() => toast("Tautan reset kata sandi telah dikirim ke email Anda")}
            className="self-end text-sm font-bold text-primary underline underline-offset-4"
          >
            Lupa Password?
          </button>
          <p className="pt-1 text-center text-sm font-semibold">
            Belum punya akun?{" "}
            <Link to="/daftar" className="font-bold text-primary underline underline-offset-4">
              Daftar Akun Baru
            </Link>
          </p>
        </form>
      </div>
    </AppFrame>
  );
}
