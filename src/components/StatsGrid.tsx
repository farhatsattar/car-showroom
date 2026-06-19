import StatCounter from "@/components/StatCounter";

const stats = [
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 3, suffix: "", label: "Vehicle Models" },
  { value: 10, suffix: "+", label: "Years Experience" },
];

export default function StatsGrid() {
  return (
    <div className="mt-16 grid gap-8 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-zinc-900 p-8 text-center"
        >
          <StatCounter value={stat.value} suffix={stat.suffix} />
          <p className="mt-2 text-gray-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
