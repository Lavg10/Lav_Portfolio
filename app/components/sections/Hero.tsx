import Image from "next/image";
import FadeIn from "../ui/FadeIn";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <FadeIn>
        <div className="mb-8 h-32 w-32 overflow-hidden rounded-full border-4 border-accent/20 bg-card">
          <Image
            src="/logo.jpg"
            alt="Lab Gurung"
            width={128}
            height={128}
            className="h-full w-full object-cover"
          />
        </div>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Lab Gurung
        </h1>
      </FadeIn>
      <FadeIn delay={0.2}>
        <p className="mt-3 text-xl font-medium text-accent">Flutter Developer</p>
      </FadeIn>
      <FadeIn delay={0.3}>
        <p className="mt-4 max-w-xl text-muted leading-relaxed">
          Building scalable mobile applications with Flutter, REST APIs, Firebase,
          and Supabase. Focused on clean architecture and maintainable codebases.
        </p>
      </FadeIn>
      <FadeIn delay={0.4}>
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
      </FadeIn>
    </section>
  );
}
