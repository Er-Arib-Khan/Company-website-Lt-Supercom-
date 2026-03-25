import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Dedicated to long-term partnerships",
  "Industry-specialized recruitment teams",
  "Data-driven talent matching process",
  "End-to-end workforce solutions",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-background" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <div className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4">
              About LT Supercom
            </div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-6"
              data-testid="heading-about"
            >
              Your Strategic Partner in Talent &amp; Business Growth
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6" data-testid="text-about-intro">
              LT Supercom is a full-service recruitment and consulting firm committed to
              bridging the gap between exceptional talent and high-performing organizations.
              With deep industry expertise and a people-first philosophy, we deliver results
              that matter.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8" data-testid="text-about-mission">
              Our mission is to empower careers and businesses alike — by understanding the
              unique needs of each client and candidate, and crafting tailored solutions that
              drive lasting success.
            </p>

            <ul className="space-y-3" data-testid="list-highlights">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Visual cards */}
          <div className="relative" data-testid="about-visual">
            {/* Main card */}
            <div className="bg-primary rounded-xl p-8 text-white">
              <div className="text-4xl font-bold mb-2">12+</div>
              <div className="text-white/70 text-sm uppercase tracking-widest mb-6">Years of Excellence</div>
              <p className="text-white/85 leading-relaxed">
                Over a decade of connecting professionals with opportunities and helping
                businesses build the teams they need to thrive in competitive markets.
              </p>
            </div>

            {/* Floating accent card */}
            <div className="mt-4 bg-accent rounded-xl p-6 text-white ml-8">
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-white/80 text-sm">Successful Placements</div>
              <div className="mt-4 text-white/80 text-sm leading-relaxed">
                Across IT, Finance, Logistics, Healthcare, and more.
              </div>
            </div>

            {/* Vision card */}
            <div className="mt-4 bg-card border border-card-border rounded-xl p-6 shadow-sm">
              <div className="text-sm font-semibold text-accent uppercase tracking-widest mb-2">Our Vision</div>
              <p className="text-foreground leading-relaxed">
                To be the most trusted recruitment and consulting partner for businesses
                building the future — and for professionals seeking meaningful careers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
