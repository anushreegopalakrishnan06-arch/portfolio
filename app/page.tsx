import { Hero } from "@/components/hero"
import { Container, SectionGap } from "@/components/grid-container"
import { SiteHeader } from "@/components/site-header"
import { FeaturedProjects } from "@/components/featured-products"
import { ProofStats, SkillsSection, ContactCta } from "@/components/home-sections"
import { sections } from "@/lib/profile"

function Panel({index}:{index:number}){
 const [title,items]=sections[index]
 return <div id={title.toLowerCase()}><Container>
 <div className="grid grid-cols-1 border-y border-line lg:grid-cols-[0.7fr_1.3fr]">
 <div className="border-b border-line p-8 md:p-10 lg:border-b-0 lg:border-r">
 <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{title}</p>
 <h2 className="mt-3 text-3xl tracking-tight md:text-4xl">{["","Published work","Leadership & hackathons","Anushree Gopalakrishnan"][index]}</h2>
 </div><div className="divide-y divide-line">{items.map(([name,tag,body],i)=>
 <article key={name} className="p-8 md:p-10">
 <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{tag}</p>
 {(index!==3||i!==0)&&<h3 className="mt-3 text-2xl tracking-tight">{name}</h3>}
 <p className="mt-3 max-w-2xl leading-relaxed text-foreground/85">{body}</p>
 </article>)}</div></div></Container></div>
}
export default function Home(){
 const [name,tag,body]=sections[0][1][3]
 return <div id="top"><SiteHeader/><main>
 <Hero/><SectionGap/><ProofStats/><SectionGap/><Panel index={3}/><SectionGap/>
 <FeaturedProjects/><Container innerClassName="border-t p-8 md:p-10">
 <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{tag}</p>
 <h3 className="my-3 text-3xl">{name}</h3><p className="max-w-3xl text-foreground/80">{body}</p></Container>
 <SectionGap/><Panel index={2}/><SectionGap/><Panel index={1}/><SectionGap/>
 <div id="skills"><SkillsSection/></div><SectionGap/>
 <div id="contact"><ContactCta/></div></main>
 <footer className="flex justify-between px-8 py-12 font-mono text-xs uppercase tracking-widest"><span>© Anushree Gopalakrishnan</span><a href="#top">Back to top ↑</a></footer></div>
}
