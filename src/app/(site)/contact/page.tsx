import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: `Contact Us | ${siteConfig.name}`,
  description: "Contact our Jetour showroom in Gulberg III, Lahore. Request a test drive today.",
};

export default function ContactPage() {
  return (
    <div className="bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact Us"
          subtitle="Get in touch with our team or request a driving experience at our showroom."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 text-xl font-bold text-white">
              Request a Driving Experience
            </h3>
            <ContactForm />
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
              <h3 className="mb-6 text-xl font-bold text-white">
                Showroom Information
              </h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <span className="text-orange-400">📍</span>
                  {siteConfig.address}
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 transition-colors hover:text-orange-400"
                  >
                    <span className="text-orange-400">📞</span>
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-orange-400"
                  >
                    <span className="text-orange-400">✉️</span>
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">
              <h3 className="mb-4 text-xl font-bold text-white">
                Business Hours
              </h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex justify-between">
                  <span>Monday – Saturday</span>
                  <span>9:00 AM – 7:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>10:00 AM – 5:00 PM</span>
                </li>
              </ul>
            </div>

            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="block w-full rounded-full bg-orange-500 py-4 text-center text-lg font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Call Now — {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
