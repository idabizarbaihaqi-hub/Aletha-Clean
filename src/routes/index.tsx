import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { toast } from "sonner";
import { AppFrame, LogoMark, PrimaryButton } from "@/components/aletha/ui";
import { roleFromEmail } from "@/components/aletha/data";
import loginCleaner from "@/assets/login-cleaner.jpg.asset.json";
import splashCleaner from "@/assets/splash-cleaner.jpg.asset.json";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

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
      <LogoMark
        className={
          splash ? "mx-auto h-36 w-auto drop-shadow-md" : "mx-auto h-24 w-auto drop-shadow-sm"
        }
      />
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
        <div className="relative z-10 px-4 pt-[clamp(4rem,10vh,6rem)]">
          <BrandLockup splash />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[55%] overflow-hidden">
          <img
            src="/assets/aistudio/login-cleaner_ce0d8c36.jpg"
            alt="Petugas ALETHA PRO CLEAN tersenyum di ruang keluarga"
            className="h-full w-full object-cover object-top"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black 50%, transparent 95%)",
              maskImage: "radial-gradient(ellipse at 50% 20%, black 50%, transparent 95%)",
            }}
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2.5 rounded-full bg-card/90 px-4 py-2 shadow-soft backdrop-blur-xs">
            <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="text-xs font-bold text-primary">Memuat aplikasi...</span>
          </div>
        </div>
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
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const preload = new Image();
    preload.src = "/assets/aistudio/login-cleaner_ce0d8c36.jpg";
    if (sessionStorage.getItem("aletha-splash-seen")) {
      setShowSplash(false);
      return;
    }
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("aletha-splash-seen", "true");
      setShowSplash(false);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !pw) {
      toast.error("Masukkan email dan kata sandi");
      return;
    }
    setLoading(true);
    try {
      let userCredential;
      try {
        userCredential = await signInWithEmailAndPassword(auth, email, pw);
      } catch (signInErr: unknown) {
        const err = signInErr as { code?: string };
        if (
          email.trim().toLowerCase() === "id.abizarbaihaqi@gmail.com" &&
          (err.code === "auth/user-not-found" ||
            err.code === "auth/invalid-credential" ||
            err.code === "auth/wrong-password")
        ) {
          try {
            userCredential = await createUserWithEmailAndPassword(auth, email, pw);
          } catch {
            userCredential = await signInWithEmailAndPassword(auth, email, pw);
          }
        } else {
          throw signInErr;
        }
      }

      const user = userCredential.user;
      const userDocRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userDocRef);
      let role = roleFromEmail(email);
      if (email.trim().toLowerCase() === "id.abizarbaihaqi@gmail.com") {
        role = "admin";
      }
      if (userSnap.exists()) {
        if (email.trim().toLowerCase() === "id.abizarbaihaqi@gmail.com") {
          await setDoc(userDocRef, { role: "admin" }, { merge: true });
          role = "admin";
        } else {
          role = userSnap.data().role || role;
        }
      } else {
        await setDoc(userDocRef, {
          uid: user.uid,
          name: email.split("@")[0],
          email,
          role,
          createdAt: serverTimestamp(),
        });
      }
      toast.success("Berhasil masuk sebagai Admin");
      nav({ to: role === "admin" ? "/admin" : role === "petugas" ? "/petugas" : "/pelanggan" });
    } catch (error: unknown) {
      const err = error as Error;
      toast.error(err.message || "Gagal masuk. Periksa email dan kata sandi.");
    } finally {
      setLoading(false);
    }
  };

  if (showSplash) return <SplashScreen />;

  return (
    <AppFrame className="bg-card">
      <div className="flex flex-1 flex-col bg-auth">
        <div className="px-4 pt-[clamp(2rem,6vh,3.5rem)]">
          <BrandLockup />
        </div>
        <div className="relative mt-2 h-[clamp(10rem,24vh,13rem)] overflow-hidden">
          <img
            src="/assets/aistudio/login-cleaner_ce0d8c36.jpg"
            alt="Petugas ALETHA PRO CLEAN tersenyum di ruang keluarga"
            className="h-full w-full object-cover object-top"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 50%, transparent 95%)",
              maskImage: "radial-gradient(ellipse at 50% 40%, black 50%, transparent 95%)",
            }}
            fetchPriority="high"
          />
        </div>
        <form
          onSubmit={submit}
          className="relative z-10 -mt-3 flex flex-1 flex-col gap-3 rounded-t-[1.75rem] bg-card px-5 pb-5 pt-5 shadow-soft"
        >
          <label className="flex h-11 items-center gap-3 rounded-xl border-primary/15 bg-card px-4 shadow-soft focus-within:border-primary">
            <Mail className="size-5 shrink-0 text-primary" strokeWidth={2.2} />
            <input
              type="email"
              aria-label="Email"
              placeholder="Email Anda"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-hidden placeholder:font-semibold placeholder:text-muted-foreground"
            />
          </label>
          <label className="flex h-11 items-center gap-3 rounded-xl border-primary/15 bg-card px-4 shadow-soft focus-within:border-primary">
            <LockKeyhole className="size-5 shrink-0 text-primary" strokeWidth={2.2} />
            <input
              type={show ? "text" : "password"}
              aria-label="Kata Sandi"
              placeholder="Kata Sandi"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-hidden placeholder:font-semibold placeholder:text-muted-foreground"
            />
            <button
              type="button"
              aria-label="Tampilkan sandi"
              onClick={() => setShow(!show)}
              className="text-muted-foreground"
            >
              {show ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
            </button>
          </label>
          <PrimaryButton type="submit" className="mt-0.5 h-11 rounded-xl text-base font-bold">
            Masuk <ArrowRight className="size-5" />
          </PrimaryButton>
          <button
            type="button"
            onClick={() => toast("Tautan reset kata sandi telah dikirim ke email Anda")}
            className="self-end text-xs font-bold text-primary underline underline-offset-4"
          >
            Lupa Password?
          </button>
          <p className="pt-0.5 text-center text-xs font-semibold">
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
