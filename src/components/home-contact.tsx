import { AUTHOR, SOCIAL_PROFILES } from "@/lib/seo";
import CopyEmail from "./copy-email";
import { Footer } from "./footer";
import { SoundToggle } from "./home-sounds";
import { RRSSLink } from "./rrss-link";

const profiles = ["GitHub", "LinkedIn", "X"] as const;

interface HomeContactProps {
  className?: string;
}

export default function HomeContact({ className }: HomeContactProps) {
  return (
    <section
      aria-labelledby="contact-label"
      className={`orchestration-element stagger-6 flex flex-col items-start gap-7 border-border border-t pt-12 text-neutral-600 dark:text-muted-foreground lg:col-start-1 lg:row-start-1 lg:border-t-0 lg:pt-0 lg:text-muted-foreground ${className ?? ""}`}
      id="contact"
    >
      <div className="relative w-full lg:grow">
        <h2
          className="pr-11 font-bold text-4xl max-[360px]:text-3xl text-foreground tracking-tight sm:text-5xl"
          id="contact-label"
        >
          Let’s connect!
        </h2>
        <SoundToggle />
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed sm:text-lg">
          Have a project in mind or want to talk about web animation? I’d love
          to hear from you.
        </p>
      </div>
      <CopyEmail email={AUTHOR.email} />
      <div className="flex flex-wrap items-center gap-3">
        {profiles.map((name) => (
          <RRSSLink href={SOCIAL_PROFILES[name]} key={name} size="large">
            {name}
          </RRSSLink>
        ))}
      </div>
      <Footer className="mt-3 mb-6 py-3.5 md:mb-0 lg:mt-0 lg:py-0" />
    </section>
  );
}
