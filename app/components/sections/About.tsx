import FadeIn from "../ui/FadeIn";

export default function About() {
  return (
    <section id="about" className="border-t border-border bg-card px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 id="about-heading" className="text-2xl font-bold tracking-tight scroll-mt-24">
            About Me
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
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
              {/* <InfoRow label="Phone" value="+977 9816681160" /> */}
              <InfoRow label="Email" value="dipeshg545@gmail.com" />
              <InfoRow label="Degree" value="BCA, Tribhuvan University" />
            </div>
          </div>
        </FadeIn>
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
