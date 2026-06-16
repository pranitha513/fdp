import { Star } from 'lucide-react';
import type { Testimonial } from '@/data';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="min-w-[340px] w-[340px] bg-grey-100 dark:bg-grey-800 rounded-2xl p-8 transition-transform duration-300 hover:-translate-y-0.5 flex-shrink-0">
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-green-500 text-green-500" />
        ))}
      </div>
      <p className="mt-4 text-black dark:text-white/90 leading-relaxed italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <img
          src={testimonial.photo}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="font-semibold text-black dark:text-white text-sm">
            {testimonial.name}
          </p>
          <p className="text-grey-600 dark:text-white/50 text-sm">
            {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}
