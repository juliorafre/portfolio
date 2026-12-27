import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { AUTHOR, SOCIAL_PROFILES } from "@/lib/seo";
import CopyEmail from "./copy-email";

const profiles = [
  { name: "GitHub", Icon: FaGithub, background: "bg-zinc-900" },
  { name: "LinkedIn", Icon: FaLinkedinIn, background: "bg-[#0a66c2]" },
  { name: "X", Icon: FaXTwitter, background: "bg-black" },
] as const;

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
      <ul className="flex flex-wrap gap-5">
        {profiles.map(({ name, Icon, background }) => (
          <li key={name}>
            <a
              className="group flex flex-col items-center gap-2 rounded-xl text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4"
              href={SOCIAL_PROFILES[name]}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span
                className={`grid size-16 place-items-center rounded-[28%] text-white motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-active:scale-95 sm:size-18 dark:ring-1 dark:ring-inset dark:ring-white/15 ${background}`}
              >
                <Icon aria-hidden="true" size={22} />
              </span>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
