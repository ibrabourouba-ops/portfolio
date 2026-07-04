import { Mail, Phone, MapPin } from "lucide-react";
import { Reveal } from "../animations/Reveal";
import { Card } from "../ui/Card";
import { ContactForm } from "../forms/ContactForm";
import { SITE } from "../../constants";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-primary">Contact</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink dark:text-paper sm:text-4xl">
          Let's build something together
        </h2>
        <p className="mt-3 max-w-lg text-ink/60 dark:text-paper/60">
          Have a project in mind or just want to say hi? My inbox is open.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal direction="right" className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
            { icon: MapPin, label: "Location", value: SITE.location, href: undefined },
          ].map(({ icon: Icon, label, value, href }) => (
            <Card key={label} className="flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary">
                <Icon size={19} />
              </div>
              <div>
                <p className="text-xs text-ink/40 dark:text-paper/40">{label}</p>
                {href ? (
                  <a href={href} className="text-sm font-medium text-ink dark:text-paper hover:text-primary">
                    {value}
                  </a>
                ) : (
                  <p className="text-sm font-medium text-ink dark:text-paper">{value}</p>
                )}
              </div>
            </Card>
          ))}
        </Reveal>

        <Reveal direction="left">
          <Card className="p-6 sm:p-8">
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
