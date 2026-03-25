import { Shield, Target, Clock, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Precision Matching",
    description:
      "We go beyond resumes. Our consultants evaluate cultural fit, growth potential, and long-term alignment to ensure every placement is a lasting success.",
  },
  {
    icon: Shield,
    title: "Integrity First",
    description:
      "Honesty and transparency guide every engagement. We set realistic expectations, communicate openly, and always act in the best interest of both clients and candidates.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description:
      "Our proactive talent pipeline and streamlined process mean you get qualified candidates faster — without sacrificing quality or fit.",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description:
      "With a 98% client satisfaction rate and hundreds of successful placements, our track record speaks for itself across every industry we serve.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-24 bg-gradient-to-br from-[hsl(215,80%,18%)] via-[hsl(215,70%,22%)] to-[hsl(215,60%,28%)] relative overflow-hidden"
      data-testid="section-why-us"
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent/10 blur-3xl translate-x-1/4 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-white/5 blur-3xl -translate-x-1/4 translate-y-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-testid="why-us-header">
          <div className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" data-testid="heading-why-us">
            The LT Supercom Difference
          </h2>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            What sets us apart isn't just our process — it's our commitment to
            building relationships that create value for everyone involved.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="why-us-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover-elevate cursor-default"
                data-testid={`card-feature-${index}`}
              >
                <div className="w-11 h-11 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-white mb-2" data-testid={`heading-feature-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 text-center" data-testid="why-us-cta">
          <p className="text-white/70 mb-6">
            Ready to experience the difference? Let's start a conversation.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-8 py-3 rounded-md hover-elevate active-elevate-2 transition-all"
            data-testid="button-why-us-cta"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
}
