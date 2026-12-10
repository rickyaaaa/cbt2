import { BannerCarousel } from "@/components/home/banner-carousel";
import { FeatureGrid } from "@/components/home/feature-grid";
import { GuestNotice, MemberSections } from "@/components/home/member-sections";

export default function HomePage() {
  return (
    <div className="space-y-5">
      <GuestNotice />
      <BannerCarousel />
      <FeatureGrid />
      <MemberSections />
    </div>
  );
}
