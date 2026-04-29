import { ArrowUpRight } from "lucide-react";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";

const projects = [
  {
    img: p1,
    year: "2025",
    title: "E-Commerce Website",
    tag: "React · Tailwind CSS · PHP · SQL",
    desc: "A full-featured online shopping platform with product listings, cart functionality, user authentication, and order management. Built with a responsive layout and smooth checkout flow.",
    highlights: ["Product catalog & search", "Shopping cart & checkout", "Admin dashboard", "MySQL database"],
  },
  {
    img: p2,
    year: "2026",
    title: "Appointment Booking System",
    tag: "React · Bootstrap · PHP · SQL",
    desc: "A clean and intuitive appointment scheduling system that lets users book, reschedule, and cancel appointments. Features real-time availability, email notifications, and an admin panel.",
    highlights: ["Real-time slot availability", "User & admin panels", "Booking management", "Responsive design"],
  },
];

export const Work = () => {
  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 md:mb-20">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-4">01 — Selected Work</p>
            <h2 className="font-serif text-4xl md:text-6xl tracking-tight max-w-2xl text-balance">
              A few <em className="italic text-terracotta">recent</em> projects.
            </h2>
          </div>
        </div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`grid md:grid-cols-12 gap-8 md:gap-12 items-center ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="md:col-span-7 group block relative overflow-hidden rounded-sm bg-cream-deep">
                <img
                  src={p.img}
                  alt={p.title}
                  width={1280}
                  height={896}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="md:col-span-5">
                <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-ink-soft mb-4">
                  <span>{p.year}</span>
                  <span className="h-px w-8 bg-border" />
                  <span>{p.tag}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl tracking-tight mb-4">{p.title}</h3>
                <p className="text-ink-soft leading-relaxed mb-6 max-w-md">{p.desc}</p>

                {/* Feature highlights */}
                <ul className="space-y-2 mb-6">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-ink-soft">
                      <span className="w-1.5 h-1.5 rounded-full bg-terracotta flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
