import { SectionTitle } from '@/components/SectionTitle';
import { TestimonialCard } from '@/components/TestimonialCard';
import { Carousel } from '@/components/Carousel';
import { testimonials } from '@/data';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-32 bg-white dark:bg-black"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <SectionTitle
          title="What Our Customers Say"
          subtitle="Join thousands of happy ice cream lovers"
        />

        {/* Testimonials Carousel */}
        <div className="mt-16">
          <Carousel>
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
