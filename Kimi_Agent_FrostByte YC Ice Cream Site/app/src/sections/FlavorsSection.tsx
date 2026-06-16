import { SectionTitle } from '@/components/SectionTitle';
import { FlavorCard } from '@/components/FlavorCard';
import { flavors } from '@/data';

export function FlavorsSection() {
  return (
    <section
      id="flavors"
      className="py-20 md:py-32 bg-white dark:bg-black"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <SectionTitle
          title="Find Your Perfect Flavor"
          subtitle="From classic favorites to unique creations, there's a FrostByte for everyone."
        />

        {/* Flavor Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flavors.map((flavor, index) => (
            <FlavorCard key={flavor.id} flavor={flavor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
