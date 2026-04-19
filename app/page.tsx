import Image from "next/image";
import BlogInsightsSection from "./components/BlogInsightsSection";
import FooterSection from "./components/FooterSection";
import FaqSection from "./components/FaqSection";
import TestimonialsSection from "./components/TestimonialsSection";
import TrustSection from "./components/TrustSection";

export default function Home() {
  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#trust-section" },
    { label: "Blog", href: "#blog-section" },
    { label: "Reach Us", href: "#" },
  ];

  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-black text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 z-[1] bg-black/55" aria-hidden="true" />

        <div className="relative z-10 flex min-h-screen flex-col">
          <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-6">
            <a
              href="#"
              className="flex items-center gap-3 text-3xl tracking-tight text-white [font-family:var(--font-instrument-serif)]"
            >
              <Image
                src="/logo.png"
                alt="coreevolve logo"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
                priority
              />
              <span>coreevolve</span>
            </a>

            <div className="hidden items-center gap-10 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white transition-opacity hover:opacity-80"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="liquid-glass rounded-full px-6 py-2.5 text-sm text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              Signup
            </button>
          </nav>

          <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-40 text-center">
            <h1 className="animate-fade-rise max-w-7xl text-5xl leading-[0.95] tracking-[-2.46px] text-white [font-family:var(--font-instrument-serif)] sm:text-7xl md:text-8xl">
              You Don&rsquo;t Have to Handle It Alone
            </h1>

            <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              Connect with licensed therapists and start real conversations
              about what you&apos;re going through securely and confidentially.
            </p>

            <button
              type="button"
              className="liquid-glass animate-fade-rise-delay-2 mt-12 rounded-full px-14 py-5 text-base text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              Get Started
            </button>
          </main>
        </div>
      </section>

      <div id="trust-section">
        <TrustSection />
      </div>
      <div id="blog-section">
        <BlogInsightsSection />
      </div>
      <FaqSection />
      <TestimonialsSection />
      <FooterSection />
    </>
  );
}
