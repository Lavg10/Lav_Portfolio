import FadeIn from "../ui/FadeIn";

export default function Education() {
  return (
    <section id="education" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 id="education-heading" className="text-2xl font-bold tracking-tight scroll-mt-24">
            Education
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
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
        </FadeIn>
      </div>
    </section>
  );
}
