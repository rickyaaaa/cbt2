"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { ClassicIntro } from "@/components/classic/classic-intro";
import { StudyIllustration } from "@/components/auth/study-illustration";
import { BrandLogo } from "@/components/shell/brand-logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { agencies } from "@/lib/mock/home";
import { defaultUser, type TargetProgram } from "@/lib/store/app-store";
import { signInDemo, startNewAccount } from "@/lib/store/session";
import { cn } from "@/lib/utils";

type View = "intro" | "login" | 1 | 2 | 3;

const programs: { id: TargetProgram; note: string }[] = [
  { id: "CPNS", note: "Seleksi calon pegawai negeri sipil" },
  { id: "PPPK", note: "Pegawai pemerintah dengan perjanjian kerja" },
  { id: "BUMN", note: "Rekrutmen bersama perusahaan negara" },
  { id: "Kedinasan", note: "Sekolah tinggi dengan ikatan dinas" },
];

const field = "h-12 w-full rounded-[12px] border bg-card px-4 text-base";

function Choice({ name, label, note, checked, onSelect }: {
  name: string; label: string; note?: string; checked: boolean; onSelect: () => void;
}) {
  return (
    <label className={cn(
      "flex min-h-14 cursor-pointer items-center gap-3 rounded-card border bg-card px-4 py-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
      checked && "border-primary bg-primary-soft",
    )}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      <span className="flex-1">
        <span className="block text-sm font-semibold">{label}</span>
        {note && <span className="block text-xs text-muted-foreground">{note}</span>}
      </span>
      {checked && <Check className="size-5 text-primary" aria-hidden />}
    </label>
  );
}

export function WelcomeFlow() {
  const router = useRouter();
  const [view, setView] = useState<View>("intro");
  const [target, setTarget] = useState<TargetProgram | null>(null);
  const [agency, setAgency] = useState("");
  const [examDate, setExamDate] = useState(defaultUser.examDate);
  const [email, setEmail] = useState("");

  const enter = (signIn: () => void) => {
    signIn();
    const next = new URLSearchParams(window.location.search).get("next");
    // Hanya path internal yang diterima.
    router.replace(next && /^\/(?!\/)/.test(next) ? next : "/");
  };

  const back = () => setView(view === 2 ? 1 : view === 3 ? 2 : "intro");

  if (view === "intro") {
    return (
      <ThemeSwitch
        classic={<ClassicIntro onStart={() => setView(1)} onLogin={() => setView("login")} onGoogle={() => enter(() => signInDemo())} />}
        modern={
          <main className="flex min-h-dvh flex-col px-6 py-8">
            <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
              <BrandLogo className="text-2xl" />
              <StudyIllustration />
              <div>
                <h1 className="text-2xl font-extrabold text-balance">{site.tagline}</h1>
                <p className="mt-2 text-muted-foreground">Jawab tiga pertanyaan singkat, lalu mulai dari tryout gratis.</p>
              </div>
            </div>
            <div className="space-y-3">
              <Button size="lg" className="w-full" onClick={() => setView(1)}>Mulai kenalan</Button>
              <Button size="lg" variant="outline" className="w-full" onClick={() => enter(() => signInDemo())}>Masuk dengan Google</Button>
              <button type="button" onClick={() => setView("login")} className="min-h-11 w-full rounded-control text-sm">
                Sudah punya akun? <span className="font-bold text-primary">Masuk</span>
              </button>
            </div>
          </main>
        }
      />
    );
  }

  return (
    <main className="focus-width flex min-h-dvh flex-col px-6 py-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="-ml-3" aria-label="Kembali" onClick={back}><ArrowLeft aria-hidden /></Button>
        {typeof view === "number" && (
          <div className="flex flex-1 gap-1.5" role="img" aria-label={`Langkah ${view} dari 3`}>
            {[1, 2, 3].map((n) => <span key={n} className={cn("h-1.5 flex-1 rounded-full", n <= view ? "bg-primary" : "bg-border")} />)}
          </div>
        )}
      </div>

      {view === "login" && (
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); enter(() => signInDemo({ email })); }}>
          <h1 className="text-2xl font-extrabold">Masuk ke akunmu</h1>
          <p className="text-sm text-muted-foreground">Ini mode demo: email dan kata sandi apa pun bisa dipakai, dan kata sandi tidak disimpan.</p>
          <label className="block space-y-1.5 text-sm font-semibold">Email
            <input required type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@contoh.id" className={field} />
          </label>
          <label className="block space-y-1.5 text-sm font-semibold">Kata sandi
            <input required type="password" autoComplete="off" className={field} />
          </label>
          <Button type="submit" size="lg" className="w-full">Masuk</Button>
        </form>
      )}

      {view === 1 && (
        <fieldset className="mt-6 flex-1 space-y-3">
          <legend className="mb-4 text-2xl font-extrabold">Kamu sedang menyiapkan ujian apa?</legend>
          {programs.map((p) => <Choice key={p.id} name="target" label={p.id} note={p.note} checked={target === p.id} onSelect={() => setTarget(p.id)} />)}
        </fieldset>
      )}
      {view === 2 && (
        <fieldset className="mt-6 flex-1 space-y-2 pb-4">
          <legend className="mb-4 text-2xl font-extrabold">Instansi mana yang kamu impikan?</legend>
          {agencies.map((a) => <Choice key={a} name="agency" label={a} checked={agency === a} onSelect={() => setAgency(a)} />)}
        </fieldset>
      )}
      {view === 3 && (
        <div className="mt-6 flex-1">
          <h1 className="text-2xl font-extrabold">Kapan perkiraan ujianmu?</h1>
          <p className="mt-2 mb-5 text-sm text-muted-foreground">Belum ada jadwal resmi? Isi perkiraan dulu, nanti bisa diubah di Akun.</p>
          <label className="block space-y-1.5 text-sm font-semibold">Tanggal ujian
            <input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} className={field} />
          </label>
        </div>
      )}
      {typeof view === "number" && (
        <Button
          size="lg"
          className="sticky bottom-4 w-full"
          disabled={(view === 1 && !target) || (view === 2 && !agency) || (view === 3 && !examDate)}
          onClick={() => {
            if (view === 1) setView(2);
            else if (view === 2) setView(3);
            else enter(() => startNewAccount({ target: target ?? "CPNS", agency, examDate }));
          }}
        >
          {view === 3 ? "Masuk ke beranda" : "Lanjut"}
        </Button>
      )}
    </main>
  );
}
