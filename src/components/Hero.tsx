import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(215,80%,16%)] via-[hsl(215,70%,22%)] to-[hsl(215,60%,30%)]" />

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[hsl(27,95%,52%,0.08)] blur-3xl translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-[hsl(215,80%,50%,0.12)] blur-3xl -translate-x-1/3 translate-y-1/4" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Dark wash for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-8 animate-fade-in"
          data-testid="badge-hero-tagline"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Trusted Recruitment &amp; Consulting Partner
        </div>

        {/* Heading */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight tracking-tight mb-6 animate-fade-in-up"
          style={{ animationDelay: "100ms" }}
          data-testid="heading-hero"
        >
          Building Careers.
          <br />
          <span className="text-accent">Empowering Businesses.</span>
        </h1>

        {/* Subheading */}
        <p
          className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "250ms" }}
          data-testid="text-hero-subheading"
        >
          LT Supercom connects exceptional talent with forward-thinking organizations.
          From executive search to workforce strategy, we drive growth for both
          candidates and companies across industries.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "400ms" }}
        >
          <Button
            size="lg"
            className="bg-accent text-accent-foreground px-8"
            onClick={() => handleScroll("#contact")}
            data-testid="button-hero-get-started"
          >
            Get Started
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 px-8"
            onClick={() => handleScroll("#services")}
            data-testid="button-hero-our-services"
          >
            Our Services
          </Button>
        </div>

        {/* Stats row */}
        <div
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "550ms" }}
          data-testid="stats-row"
        >
          {[
            { value: "500+", label: "Placements Made" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "12+", label: "Years of Experience" },
            { value: "50+", label: "Partner Companies" },
          ].map((stat) => (
            <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => handleScroll("#about")}
          className="text-white/50 hover:text-white/80 transition-colors"
          aria-label="Scroll down"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
