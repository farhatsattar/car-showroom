import SectionHeading from "@/components/SectionHeading";
import { pricingPlans } from "@/data/vehicles";
import Link from "next/link";

import { siteConfig } from "@/data/site";

export const metadata = {
  title: `Pricing | ${siteConfig.name}`,
  description: "View Jetour Dashing and X70 Plus pricing. Starting from PKR 7,899,000.",
};

export default function PricingPage() {
  return (
    <div className="bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Pricing"
          subtitle="Transparent pricing for all Jetour models. Contact us for current offers and financing options."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {pricingPlans.map((plan) => (
            <div
              key={plan.model}
              className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
            >
              <div className="bg-orange-500 px-6 py-4">
                <h3 className="text-xl font-bold text-white">{plan.model}</h3>
              </div>
              <div className="p-6">
                <ul className="space-y-4">
                  {plan.variants.map((variant) => (
                    <li
                      key={variant.name}
                      className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-gray-300">{variant.name}</span>
                      <span className="font-bold text-orange-400">
                        {variant.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-orange-500/30 bg-orange-500/10 p-8 text-center">
          <h3 className="mb-2 text-xl font-bold text-white">
            Special Offers Available
          </h3>
          <p className="mb-6 text-gray-400">
            Ask about our current promotions, trade-in options, and flexible
            installment plans.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-orange-500 px-8 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}
