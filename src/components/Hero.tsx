import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-zinc-950" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange-400">
          {siteConfig.tagline}
        </p>
        <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Discover Jetour –{" "}
          <span className="text-orange-400">X70 Plus & Dashing</span>
        </h1>
        <p className="mb-4 text-2xl font-semibold text-gray-200 sm:text-3xl">
          Starting from {siteConfig.startingPrice}
        </p>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
          Experience premium SUVs at Lahore&apos;s authorized Jetour showroom
          in Gulberg III. Book your test drive today.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/vehicles"
            className="rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Explore Vehicles
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/30 px-8 py-3 font-semibold text-white transition-colors hover:border-orange-400 hover:text-orange-400"
          >
            Request Test Drive
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
