export const About = () => {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-32 bg-cream-deep/40 border-y border-border">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 md:gap-16">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.25em] text-ink-soft mb-4">02 — About</p>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-balance">
            A passionate <em className="italic text-terracotta">front-end</em> developer.
          </h2>
        </div>
        <div className="md:col-span-7 space-y-6 text-ink-soft leading-relaxed text-lg">
          <p>
            I'm Muhammad Abubakar, a front-end developer who loves building clean, fast, and responsive web interfaces. I focus on writing quality code and turning designs into smooth digital experiences.
          </p>
          <p>
            My toolkit spans HTML, CSS, Tailwind CSS, Bootstrap, React, PHP, and SQL — giving me the ability to build both the visual layer and connect it to real data. I care deeply about performance, accessibility, and making things that just work.
          </p>
        </div>
      </div>
    </section>
  );
};
