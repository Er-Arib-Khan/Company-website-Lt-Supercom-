import { Mail, Phone, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "Talent Acquisition", href: "#services" },
    { label: "Workforce Solutions", href: "#services" },
    { label: "HR Consulting", href: "#services" },
    { label: "Executive Search", href: "#services" },
    { label: "RPO Services", href: "#services" },
  ],
  Industries: [
    { label: "Information Technology", href: "#industries" },
    { label: "Finance", href: "#industries" },
    { label: "Logistics", href: "#industries" },
    { label: "Healthcare", href: "#industries" },
  ],
};

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[hsl(215,40%,10%)] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="py-14 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1" data-testid="footer-brand">
            <div className="mb-4">
              <div className="inline-flex rounded-md bg-white/10 px-3 py-2">
                <img
                  src="/lt-supercom-logo.jpeg"
                  alt="LT Supercom"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-5">
              Building careers and empowering businesses through strategic talent
              acquisition and workforce consulting.
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="LinkedIn"
                data-testid="link-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Twitter"
                data-testid="link-twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@ltsupercom.com"
                className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Email"
                data-testid="link-footer-email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} data-testid={`footer-links-${category.toLowerCase()}`}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="text-white/55 hover:text-white text-sm transition-colors text-left"
                      data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-white/40 text-sm" data-testid="footer-copyright">
            &copy; {new Date().getFullYear()} LT Supercom. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors" data-testid="link-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors" data-testid="link-terms">
              Terms of Service
            </a>
          </div>
          <div className="flex items-center gap-3 text-white/40 text-xs">
            <div className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" />
              <span>info@ltsupercom.com</span>
            </div>
            <span>&bull;</span>
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span>+1 (800) 555-0190</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
