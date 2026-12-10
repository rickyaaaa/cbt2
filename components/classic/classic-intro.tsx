import { GraduationCap, LogIn, Sparkles } from "lucide-react";
import { BRAND_NAME, site } from "@/config/site";

interface Props {
  onStart: () => void;
  onLogin: () => void;
  onGoogle: () => void;
}

export function ClassicIntro({ onStart, onLogin, onGoogle }: Props) {
  return (
    <main className="fixed inset-0 overflow-y-auto bg-primary-deep text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(rgb(255_255_255/0.2)_1px,transparent_1px)] bg-size-[22px_22px] mask-[linear-gradient(#000,transparent_80%)]" aria-hidden />
      <div className="pointer-events-none fixed inset-x-0 -bottom-40 mx-auto size-[330px] rounded-full border border-white/20 lg:-bottom-52 lg:size-[440px]" aria-hidden />
      <div className="pointer-events-none fixed inset-x-0 -bottom-30 mx-auto size-[248px] rounded-full border border-white/20 lg:-bottom-38 lg:size-[330px]" aria-hidden />
      <div className="relative mx-auto flex min-h-full max-w-[552px] flex-col p-4">
        <p className="flex items-center gap-2 text-xl font-bold">
          <span className="grid size-8 place-items-center rounded-[8px] bg-white text-primary-deep"><GraduationCap className="size-5" aria-hidden /></span>{BRAND_NAME}
        </p>
        <div className="mt-[min(234px,27vh)]">
          <h1 className="text-[22px] leading-[1.3] font-extrabold text-balance lg:text-[28px]">{site.tagline}</h1>
          <p className="mt-3 text-sm leading-6 text-white/80">Ceritakan target dan jadwal ujianmu lewat tiga pertanyaan, lalu mulai dari tryout gratis.</p>
        </div>
        <div className="mt-11 pb-8 *:focus-visible:outline-white">
          <button type="button" onClick={onStart} className="flex h-[49px] w-full items-center justify-center gap-2 rounded-card bg-white text-sm font-bold text-primary-strong"><Sparkles className="size-4" aria-hidden />Mulai kenalan</button>
          <button type="button" onClick={onLogin} className="block h-11 w-full text-[13px] text-white/80">Sudah punya akun? <span className="font-semibold text-white">Masuk</span></button>
          <button type="button" onClick={onGoogle} className="flex h-[54px] w-full items-center justify-center gap-2 rounded-card border border-white/30 bg-white/10 text-sm font-bold"><LogIn className="size-5" aria-hidden />Masuk dengan Google</button>
        </div>
      </div>
    </main>
  );
}
