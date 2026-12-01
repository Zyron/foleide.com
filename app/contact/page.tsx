import type { Metadata } from "next";
import { Mail, Phone, MapPin, Globe, Calendar, ExternalLink } from "lucide-react";
import { profile } from "@/lib/foleide-ai";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Get in touch with Lars Føleide for AI Engineering, AI Architecture, Tech Lead, or advisory opportunities.",
};

export default function ContactPage() {
  return (
    <div className="space-y-10 max-w-3xl">
      <header className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Get in Touch
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--text)" }}>
          Contact
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Open to full-time AI Engineering, AI Solutions Architecture, Tech Lead, and commercialization roles
          starting January 2027, as well as selected technical advisory conversations.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="p-5 rounded-2xl border flex items-start gap-3 hover:shadow-sm transition-shadow"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <Mail className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Email
            </div>
            <div className="font-semibold text-sm mt-0.5" style={{ color: "var(--text)" }}>
              {profile.email}
            </div>
          </div>
        </a>

        <a
          href="tel:+4798454499"
          className="p-5 rounded-2xl border flex items-start gap-3 hover:shadow-sm transition-shadow"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <Phone className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Phone
            </div>
            <div className="font-semibold text-sm mt-0.5" style={{ color: "var(--text)" }}>
              {profile.phone}
            </div>
          </div>
        </a>

        <div
          className="p-5 rounded-2xl border flex items-start gap-3"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <MapPin className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Location
            </div>
            <div className="font-semibold text-sm mt-0.5" style={{ color: "var(--text)" }}>
              {profile.location} (flexible for Oslo / hybrid / international)
            </div>
          </div>
        </div>

        <div
          className="p-5 rounded-2xl border flex items-start gap-3"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <Calendar className="w-5 h-5 mt-0.5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Availability
            </div>
            <div className="font-semibold text-sm mt-0.5" style={{ color: "var(--text)" }}>
              Full-time from January 2027
            </div>
          </div>
        </div>
      </div>

      <section
        className="p-6 rounded-2xl border space-y-3"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h2 className="text-base font-bold flex items-center gap-2" style={{ color: "var(--text)" }}>
          <Globe className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
          <span>Live Products &amp; Profiles</span>
        </h2>
        <div className="flex flex-wrap gap-3 text-sm">
          {[
            { label: "CalOne Calendar", href: profile.links.calone },
            { label: "Enry AS", href: profile.links.enry },
            { label: "Mexicano (NTNUI Padel)", href: profile.links.mexicano },
            { label: "LinkedIn", href: profile.links.linkedin },
            { label: "GitHub", href: profile.links.github },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border font-medium hover:underline"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)", color: "var(--accent)" }}
            >
              <span>{item.label}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
