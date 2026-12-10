import { ClassicHome } from "@/components/classic/classic-home";
import { BannerCarousel } from "@/components/home/banner-carousel";
import { FeatureGrid } from "@/components/home/feature-grid";
import { GuestNotice, MemberSections } from "@/components/home/member-sections";
import { ThemeSwitch } from "@/components/theme-switch";

export default function HomePage() {
  return (
    <ThemeSwitch
      classic={<ClassicHome />}
      modern={
        <div className="space-y-5">
          <GuestNotice />
          <BannerCarousel />
          <FeatureGrid />
          <MemberSections />
        </div>
      }
    />
  );
}
