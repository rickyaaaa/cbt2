"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award, Check, ChevronRight, CircleHelp, FileText, Info, LogOut, Package, Palette, ReceiptText,
  RotateCcw, ShieldCheck, Target, UserPen, type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { BRAND_NAME, whatsappUrl } from "@/config/site";
import { agencies } from "@/lib/mock/home";
import { getTryout } from "@/lib/mock/tryouts";
import { getExamQuestions } from "@/lib/mock/questions";
import { calculateScore } from "@/lib/scoring";
import { useAppStore, type DemoUser, type TargetProgram, type ThemeName } from "@/lib/store/app-store";
import { useAttemptStore } from "@/lib/store/attempt-store";
import { activeSubscriptions, usePurchaseStore } from "@/lib/store/purchase-store";
import { resetDemoData } from "@/lib/store/session";
import { cn, formatDate } from "@/lib/utils";

type Panel = "profile" | "target" | "theme" | "certificate" | "terms" | "privacy" | "about" | "reset";

const field = "mt-1.5 h-12 w-full rounded-[12px] border bg-card px-4 text-base font-normal";

const themes: { id: ThemeName; name: string; note: string; colors: string[]; radius: string }[] = [
  { id: "classic", name: "Classic", note: "Biru baja, kartu bergaris tipis, sidebar di desktop", colors: ["#4781b0", "#f59e0b", "#e8eef6"], radius: "6px" },
  { id: "modern", name: "Modern", note: "Hijau tua, kartu bergaris, tombol membulat", colors: ["#0e6b56", "#e9b949", "#f3f5f1"], radius: "12px" },
];

const documents: Record<"terms" | "privacy" | "about", { title: string; body: string[] }> = {
  terms: { title: "Syarat & Ketentuan", body: [
    "Dokumen ini contoh untuk keperluan demo dan perlu diganti dengan versi resmi sebelum aplikasi dirilis.",
    "Satu akun dipakai oleh satu orang. Paket berlaku sejak pembayaran berhasil sampai masa aktifnya habis.",
    "Soal dan pembahasan hanya untuk belajar pribadi, tidak untuk disebarkan ulang.",
  ] },
  privacy: { title: "Kebijakan Privasi", body: [
    "Dokumen ini contoh untuk keperluan demo dan perlu diganti dengan versi resmi sebelum aplikasi dirilis.",
    "Versi demo tidak punya server. Profil, jawaban, dan transaksi contoh hanya tersimpan di browser ini.",
    "Menghapus data situs di browser akan menghapus semuanya.",
  ] },
  about: { title: `Tentang ${BRAND_NAME}`, body: [
    `${BRAND_NAME} adalah prototype aplikasi persiapan seleksi ASN: tryout CAT, pembahasan, peringkat, dan kelas malam.`,
    "Aplikasi ini bukan milik pemerintah dan tidak terhubung dengan instansi mana pun.",
    "Versi 0.1.0, demo presentasi.",
  ] },
};

function ThemePicker() {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Pilih gaya tampilan</legend>
      {themes.map((t) => (
        <label key={t.id} className={cn(
          "flex min-h-20 cursor-pointer items-center gap-4 rounded-card border bg-card p-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
          theme === t.id && "border-primary bg-primary-soft",
        )}>
          <input type="radio" name="theme" className="sr-only" checked={theme === t.id} onChange={() => setTheme(t.id)} />
          <span className="flex gap-1" aria-hidden>
            {t.colors.map((c) => <span key={c} className="h-10 w-4 border border-black/10" style={{ background: c, borderRadius: t.radius }} />)}
          </span>
          <span className="flex-1">
            <span className="block font-bold">{t.name}</span>
            <span className="block text-sm text-muted-foreground">{t.note}</span>
          </span>
          {theme === t.id && <Check className="size-5 text-primary" aria-hidden />}
        </label>
      ))}
    </fieldset>
  );
}

function ProfileForm({ user, onDone }: { user: DemoUser; onDone: () => void }) {
  const update = useAppStore((s) => s.updateUser);
  return (
    <form className="space-y-4" onSubmit={(e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      update({ name: String(data.get("name")).trim() || user.name, email: String(data.get("email")), city: String(data.get("city")).trim() });
      onDone();
    }}>
      <label className="block text-sm font-semibold">Nama<input name="name" required defaultValue={user.name} className={field} /></label>
      <label className="block text-sm font-semibold">Email<input name="email" type="email" required defaultValue={user.email} className={field} /></label>
      <label className="block text-sm font-semibold">Kota<input name="city" defaultValue={user.city} className={field} /></label>
      <Button type="submit" size="lg" className="w-full">Simpan</Button>
    </form>
  );
}

