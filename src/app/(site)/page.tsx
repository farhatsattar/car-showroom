import Hero from "@/components/Hero";
import VehicleCard from "@/components/VehicleCard";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { vehicles } from "@/data/vehicles";
import { siteConfig } from "@/data/site";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Vehicles"
            subtitle="Explore the Jetour lineup — engineered for performance, comfort, and style."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            {vehicles.slice(0, 2).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} featured />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/vehicles"
              className="inline-block rounded-full border border-orange-500 px-8 py-3 font-semibold text-orange-400 transition-colors hover:bg-orange-500 hover:text-white"
            >
              View All Vehicles
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-zinc-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Request a Driving Experience"
            subtitle={`Fill out the form below and our team will schedule your test drive at our ${siteConfig.location} showroom.`}
          />
          <div className="mx-auto max-w-xl">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                title="Why Choose Us"
                subtitle={`${siteConfig.city}'s trusted authorized Jetour dealership with expert sales consultants and comprehensive after-sales support.`}
                centered={false}
              />
              <ul className="space-y-4">
                {[
                  "Authorized Jetour Dealership",
                  "Flexible Financing Options",
                  "Genuine Parts & Service",
                  "Expert Sales Consultants",
                  `Convenient ${siteConfig.location} Location`,
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-300">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/20 text-orange-400">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
              <h3 className="mb-6 text-xl font-bold text-white">Visit Our Showroom</h3>
              <div className="space-y-4 text-gray-400">
                <p className="flex items-start gap-3">
                  <span className="text-orange-400">📍</span>
                  {siteConfig.address}
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-orange-400">📞</span>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="hover:text-orange-400"
                  >
                    {siteConfig.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-orange-400">✉️</span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-orange-400"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              </div>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="mt-6 block w-full rounded-full bg-orange-500 py-3 text-center font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
