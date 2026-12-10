import { ClassicBottomNav, ClassicHeader, ClassicSidebar } from "@/components/classic/classic-shell";
import { AppHeader } from "@/components/shell/app-header";
import { BottomNav } from "@/components/shell/bottom-nav";
import { ThemeSwitch } from "@/components/theme-switch";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ThemeSwitch classic={<ClassicHeader />} modern={<AppHeader />} />
      <div className="classic:lg:grid classic:lg:grid-cols-[244px_minmax(0,1fr)] classic:lg:gap-4 classic:lg:px-4 classic:lg:pt-20">
        <ThemeSwitch classic={<ClassicSidebar />} modern={null} />
        <main className="px-4 pt-4 pb-28 classic:lg:col-start-2 classic:lg:px-0 classic:lg:pt-0 classic:lg:pb-12">{children}</main>
      </div>
      <ThemeSwitch classic={<ClassicBottomNav />} modern={<BottomNav />} />
    </>
  );
}
