import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ScreenFolders } from "@/components/home/ScreenFolders";

export function Hero() {
  const { hero } = siteConfig;
  const formatSubheader = (text: string) =>
    text.split(/(Growve|\n)/).map((part, index) => {
      if (part === "\n") return <br key={index} />;
      if (part === "Growve") return <strong key={index}>{part}</strong>;
      return part;
    });
  const subheader = formatSubheader(hero.subtext);
  const mobileSubheader = formatSubheader(hero.subtext.replace("\n", " "));

  return (
    <section className="home-hero font-sans flex flex-col items-center px-6 pt-24 text-center">
      <div className="mobile-home-intro">
        <h1>{hero.lines.join(" ")}</h1>
        <p className="font-normal">{mobileSubheader}</p>
        <Link href="/work" className="mobile-projects-button">View Projects <ArrowUpRight size={20} aria-hidden="true" /></Link>
      </div>
      <h1 className="desktop-home-copy max-w-[835px] text-[30px] leading-[1.3] font-medium text-foreground sm:text-[44px] sm:leading-[57.2px]">
        {hero.lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h1>

      <p className="desktop-home-copy mt-5 w-full max-w-[760px] font-sans text-base font-normal leading-[20.8px] text-muted-foreground">
        {subheader}
      </p>

      {/* Temporarily removed from the mobile homepage.
      <section id="mobile-projects" className="mobile-home-projects" aria-labelledby="mobile-projects-title">
        <h2 id="mobile-projects-title">Projects</h2>
        <ul className="mobile-projects-track" aria-label="Projects — swipe to explore">
          {[
            { title: "Growve CRM", category: "CRM", image: "growve-crm", href: "/work/automation-suite", icon: PanelsTopLeft },
            { title: "Atlantic Basket", category: "eCommerce", image: "atlantic-ocean", href: "/work/design-editor", icon: ShoppingCart },
            { title: "RedFox Courier", category: "Logistics", image: "redfox", href: "/work/redfox-courier", icon: Truck },
            { title: "Growve Design System", category: "Design System", image: "growve-design-system", href: "/work/onboarding-revamp", icon: Component },
          ].map(({ title, category, image, href, icon: Icon }) => (
            <li key={title}>
              <Link href={href} className="mobile-project-card">
                <Image src={`/images/projects/banners/${image}.png`} alt={`${title} design preview`} width={242} height={140} sizes="242px" />
                <div className="mobile-project-caption">
                  <Icon size={16} aria-hidden="true" />
                  <div><h3>{title}</h3><p>•&nbsp; {category}</p></div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      */}
      <div className="home-monitor mt-16 w-full max-w-[1600px] px-6 sm:px-[120px]">
        <div className="relative aspect-square w-full -translate-y-[7.5%]">
          <Image
            src="/images/hero/sleeping-cat-retro-monitor.png"
            alt="A red retro desktop computer with a sleeping orange cat curled up beside it on the desk"
            fill
            priority
            sizes="(min-width: 1600px) 1360px, (min-width: 640px) calc(100vw - 240px), calc(100vw - 48px)"
            className="object-contain object-top"
          />
          <div className="desktop-screen-folders"><ScreenFolders /></div>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Abhay Maske on LinkedIn (opens in a new tab)"
            className="mobile-linkedin-screen crt-screen absolute overflow-hidden md:hidden"
          >
            <span className="linkedin-bounce-x" aria-hidden="true">
              <span className="linkedin-bounce-y">
                <Image src="/images/hero/Linked icon.png" alt="" width={44} height={44} sizes="44px" className="linkedin-crt-icon" />
              </span>
            </span>
            <span className="linkedin-screen-caption" aria-hidden="true">LET’S CONNECT ↗</span>
            <span className="crt-overlay" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
