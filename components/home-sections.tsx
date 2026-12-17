import {ProfileLink} from "./profile-links"
import Link from "next/link"
import { ArrowLink } from "@/components/arrow-link"
import { Container } from "@/components/grid-container"
export function ProofStats(){
 const stats=[
  {value:"7",label:"Featured Projects"},
  {value:"4",label:"Hackathons"},
  {value:"2",label:"Published Papers"},
  {value:"2028",label:"B.Tech AI & Data Science · Expected Graduation"}
 ]
  return (
    <Container>
      <div className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={
              "p-6 md:p-8 " +
              (i % 2 ? "border-l border-line " : "") +
              (i >= 2 ? "border-t border-line md:border-t-0 " : "") +
              (i > 0 ? "md:border-l md:border-line" : "")
            }
          >
            <p className="font-mono text-3xl tracking-tight text-accent md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Container>
  )
}


const skillGroups=[
 {name:"Languages",skills:["Python","SQL","Java","C"]},
 {name:"Computer vision",skills:["PyTorch","OpenCV","YOLOv8","SAM"]},
 {name:"AI & APIs",skills:["CrewAI","FastAPI","LangGraph","RAG"]},
 {name:"Data & dashboards",skills:["MongoDB","SQLite","Streamlit","Plotly"]}
]
export async function SkillsSection() {
  return (
    <Container>
      <div className="border-y border-line">
        <div className="border-b border-line p-8 md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Skills
          </p>
          <h2 className="mt-3 text-3xl tracking-tight md:text-4xl">
            The stack I build with.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div
              key={group.name}
              className={
                "p-8 md:p-10 " +
                (i % 2 ? "md:border-l md:border-line " : "") +
                (i >= 2 ? "border-t border-line" : "")
              }
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {group.name}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-line px-3 py-1.5 font-mono text-xs text-foreground/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  )
}

export async function ContactCta() {
  const contactLinks = [
    { label: "Connect on LinkedIn", href: "https://www.linkedin.com/in/anushree-gopalakrishnan-47b909328/" },
    { label: "Email me", href: "mailto:anushreegopalakrishnan06@gmail.com" },
    { label: "Follow on GitHub", href: "https://github.com/anushreegopalakrishnan06-arch" },
  ]

  return (
    <Container>
      <div className="border-y border-line">
        <div className="p-8 text-center md:p-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Contact
          </p>
          <h2 className="mt-3 text-3xl tracking-tight md:text-4xl">
            Let's build something.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {contactLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="inline-flex items-center border border-foreground/20 px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent/10"
              >
                {link.label}
              </Link>
            ))}
            <ProfileLink account="kaggle" button/>
            <ProfileLink account="aws" button/>
          </div>
        </div>
      </div>
    </Container>
  )
}

