import { reviews, type Review } from "@/data/reviews";

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="mx-3 w-[320px] shrink-0 rounded-2xl border border-white/10 bg-zinc-900 p-6 sm:w-[360px]">
      <div className="mb-3 flex gap-1">
        {Array.from({ length: review.rating }).map((_, i) => (
          <span key={i} className="text-orange-400">
            ★
          </span>
        ))}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-gray-300">
        &ldquo;{review.text}&rdquo;
      </p>
      <div>
        <p className="font-semibold text-white">{review.name}</p>
        <p className="text-xs text-orange-400">{review.vehicle}</p>
      </div>
    </article>
  );
}

export default function ReviewsMarquee() {
  const duplicated = [...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-zinc-950 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-zinc-950 to-transparent sm:w-24" />

      <div className="reviews-marquee flex w-max">
        {duplicated.map((review, index) => (
          <ReviewCard key={`${review.id}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}
