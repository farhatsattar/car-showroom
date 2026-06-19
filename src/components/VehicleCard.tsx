import Image from "next/image";
import Link from "next/link";
import type { Vehicle } from "@/data/vehicles";

type VehicleCardProps = {
  vehicle: Vehicle;
  featured?: boolean;
};

export default function VehicleCard({ vehicle, featured = false }: VehicleCardProps) {
  return (
    <article
      id={vehicle.id}
      className={`group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10 ${
        featured ? "lg:col-span-1" : ""
      }`}
    >
      <div className="relative h-84 overflow-hidden">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold text-white">
          {vehicle.badge}
        </span>
      </div>

      <div className="p-6">
        <h3 className="mb-4 text-2xl font-bold text-white">{vehicle.name}</h3>

        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Spec label="Displacement" value={vehicle.displacement} />
          <Spec label="Max Power (kW@rpm)" value={vehicle.maxPower} />
          <Spec label="Max Torque (Nm@rpm)" value={vehicle.maxTorque} />
        </div>

        <p className="mb-4 text-sm text-gray-400">{vehicle.description}</p>

        <div className="mb-6 flex flex-wrap gap-2">
          {vehicle.features.slice(0, 4).map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-gray-300"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-orange-400">{vehicle.price}</span>
          <Link
            href="/contact"
            className="text-sm font-semibold text-white transition-colors hover:text-orange-400"
          >
            Book Test Drive →
          </Link>
        </div>
      </div>
    </article>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-zinc-800/50 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
