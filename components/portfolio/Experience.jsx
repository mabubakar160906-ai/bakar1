const items = [
  {
    year: "2026 — Now",
    role: "Front-End Developer",
    company: "Freelance",
    note: "Building responsive web apps for clients using React, Tailwind, and PHP.",
  },
  {
    year: "2025",
    role: "E-Commerce Website",
    company: "Personal Project",
    note: "Full shopping platform with cart, checkout, and admin panel.",
  },
  {
    year: "2026",
    role: "Appointment Booking System",
    company: "Personal Project",
    note: "Scheduling system with real-time availability and user management.",
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-4">03 — Experience</p>
        <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-16 max-w-2xl text-balance">
          My <em className="italic text-terracotta">journey</em> so far.
        </h2>

        <ul className="divide-y divide-border border-y border-border">
          {items.map((it) => (
            <li
              key={it.role}
              className="group grid md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-8 transition-colors hover:bg-cream-deep/40 px-2 md:px-4 -mx-2 md:-mx-4"
            >
              <div className="md:col-span-3 text-sm text-ink-soft uppercase tracking-widest">{it.year}</div>
              <div className="md:col-span-4 font-serif text-xl md:text-2xl">{it.role}</div>
              <div className="md:col-span-2 text-ink-soft">{it.company}</div>
              <div className="md:col-span-3 text-sm text-ink-soft">{it.note}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
