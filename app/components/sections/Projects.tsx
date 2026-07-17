const PROJECTS = [
  {
    name: "SetuBooks (Jewellery App)",
    tech: ["Flutter", "Firebase", "REST APIs"],
    description:
      "A guide booking application with schedule management and booking conflict prevention. Integrated Firebase Authentication and Firestore for real-time data management.",
  },
  {
    name: "Futsal App",
    tech: ["Flutter", "REST APIs"],
    description:
      "A futsal booking and tournament management application with integrated REST APIs and tournament management features.",
  },
  {
    name: "Travel Guide App",
    tech: ["Flutter"],
    description:
      "A travel guide booking application with schedule management and booking conflict prevention.",
  },
];

import FadeIn from "../ui/FadeIn";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 id="projects-heading" className="text-2xl font-bold tracking-tight scroll-mt-24">
            Projects
          </h2>
        </FadeIn>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.1}>
              <div
                className="group rounded-2xl border border-border bg-background p-6 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714a2.25 2.25 0 0 0 .659 1.591L19 14.5m-4.25-5.486c.251.023.501.05.75.082M12 21a8.966 8.966 0 0 0 5.982-2.275M12 21a8.966 8.966 0 0 1-5.982-2.275M12 21c1.351 0 2.638-.21 3.846-.6M5.982 18.725A8.966 8.966 0 0 1 12 3c2.198 0 4.22.785 5.778 2.085M18.018 18.725A8.966 8.966 0 0 0 12 3c-2.198 0-4.22.785-5.778 2.085"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold">{project.name}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
