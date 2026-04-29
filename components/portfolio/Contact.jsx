import { ArrowUpRight } from "lucide-react";

const socials = [
  { label: "Email", href: "mailto:abubakar@email.com", value: "abubakar@email.com" },
  { label: "GitHub", href: "#", value: "/muhammadabubakar" },
  { label: "LinkedIn", href: "#", value: "/in/abubakar" },
  { label: "WhatsApp", href: "#", value: "+92 XXX XXXXXXX" },
];

export const Contact = () => {
  return (
    <section id="contact" className="px-6 md:px-10 py-24 md:py-40 bg-ink text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <p className="text-xs uppercase tracking-[0.25em] text-cream/60 mb-6">04 — Contact</p>
        <h2 className="font-serif text-5xl sm:text-7xl md:text-[9vw] leading-[0.95] tracking-[-0.03em] text-balance max-w-5xl">
          Let's build something <em className="italic text-terracotta">together.</em>
        </h2>

        <div className="mt-16 grid md:grid-cols-12 gap-12">
          <div className="md:col-span-7">
            <a
              href="mailto:abubakar@email.com"
              className="group inline-flex items-center gap-3 text-2xl md:text-3xl font-serif"
            >
              <span className="link-underline" style={{ backgroundImage: "linear-gradient(hsl(var(--cream)), hsl(var(--cream)))" }}>
                abubakar@email.com
              </span>
              <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <p className="mt-6 text-cream/60 max-w-md leading-relaxed">
              Open to freelance projects and full-time opportunities. Have an idea or a project in mind? Let's talk.
            </p>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-6 content-start">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group border-t border-cream/15 pt-4"
              >
                <div className="text-xs uppercase tracking-widest text-cream/50 mb-2">{s.label}</div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-lg">{s.value}</span>
                  <ArrowUpRight size={16} className="opacity-60 transition-all group-hover:opacity-100 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-24 md:mt-32 pt-8 border-t border-cream/15 flex flex-wrap justify-between gap-4 text-xs text-cream/50 uppercase tracking-widest">
          <span>© 2026 Muhammad Abubakar</span>
          <span>Pakistan — Remote</span>
          <span>Built with React & Tailwind</span>
        </div>
      </div>
    </section>
  );
};
