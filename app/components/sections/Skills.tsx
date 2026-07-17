const SKILL_CATEGORIES = [
  {
    title: "Languages",
    skills: ["Dart", "PHP", "Java", "SQL"],
  },
  {
    title: "Frameworks & Tools",
    skills: ["Flutter", "Firebase", "Supabase", "REST APIs", "Laravel"],
  },
  {
    title: "Soft Skills",
    skills: ["Communication", "Teamwork", "Leadership", "Time Management"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 id="skills-heading" className="text-2xl font-bold tracking-tight scroll-mt-24">
          Skills
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted/70">
                {cat.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
