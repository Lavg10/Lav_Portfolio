const EXPERIENCE = [
  {
    role: "Flutter Developer",
    company: "NepFinity Technologies",
    type: "Remote",
    period: "Nov 2025 - Present",
    bullets: [
      "Published the application on Google Play Store as SetuBooks (Jewellery App).",
      "Integrated REST APIs for authentication, data retrieval, and business operations.",
      "Designed scalable and maintainable application architecture.",
    ],
  },
  {
    role: "Flutter Intern",
    company: "Wabu Tech",
    type: "On-site",
    period: "Jun 2025 - Aug 2025",
    bullets: [
      "Developed Flutter applications following clean architecture and BLoC principles.",
      "Integrated Supabase for authentication, database, and real-time features.",
      "Contributed to the Bansawali project by implementing features and improvements.",
    ],
  },
  {
    role: "Flutter Intern",
    company: "NCCS Software",
    type: "",
    period: "Dec 2024 - Mar 2025",
    bullets: [
      "Assisted in Flutter application development and API integration.",
      "Collaborated using GitHub and participated in code reviews.",
      "Developed reusable components and maintained project documentation.",
    ],
  },
];

import FadeIn from "../ui/FadeIn";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 id="experience-heading" className="text-2xl font-bold tracking-tight scroll-mt-24">
            Experience
          </h2>
        </FadeIn>
        <div className="mt-8 space-y-8">
          {EXPERIENCE.map((job, i) => (
            <FadeIn key={job.role + job.company} delay={i * 0.1}>
              <div
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-card-hover"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="text-sm text-accent">
                      {job.company}
                      {job.type && (
                        <span className="text-muted"> · {job.type}</span>
                      )}
                    </p>
                  </div>
                  <span className="mt-1 text-sm font-mono text-muted sm:mt-0">
                    {job.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {job.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-3 text-sm text-muted leading-relaxed"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