function TargetForm({ user, onDone }: { user: DemoUser; onDone: () => void }) {
  const update = useAppStore((s) => s.updateUser);
  return (
    <form className="space-y-4" onSubmit={(e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      update({ target: String(data.get("target")) as TargetProgram, agency: String(data.get("agency")), examDate: String(data.get("examDate")) });
      onDone();
    }}>
      <label className="block text-sm font-semibold">Target
        <select name="target" defaultValue={user.target} className={field}>
          {(["CPNS", "PPPK", "BUMN", "Kedinasan"] satisfies TargetProgram[]).map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block text-sm font-semibold">Instansi impian
        <select name="agency" defaultValue={user.agency} className={field}>{agencies.map((a) => <option key={a}>{a}</option>)}</select>
      </label>
      <label className="block text-sm font-semibold">Perkiraan tanggal ujian<input name="examDate" type="date" required defaultValue={user.examDate} className={field} /></label>
      <Button type="submit" size="lg" className="w-full">Simpan</Button>
    </form>
  );
}

function Certificates({ user }: { user: DemoUser }) {
  const attempts = useAttemptStore((s) => s.attempts);
  const passed = attempts
    .filter((a) => a.submittedAt !== null)
    .map((a) => ({ a, score: calculateScore(getExamQuestions(a.tryoutId), a.answers) }))
    .filter(({ score }) => score.passed);
  if (passed.length === 0) return <p className="pb-4 text-sm text-muted-foreground">Lulus satu tryout untuk mendapat sertifikat latihan pertamamu.</p>;
  return (
    <ul className="space-y-3">
      {passed.map(({ a, score }) => (
        <li key={a.id} className="rounded-card border-2 border-primary p-5 text-center">
          <Award className="mx-auto size-8 text-primary" aria-hidden />
          <p className="mt-2 text-sm">Sertifikat latihan untuk</p>
          <p className="text-lg font-extrabold">{user.name}</p>
          <p className="text-sm">{getTryout(a.tryoutId)?.name}, skor {score.total}</p>
          <p className="mt-1 text-xs text-muted-foreground">{formatDate(a.startedAt)}. Bukan dokumen resmi seleksi ASN.</p>
        </li>
      ))}
    </ul>
  );
}

const panelMeta: Record<Panel, { title: string; description?: string }> = {
  profile: { title: "Edit Profil" },
  target: { title: "Target & Instansi Impian" },
  theme: { title: "Tampilan", description: "Bandingkan dua gaya. Perubahannya langsung terlihat." },
  certificate: { title: "Sertifikat" },
  terms: { title: documents.terms.title },
  privacy: { title: documents.privacy.title },
  about: { title: documents.about.title },
  reset: { title: "Reset data demo?", description: "Riwayat ujian dan transaksi kembali ke kondisi awal." },
};

const row = "flex min-h-14 w-full items-center gap-3 px-4 text-left text-sm font-medium -outline-offset-2";

function RowBody({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value?: string }) {
  return (
    <>
      <Icon className="size-5 shrink-0 text-primary" aria-hidden />
      <span className="flex-1">{label}</span>
      {value && <span className="text-muted-foreground">{value}</span>}
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
    </>
  );
}

export function AccountView() {
  const user = useAppStore((s) => s.user);
  const theme = useAppStore((s) => s.theme);
  const logout = useAppStore((s) => s.logout);
  const transactions = usePurchaseStore((s) => s.transactions);
  const [panel, setPanel] = useState<Panel | null>(null);
  // Isi sheet tetap ada selama animasi/penutupan, jadi simpan panel terakhir.
  const [shown, setShown] = useState<Panel>("profile");
  if (!user) return null;

  const active = activeSubscriptions(transactions)[0];
  const open = (p: Panel) => { setShown(p); setPanel(p); };
  const close = () => setPanel(null);
  const button = (p: Panel, icon: LucideIcon, label: string, value?: string) => (
    <button type="button" className={row} onClick={() => open(p)}><RowBody icon={icon} label={label} value={value} /></button>
  );

  return (
    <div className="space-y-4">
      <Card className="flex items-center gap-4 p-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-2xl font-extrabold text-primary-foreground" aria-hidden>{user.name.charAt(0)}</span>
        <div className="min-w-0">
          <h1 className="truncate text-lg font-extrabold">{user.name}</h1>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          <Badge tone={active ? "success" : "muted"} className="mt-2">{active ? active.pkg.name : "Belum ada paket aktif"}</Badge>
        </div>
      </Card>

      <Card className="divide-y overflow-hidden">
        {button("profile", UserPen, "Edit Profil")}
        {button("target", Target, "Target & Instansi Impian", user.target)}
        {button("theme", Palette, "Tampilan", themes.find((t) => t.id === theme)?.name)}
      </Card>
      <Card className="divide-y overflow-hidden">
        <Link href="/purchase?tab=aktif" className={row}><RowBody icon={Package} label="Paket Saya" /></Link>
        {button("certificate", Award, "Sertifikat")}
        <Link href="/purchase?tab=riwayat" className={row}><RowBody icon={ReceiptText} label="Riwayat Transaksi" /></Link>
      </Card>
      <Card className="divide-y overflow-hidden">
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className={row}><RowBody icon={CircleHelp} label="Bantuan / Chat Admin" /></a>
        {button("terms", FileText, "Syarat & Ketentuan")}
        {button("privacy", ShieldCheck, "Kebijakan Privasi")}
        {button("about", Info, "Tentang Aplikasi")}
        {button("reset", RotateCcw, "Reset data demo")}
      </Card>
      <Button variant="danger" size="lg" className="w-full" onClick={logout}><LogOut aria-hidden />Keluar</Button>

      <Sheet open={panel !== null} onOpenChange={(o) => !o && close()}>
        <SheetContent {...panelMeta[shown]}>
          <div className="pt-2">
            {shown === "profile" && <ProfileForm user={user} onDone={close} />}
            {shown === "target" && <TargetForm user={user} onDone={close} />}
            {shown === "theme" && <ThemePicker />}
            {shown === "certificate" && <Certificates user={user} />}
            {(shown === "terms" || shown === "privacy" || shown === "about") && (
              <div className="space-y-3 text-sm leading-relaxed">{documents[shown].body.map((p) => <p key={p}>{p}</p>)}</div>
            )}
            {shown === "reset" && (
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={close}>Batal</Button>
                <Button onClick={() => { resetDemoData(); close(); }}>Reset</Button>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
