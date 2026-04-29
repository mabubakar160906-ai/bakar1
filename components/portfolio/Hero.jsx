import { ArrowDownRight } from "lucide-react";
import portrait from "@/assets/portrait.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 md:pt-40 pb-16 px-6 md:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <p className="reveal text-xs uppercase tracking-[0.25em] text-ink-soft mb-8">
              Portfolio — 2026
            </p>
            <h1 className="reveal reveal-delay-1 font-serif text-[12vw] sm:text-[10vw] lg:text-[8.5vw] leading-[0.95] tracking-[-0.03em] text-balance">
              Building <em className="italic text-terracotta">fast</em>,
              <br /> responsive <br /> web experiences.
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8 reveal reveal-delay-2">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-sm bg-cream-deep">
              <img
                src={portrait}
                alt="Portrait of Muhammad Abubakar"
                width={1024}
                height={1280}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm md:text-base text-ink-soft leading-relaxed max-w-sm">
              I'm <span className="text-ink font-medium">Muhammad Abubakar</span> — a front-end developer based in Pakistan, crafting clean, responsive interfaces with modern web technologies.
            </p>
          </div>
        </div>

        <div className="reveal reveal-delay-3 mt-16 md:mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
          <a href="#work" className="group inline-flex items-center gap-3 text-sm uppercase tracking-widest">
            <span className="link-underline">Selected work</span>
            <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </a>
          <div className="flex items-center gap-8 text-xs text-ink-soft">
            <div>
              <div className="font-serif text-2xl text-ink">2+</div>
              <div className="uppercase tracking-widest mt-1">Projects</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-ink">6+</div>
              <div className="uppercase tracking-widest mt-1">Skills</div>
            </div>
            <div>
              <div className="font-serif text-2xl text-ink">100%</div>
              <div className="uppercase tracking-widest mt-1">Passion</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
