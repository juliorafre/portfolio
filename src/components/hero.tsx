import { cn } from "@/lib";
import ImageToVideo from "./header/image-to-video";
import { SoundToggle } from "./home-sounds";

interface HeroProps {
  className?: string;
  style?: React.CSSProperties;
}

const Hero = ({ className, style }: HeroProps) => (
  <div
    className={cn("relative flex w-full flex-col lg:grow", className)}
    style={style}
  >
    <h1 className="font-medium text-lg text-primary leading-tight lg:flex lg:grow lg:flex-col lg:justify-between lg:gap-10 lg:font-normal lg:text-[clamp(1.4rem,2vw,2.1rem)] lg:tracking-tight">
      <span className="block pr-11 max-lg:mb-2">
        Hi! I&apos;m <ImageToVideo /> Julio Ramirez
      </span>{" "}
      <span className="lg:text-pretty">
        Software Engineer focused on Frontend Web, <br className="lg:hidden" />
        based in Santiago, Chile
      </span>
    </h1>
    <SoundToggle className="lg:translate-y-[clamp(0.875rem,1.25vw,1.5rem)]" />
    <p className="mt-2 text-base text-muted-foreground lg:mt-6 lg:text-pretty lg:text-[clamp(1.25rem,1.75vw,1.875rem)] lg:leading-[1.3] lg:tracking-tight">
      Passionate about crafting performant,{" "}
      <span className="lg:text-foreground">interactive experiences</span>,
      blending design precision, scalable architecture, and{" "}
      <span className="lg:text-foreground">dynamic motion</span> into seamless
      digital products.
    </p>
  </div>
);

export default Hero;
