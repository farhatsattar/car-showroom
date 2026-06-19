type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`text-gray-400 ${centered ? "mx-auto max-w-2xl" : ""}`}>
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-orange-500 ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}
