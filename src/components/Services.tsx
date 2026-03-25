import { Card, CardContent } from "@/components/ui/card";
import { Users, Network, ClipboardList, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Talent Acquisition",
    description:
      "We source, screen, and deliver top-tier candidates tailored to your organization's culture, goals, and technical requirements — from entry-level roles to C-suite executives.",
    features: ["Executive search", "Permanent placement", "Contract staffing", "Candidate assessment"],
  },
  {
    icon: Network,
    title: "Workforce Solutions",
    description:
      "Flexible workforce strategies that scale with your business. Whether you need contract teams, RPO services, or full outsourcing, we design solutions that keep you agile.",
    features: ["Recruitment Process Outsourcing", "Contract & temp staffing", "Team augmentation", "Workforce planning"],
  },
  {
    icon: ClipboardList,
    title: "HR Consulting",
    description:
      "Strategic HR guidance to optimize your people operations — from building HR frameworks and compensation structures to policy development and organizational design.",
    features: ["HR strategy & design", "Compensation benchmarking", "Policy development", "Organizational consulting"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-muted/40"
      data-testid="section-services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-testid="services-header">
          <div className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4">
            What We Offer
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-services">
            Comprehensive Recruitment &amp; Consulting Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From sourcing exceptional talent to building robust HR frameworks,
            we partner with you at every stage of your growth journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6" data-testid="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group relative overflow-hidden border-card-border hover-elevate cursor-default"
                data-testid={`card-service-${index}`}
              >
                {/* Accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />

                <CardContent className="pt-8 pb-6 px-6">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`heading-service-${index}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-sm text-foreground"
                        data-testid={`feature-${feat.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
