import Image from "next/image";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-bold tracking-tight">
          LG
        </a>
        <div className="flex items-center gap-4">
          <ul className="hidden gap-6 text-sm font-medium text-muted sm:flex">
            {["About", "Experience", "Projects", "Skills", "Contact"].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="transition-colors hover:text-foreground"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <div className="mb-8 h-32 w-32 overflow-hidden rounded-full border-4 border-accent/20 bg-card">
        <Image
          src="/avatar.svg"
          alt="Lab Gurung"
          width={128}
          height={128}
          className="h-full w-full object-cover"
        />
      </div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Lab Gurung
      </h1>
      <p className="mt-3 text-xl font-medium text-accent">Flutter Developer</p>
      <p className="mt-4 max-w-xl text-muted leading-relaxed">
        Building scalable mobile applications with Flutter, REST APIs, Firebase,
        and Supabase. Focused on clean architecture and maintainable codebases.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href="#contact"
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
        >
          Get in Touch
        </a>
        <a
          href="mailto:dipeshg545@gmail.com"
          className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-card-hover"
        >
          dipeshg545@gmail.com
        </a>
      </div>
    </section>
  );
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="text-2xl font-bold tracking-tight scroll-mt-24">
      {title}
    </h2>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="about-heading" title="About Me" />
        <div className="mt-8 grid gap-12 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4 text-muted leading-relaxed">
            <p>
              Flutter Developer with hands-on experience developing mobile
              applications using Flutter, REST APIs, Firebase, Supabase, and
              Laravel. Skilled in building scalable applications, API
              integration, and implementing clean architecture for maintainable
              codebases.
            </p>
            <p>
              I&apos;ve worked across multiple roles — from internships at NCCS
              Software and Wabu Tech to a remote Flutter Developer position at
              NepFinity Technologies — where I shipped a published Play Store
              app and contributed to production-grade projects.
            </p>
          </div>
          <div className="space-y-4">
            <InfoRow label="Location" value="Kapurdhara, Kathmandu" />
            <InfoRow label="Phone" value="+977 9816681160" />
            <InfoRow label="Email" value="dipeshg545@gmail.com" />
            <InfoRow label="Degree" value="BCA, Tribhuvan University" />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted/70">
        {label}
      </span>
      <span className="text-sm">{value}</span>
    </div>
  );
}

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

function Experience() {
  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="experience-heading" title="Experience" />
        <div className="mt-8 space-y-8">
          {EXPERIENCE.map((job) => (
            <div
              key={job.role + job.company}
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
          ))}
        </div>
      </div>
    </section>
  );
}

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

function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="projects-heading" title="Projects" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <div
              key={project.name}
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
          ))}
        </div>
      </div>
    </section>
  );
}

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

function Skills() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="skills-heading" title="Skills" />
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

function Education() {
  return (
    <section id="education" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="education-heading" title="Education" />
        <div className="mt-8 rounded-2xl border border-border bg-background p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">
                Bachelor of Computer Application (BCA)
              </h3>
              <p className="text-sm text-accent">
                National College of Computer Studies, Tribhuvan University
              </p>
            </div>
            <span className="mt-1 text-sm font-mono text-muted sm:mt-0">
              2020 - 2025
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-5xl text-center">
        <SectionHeading id="contact-heading" title="Let&apos;s Work Together" />
        <p className="mt-4 max-w-md mx-auto text-muted leading-relaxed">
          I&apos;m always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:dipeshg545@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
              />
            </svg>
            Send an Email
          </a>
          <a
            href="tel:+9779816681160"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-card-hover"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
              />
            </svg>
            Call Me
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
      <p>
        &copy; {new Date().getFullYear()} Lab Gurung. Built with Next.js &amp;
        Tailwind CSS.
      </p>
    </footer>
  );
}
