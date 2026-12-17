import Link from "next/link"
import { Container } from "@/components/grid-container"
import { LiquidHero } from "@/components/liquid-hero"
import { PixelArrow } from "@/components/pixel-arrow"

export function Hero() {
  return <HeroContent />
}

export function HeroContent({
  eyebrow = "Anushree Gopalakrishnan · Coimbatore, India",
  lines = ["AI researcher.", "Python developer.", "Campus leader."],
  description = "AI & Data Science Enthusiast passionate about building intelligent solutions, exploring emerging technologies, and transforming ideas into real-world impact.",
  primaryCta = "See my projects",
  primaryHref = "/projects/",
  secondaryCta = "Explore my research",
  secondaryHref = "/research/",
}: {
  eyebrow?: string
  lines?: [string, string, string]
  description?: string
  primaryCta?: string
  primaryHref?: string
  secondaryCta?: string
  secondaryHref?: string
}) {
  return (
    <Container innerClassName="overflow-hidden bg-background">
      <div className="relative flex min-h-[calc(100svh-5rem)] flex-col">
        <LiquidHero
          imageAlign="right"
          className="z-0"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] hidden bg-gradient-to-br from-background/80 via-background/30 to-transparent md:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] hidden h-1/3 bg-gradient-to-t from-background/85 to-transparent md:block"
        />

        <div className="pointer-events-none relative z-10 flex flex-col flex-1">
          <div className="mx-auto flex w-full max-w-[1380px] flex-col justify-between px-4 flex-1 gap-10 pt-7 pb-20 sm:px-6 md:px-10 md:py-11">
            <div className="grid grid-cols-[minmax(0,1fr)_30%] items-center gap-x-[3%]">
              <p className="col-span-2 mb-6 leading-5 font-mono text-[10px] uppercase tracking-[0.4em] text-accent md:mb-5">
                {eyebrow}
              </p>
              <h1
                className="select-none text-balance font-bold uppercase tracking-tight leading-[0.95] text-foreground text-[clamp(1.05rem,5.8vw,4.95rem)]"
                style={{
                  filter:
                    "drop-shadow(0 2px 24px hsl(var(--background) / 0.6))",
                }}
              >
                <span className="block">{lines[0]}</span>
                <span className="block">{lines[1]}</span>
                <span className="block text-accent">{lines[2]}</span>
              </h1>
              <img
                src="/portrait.png"
                alt="Anushree Gopalakrishnan"
                width={445}
                height={463}
                className="pointer-events-auto h-auto w-full max-w-[300px] justify-self-end object-contain"
              />
              <p
                className="col-span-2 mt-6 max-w-xl text-balance text-base leading-relaxed text-foreground/85 md:mt-6 md:text-lg"
                style={{
                  filter:
                    "drop-shadow(0 1px 8px hsl(var(--background) / 0.7))",
                }}
              >
                {description}
              </p>
            </div>

            <div className="pointer-events-auto mt-2 inline-grid w-full grid-cols-1 gap-4 sm:w-fit md:mt-0">
              <Link
                href={primaryHref}
                className="group flex items-center justify-between gap-3 border border-foreground/20 bg-background/20 px-6 py-3 text-foreground/85 backdrop-blur-[2px] transition-colors hover:border-foreground/50 hover:bg-background/40"
              >
                {primaryCta}
                <PixelArrow />
              </Link>
              <Link
                href={secondaryHref}
                className="group flex items-center justify-between gap-3 border border-foreground/20 bg-background/20 px-6 py-3 text-foreground/85 backdrop-blur-[2px] transition-colors hover:border-foreground/50 hover:bg-background/40"
              >
                {secondaryCta}
                <PixelArrow />
              </Link>
            </div>
          </div>
        </div>

      </div>
    </Container>
  )
}
