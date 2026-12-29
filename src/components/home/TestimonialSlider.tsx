"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site";
import { HeartMotif } from "@/components/ui/Decor";

const ease = [0.22, 1, 0.36, 1] as const;

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % TESTIMONIALS.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const testimonial = TESTIMONIALS[index];

  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <HeartMotif className="mx-auto h-5 w-5 opacity-70" />
      <div className="relative mt-6 min-h-[220px] sm:min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.55, ease }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  className={`h-4 w-4 ${starIndex < testimonial.rating ? "fill-rose text-rose" : "text-gingham"}`}
                  strokeWidth={1.2}
                />
              ))}
            </div>
            <p className="mt-5 font-serif text-2xl leading-relaxed text-chocolate sm:text-[1.75rem]">
              “{testimonial.quote}”
            </p>
            <footer className="mt-5">
              <p className="text-[12px] uppercase tracking-[0.2em] text-chocolate">{testimonial.name}</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-chocolate/50">
                {testimonial.location} · {testimonial.label}
              </p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => setIndex((value) => (value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
          className="grid h-10 w-10 place-items-center rounded-full border border-gingham text-chocolate transition-colors hover:border-rose hover:text-rose"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((entry, dotIndex) => (
            <button
              key={entry.name}
              type="button"
              aria-label={`Go to testimonial ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className={`h-1.5 rounded-full transition-all duration-400 ${
                dotIndex === index ? "w-7 bg-rose" : "w-1.5 bg-gingham hover:bg-blush"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setIndex((value) => (value + 1) % TESTIMONIALS.length)}
          className="grid h-10 w-10 place-items-center rounded-full border border-gingham text-chocolate transition-colors hover:border-rose hover:text-rose"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      <p className="mt-5 text-center text-[10px] uppercase tracking-[0.16em] text-chocolate/40">
        Sample reviews shown for preview — verified customer reviews appear here once live
      </p>
    </div>
  );
}
