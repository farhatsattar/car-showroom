import VehicleCard from "@/components/VehicleCard";
import SectionHeading from "@/components/SectionHeading";
import { vehicles } from "@/data/vehicles";

import { siteConfig } from "@/data/site";

export const metadata = {
  title: `Vehicles | ${siteConfig.name}`,
  description: "Browse Jetour Dashing, X70 Plus, and T1 & T2 at our authorized Lahore showroom.",
};

export default function VehiclesPage() {
  return (
    <div className="bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Vehicle Lineup"
          subtitle="Discover the complete Jetour range — from urban SUVs to rugged pickups."
        />
        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </div>
  );
}
