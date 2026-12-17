"use client"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Container } from "@/components/grid-container"
import { PixelArrow } from "@/components/pixel-arrow"
const navItems=["Projects","About","Research","Achievements","Timeline","Certificates","Contact"].map(key=>({key,href:"/"+key.toLowerCase()+"/"}))
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur">
      <Container innerClassName="h-4" />
      <hr className="border-line" />
      <Container innerClassName="h-16">
        <nav className="relative flex h-full justify-between">
          <div className="flex h-full w-[180px] items-center border-line lg:w-[215px] lg:border-r">
            <Link
              href="/"
              className="group inline-flex h-full items-center gap-3 px-4 transition-colors lg:hover:bg-primary/5"
              aria-label="Anushree Gopalakrishnan — Home"
            >
              <span className="text-2xl tracking-tighter font-bold">AG</span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.35em] text-foreground">
                Anushree
              </span>
            </Link>
          </div>
          <div className="hidden flex-1 items-center justify-center lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-16 items-center gap-1 px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent/10 hover:text-foreground lg:px-2 xl:px-3"
              >
                {item.key}
              </Link>
            ))}
          </div>
          <div className="hidden h-full items-center border-line lg:flex lg:border-l">
            <Link
              href="https://github.com/anushreegopalakrishnan06-arch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-full items-center gap-2 px-4 text-sm font-medium text-foreground transition-colors hover:bg-accent/10 lg:px-4 xl:px-6"
            >
              Follow along
              <PixelArrow />
            </Link>
          </div>
          <details onClick={e=>{if((e.target as Element).closest("a")) e.currentTarget.open=false}} className="ml-auto lg:hidden">
            <summary
              className="flex h-16 w-16 cursor-pointer list-none items-center justify-center text-foreground/70 transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden"
              aria-label="Navigation menu"
            >
              <Menu className="h-5 w-5" />
            </summary>
            <div className="absolute left-0 right-0 top-full max-h-[calc(100dvh-82px)] overflow-y-auto border-t border-line bg-background">
              <Container innerClassName="px-4 py-4 lg:hidden">
                <div className="flex flex-col">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="border-b border-line py-3 text-sm text-foreground"
                    >
                      {item.key}
                    </Link>
                  ))}
                  <Link
                    href="https://github.com/anushreegopalakrishnan06-arch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-between border border-foreground/20 px-4 py-3 text-sm font-medium"
                  >
                    Follow along
                    <PixelArrow />
                  </Link>
                </div>
              </Container>
            </div>
          </details>
        </nav>
      </Container>
      <hr className="border-line" />
    </header>
  )
}
