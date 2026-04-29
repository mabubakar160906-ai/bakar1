const items = [
  "HTML", "★", "CSS", "★", "Tailwind CSS", "★",
  "Bootstrap", "★", "React", "★", "PHP", "★", "SQL", "★",
];

export const Marquee = () => {
  return (
    <div className="border-y border-border bg-cream-deep/40 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-6">
        {[...items, ...items, ...items, ...items].map((it, i) => (
          <span
            key={i}
            className={`mx-8 font-serif text-2xl md:text-4xl ${
              it === "★" ? "text-terracotta" : "text-ink"
            }`}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
};
