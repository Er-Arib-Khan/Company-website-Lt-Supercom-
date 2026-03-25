import { Monitor, DollarSign, Truck, HeartPulse } from "lucide-react";

const industries = [
  {
    icon: Monitor,
    name: "Information Technology",
    description:
      "Software engineers, data scientists, DevOps specialists, product managers, and technology leadership roles across the full digital spectrum.",
    roles: ["Software Engineers", "Data Scientists", "DevOps & Cloud", "CTO / Tech Leadership"],
  },
  {
    icon: DollarSign,
    name: "Finance",
    description:
      "Connecting financial institutions and fintech companies with certified professionals in accounting, risk, compliance, and investment management.",
    roles: ["CFOs & Controllers", "Risk & Compliance", "Investment Analysts", "Fintech Specialists"],
  },
  {
    icon: Truck,
    name: "Logistics",
    description:
      "Building supply chain and operations teams for distributors, 3PLs, and global enterprises navigating complex logistics landscapes.",
    roles: ["Supply Chain Managers", "Operations Directors", "Procurement Leads", "Logistics Analysts"],
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    description:
      "Sourcing clinical and administrative professionals for hospitals, clinics, and healthcare technology companies with precision and care.",
    roles: ["Clinical Leaders", "Healthcare Admins", "Health IT Specialists", "Practice Managers"],
  },
];

export function Industries() {
  return (
    <section
      id="industries"
      className="py-24 bg-background"
      data-testid="section-industries"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-testid="industries-header">
          <div className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4">
            Industries We Serve
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-industries">
            Deep Expertise Across Key Sectors
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our specialized teams bring domain knowledge to every search,
            ensuring a precise match for your industry's unique demands.
          </p>
        </div>

        {/* Industry cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-testid="industries-grid">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className="group bg-card border border-card-border rounded-xl p-6 hover-elevate cursor-default transition-all duration-200"
                data-testid={`card-industry-${index}`}
              >
                {/* Icon with gradient bg */}
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-[hsl(215,70%,40%)] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-bold text-foreground mb-2 text-base" data-testid={`heading-industry-${index}`}>
                  {industry.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {industry.description}
                </p>

                {/* Role tags */}
                <div className="flex flex-wrap gap-1.5">
                  {industry.roles.map((role) => (
                    <span
                      key={role}
                      className="text-xs px-2 py-0.5 rounded-full bg-primary/8 text-primary font-medium"
                      data-testid={`tag-role-${role.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
