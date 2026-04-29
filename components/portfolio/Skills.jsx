const skills = [
  {
    name: "HTML",
    icon: "🌐",
    level: 90,
    desc: "Semantic, accessible markup for structured web pages.",
    color: "from-orange-400/20 to-orange-600/10",
    border: "border-orange-300/40",
  },
  {
    name: "CSS",
    icon: "🎨",
    level: 85,
    desc: "Styling, animations, and pixel-perfect layouts.",
    color: "from-blue-400/20 to-blue-600/10",
    border: "border-blue-300/40",
  },
  {
    name: "Tailwind CSS",
    icon: "💨",
    level: 85,
    desc: "Utility-first CSS for rapid, responsive UI development.",
    color: "from-cyan-400/20 to-cyan-600/10",
    border: "border-cyan-300/40",
  },
  {
    name: "Bootstrap",
    icon: "🅱️",
    level: 80,
    desc: "Component-based framework for fast, clean layouts.",
    color: "from-purple-400/20 to-purple-600/10",
    border: "border-purple-300/40",
  },
  {
    name: "React",
    icon: "⚛️",
    level: 75,
    desc: "Component-driven UIs with hooks and state management.",
    color: "from-sky-400/20 to-sky-600/10",
    border: "border-sky-300/40",
  },
  {
    name: "PHP",
    icon: "🐘",
    level: 70,
    desc: "Server-side scripting for dynamic web applications.",
    color: "from-indigo-400/20 to-indigo-600/10",
    border: "border-indigo-300/40",
  },
  {
    name: "SQL",
    icon: "🗄️",
    level: 72,
    desc: "Database queries, schemas, and data management.",
    color: "from-green-400/20 to-green-600/10",
    border: "border-green-300/40",
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-4">02 — Skills</p>
        <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-16 max-w-2xl text-balance">
          Tools I <em className="italic text-terracotta">work</em> with.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className={`group relative p-6 rounded-lg border ${skill.border} bg-gradient-to-br ${skill.color} 
                backdrop-blur-sm cursor-default
                transition-all duration-300 ease-out
                hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_hsl(20_14%_10%/0.15)]
                hover:border-terracotta/40`}
            >
              {/* Skill icon */}
              <div className="text-3xl mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                {skill.icon}
              </div>

              {/* Skill name */}
              <h3 className="font-serif text-xl text-ink mb-2 group-hover:text-terracotta transition-colors duration-300">
                {skill.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-ink-soft leading-relaxed mb-5">
                {skill.desc}
              </p>

              {/* Progress bar */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs text-ink-soft uppercase tracking-widest">
                  <span>Proficiency</span>
                  <span className="font-medium text-ink">{skill.level}%</span>
                </div>
                <div className="h-1 w-full bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-terracotta rounded-full transition-all duration-700 ease-out origin-left"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: "inset 0 1px 0 hsl(16 60% 52% / 0.2)" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
