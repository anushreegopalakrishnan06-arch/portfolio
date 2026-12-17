import Link from "next/link"
import { ArrowLink } from "@/components/arrow-link"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/grid-container"
import { cn } from "@/lib/utils"

import {sections,github} from "@/lib/profile"
const featured=sections[0][1].slice(0,3).map(([title,category,description,repo],i)=>({
 title,category,description,href:github+"/"+repo,cta:"View on GitHub",
 status:["Kaggle · Round 2","Four-agent workflow","Live inspection"][i],
 technologies:[["3D DynUNet","MRI","Python"],["CrewAI","React","MongoDB"],["OpenCV","YOLOv8","Roboflow"]][i]
}))
export function FeaturedProjects() {
  return (
    <div id="projects">
      <Container innerClassName="border-b py-6">
        <h2 className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Featured projects
        </h2>
      </Container>
      <hr className="border-line" />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((p, i) => (
            <article
              key={p.title}
              className={cn(
                "relative min-h-80 border-line p-8 md:p-10",
                i > 0 ? "border-t md:border-t-0" : "",
                i % 2 ? "md:border-l" : "",
                i >= 2 ? "md:border-t xl:border-t-0" : "",
                i % 3 ? "xl:border-l" : "",
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {p.category}
              </p>
              <h3 className="mt-4 text-3xl tracking-tight md:text-4xl">{p.title}</h3>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {p.status}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <Link
                href={p.href}
                target={p.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  p.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group mt-8 inline-block"
              >
                <ArrowLink>{p.cta}</ArrowLink>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </div>
  )
}
