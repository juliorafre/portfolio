import { AUTHOR, SOCIAL_PROFILES } from "@/lib/seo";
import CopyEmail from "./copy-email";
import { RRSSLink } from "./rrss-link";

const profiles = ["GitHub", "LinkedIn", "X"] as const;

export default function HomeContact() {
  return (
    <section
      aria-labelledby="contact-label"
      className="orchestration-element stagger-6 flex flex-col items-start gap-7 border-border border-t pt-12 text-neutral-600 dark:text-muted-foreground"
      id="contact"
    >
      <div>
        <h2
          className="font-bold text-4xl text-foreground tracking-tight sm:text-5xl"
          id="contact-label"
        >
          Let’s connect!
        </h2>
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed sm:text-lg">
          Have a project in mind or want to talk about web animation? I’d love
          to hear from you.
        </p>
      </div>
      <CopyEmail email={AUTHOR.email} />
      <div className="flex flex-wrap items-center gap-3">
        {profiles.map((name) => (
          <RRSSLink
            href={SOCIAL_PROFILES[name]}
            key={name}
            platform="rrss"
            size="large"
          >
            {name}
          </RRSSLink>
        ))}
      </div>
    </section>
  );
}
