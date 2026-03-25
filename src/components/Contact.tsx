import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-muted/40"
      data-testid="section-contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16" data-testid="contact-header">
          <div className="inline-block text-sm font-semibold text-accent uppercase tracking-widest mb-4">
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="heading-contact">
            Let's Start a Conversation
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're looking to hire top talent or explore new career opportunities,
            our team is ready to help. Reach out and we'll respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6" data-testid="contact-info">
            {/* Info cards */}
            {[
              {
                icon: Mail,
                label: "Email Us",
                value: "info@ltsupercom.com",
                sub: "We respond within 24 hours",
                href: "mailto:info@ltsupercom.com",
                testId: "contact-email",
              },
              {
                icon: Phone,
                label: "Call Us",
                value: "+1 (800) 555-0190",
                sub: "Mon–Fri, 9am–6pm EST",
                href: "tel:+18005550190",
                testId: "contact-phone",
              },
              {
                icon: MapPin,
                label: "Our Office",
                value: "123 Business Ave, Suite 400",
                sub: "New York, NY 10001",
                href: null,
                testId: "contact-address",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-card border border-card-border rounded-xl p-5 flex items-start gap-4"
                  data-testid={item.testId}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-0.5">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-semibold text-foreground hover:text-primary transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-semibold text-foreground text-sm">{item.value}</div>
                    )}
                    <div className="text-xs text-muted-foreground mt-0.5">{item.sub}</div>
                  </div>
                </div>
              );
            })}

            {/* Separator note */}
            <div className="bg-primary rounded-xl p-5 text-white">
              <div className="font-semibold mb-2">Looking for talent or a job?</div>
              <p className="text-white/75 text-sm leading-relaxed">
                Tell us what you need in your message — whether you're an employer
                looking to hire or a candidate exploring new opportunities, we're here to help.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3" data-testid="contact-form-wrapper">
            {submitted ? (
              <div
                className="bg-card border border-card-border rounded-xl p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                data-testid="contact-success"
              >
                <CheckCircle2 className="w-14 h-14 text-accent mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Thank you for reaching out. A member of our team will be in touch
                  within one business day.
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  data-testid="button-send-another"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-card-border rounded-xl p-8 space-y-5"
                data-testid="contact-form"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" data-testid="label-name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email" data-testid="label-email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      required
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="company" data-testid="label-company">Company</Label>
                    <Input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      data-testid="input-company"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="subject" data-testid="label-subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Talent Acquisition Inquiry"
                      data-testid="input-subject"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" data-testid="label-message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your hiring needs or career goals..."
                    rows={5}
                    required
                    data-testid="input-message"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground"
                  size="lg"
                  data-testid="button-submit-contact"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
