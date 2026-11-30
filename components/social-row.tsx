import { socials, type Social } from "@/lib/profile";

function SocialIcon({ kind }: { kind: Social["kind"] }) {
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-7A5.5 5.5 0 0 0 18.8 3.6 5.1 5.1 0 0 0 18.7 0S17.5-.4 15 1.5a13.3 13.3 0 0 0-7 0C5.5-.4 4.3 0 4.3 0a5.1 5.1 0 0 0-.1 3.6A5.5 5.5 0 0 0 2.7 7.4c0 5.5 3.2 6.7 6.2 7A3.4 3.4 0 0 0 8 17.1V22" />
      </svg>
    );
  }

  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.6 8.3v12M4.6 4.5v.1M9.6 20.3v-12h4v1.7a4 4 0 0 1 3.6-2c3.4 0 4.1 2.2 4.1 5.2v7.1M9.6 13c0-2.8 1.7-5 4.6-5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" className="icon-fill" />
    </svg>
  );
}

export function SocialRow() {
  return (
    <div className="social-row">
      <span>FIND ME</span>
      {socials.map((item) => (
        <a
          key={item.kind}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${item.label}: ${item.handle}`}
          title={`${item.label} — ${item.handle}`}
        >
          <SocialIcon kind={item.kind} />
        </a>
      ))}
    </div>
  );
}
