import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
  showDots?: boolean;
}

export function Carousel({ children, className, showDots = true }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    
    const childWidth = el.firstElementChild?.clientWidth || 300;
    const gap = 24;
    setActiveIndex(Math.round(el.scrollLeft / (childWidth + gap)));
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener('scroll', checkScroll);
  }, [checkScroll]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const childWidth = el.firstElementChild?.clientWidth || 300;
    const gap = 24;
    const scrollAmount = direction === 'left' ? -(childWidth + gap) : childWidth + gap;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const childrenArray = React.Children.toArray(children);

  return (
    <div className={cn('relative', className)}>
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto no-scrollbar carousel-snap pb-4"
      >
        {children}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => scroll('left')}
        disabled={!canScrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-10 h-10 rounded-full bg-white dark:bg-grey-800 shadow-md flex items-center justify-center text-black dark:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition-transform z-10 cursor-pointer"
        aria-label="Scroll left"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => scroll('right')}
        disabled={!canScrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-10 h-10 rounded-full bg-white dark:bg-grey-800 shadow-md flex items-center justify-center text-black dark:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 transition-transform z-10 cursor-pointer"
        aria-label="Scroll right"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      {showDots && childrenArray.length > 0 && (
        <div className="flex justify-center gap-2 mt-6">
          {childrenArray.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                const childWidth = el.firstElementChild?.clientWidth || 300;
                const gap = 24;
                el.scrollTo({ left: i * (childWidth + gap), behavior: 'smooth' });
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === activeIndex
                  ? 'bg-green-500 w-6'
                  : 'bg-grey-300 dark:bg-grey-600 hover:bg-grey-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
