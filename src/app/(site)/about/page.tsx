import SectionHeading from "@/components/SectionHeading";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import StatsGrid from "@/components/StatsGrid";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: `About Us | ${siteConfig.name}`,
  description: `Learn about Lahore's authorized Jetour showroom in Gulberg III.`,
};

export default function AboutPage() {
  return (
    <div className="bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Us"
          subtitle={`Your trusted partner for premium Jetour vehicles in ${siteConfig.city}.`}
        />

        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-gray-400">
          <p>
            <strong className="text-white">{siteConfig.name}</strong> is
            Lahore&apos;s authorized Jetour dealership, conveniently located in{" "}
            {siteConfig.address}. We are committed to delivering an exceptional
            car buying experience with genuine vehicles, expert guidance, and
            comprehensive after-sales support.
          </p>
          <p>
            As an authorized showroom, we offer the complete Jetour lineup
            including the Dashing, X70 Plus, and upcoming T1 & T2 models. Our
            team of trained professionals is dedicated to helping you find the
            perfect vehicle that matches your lifestyle and budget.
          </p>
          <p>
            Whether you&apos;re looking for a stylish urban SUV or a spacious
            family vehicle, we provide flexible financing options, trade-in
            services, and a state-of-the-art service center for all your
            maintenance needs.
          </p>
        </div>

        <StatsGrid />

        <div className="mt-20">
          <SectionHeading
            title="Customer Reviews"
            subtitle="See what our customers say about their Jetour experience with us."
          />
          <ReviewsMarquee />
        </div>
      </div>
    </div>
  );
}
