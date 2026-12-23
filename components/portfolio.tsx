import {Certificates} from "@/components/certificates"

import { Hero } from "@/components/hero"
import { Container, SectionGap } from "@/components/grid-container"
import { SiteHeader } from "@/components/site-header"
import { FeaturedProjects, ChallengeLogo } from "@/components/featured-products"
import { ProofStats, SkillsSection, ContactCta } from "@/components/home-sections"
import { sections } from "@/lib/profile"

import {awsLogo,ProfileLink,profiles} from "./profile-links"
function GDGLogo(){
 return <svg role="img" aria-label="Google Developer Groups" viewBox="0 0 100 50" width="68" className="mb-4">
  <g fill="none" strokeWidth="15" strokeLinecap="round">
   <path d="M12 25L37 10" stroke="#EA4335"/><path d="M12 25L37 40" stroke="#4285F4"/>
   <path d="M63 40L88 25" stroke="#FBBC04"/><path d="M63 10L88 25" stroke="#34A853"/>
  </g></svg>
}
import {github,linkedin} from "@/lib/profile"
import {ArrowLink} from "@/components/arrow-link"

const post=(id:string)=>"https://www.linkedin.com/feed/update/urn:li:activity:"+id+"/"
const events=[
 ["OffCampus Bengaluru · AWS","Top 50 of 2,370 applicants","I was selected as one of 50 student builders for OffCampus Bengaluru on December 6, 2026. At the GrowthX event sponsored by AWS, I pitched my work, compared projects with other builders and met the AWS team.","7536804754425868290"],
 ["AWS Winter Hacks 2026","WeMakeDevs × AWS Builder Center","For Secret Santa, Sorted, I designed a timed reveal that keeps gift assignments private, even from the organiser.",""],
 ["AWS User Group at ShellKode","December 19, 2026 · Community meetup","I joined the local AWS community at ShellKode for the December re:Invent meetup.","7540471666204700672"],
 ["IIT Hackathon · Pixels to Prognosis","Round 2 · Kaggle","My Brain Tumour Segmentation model produced masks for all 115 test cases, identifying the whole tumour, tumour core and enhancing tumour.",""],
 ["HackerRank Orchestrate","December 2026 · Hackathon submission","I submitted my Budget Optimization Agent for the “Are the Campaigns Working?” challenge. The task was to allocate remaining ad budgets across 30 client campaigns while protecting each client’s priority metric.",""],
 ["WhizzHack ’26","Best Performer and Whizz Trailblazer","My team combined AI and cybersecurity to build a prototype in 12 hours at Erode Sengunthar Engineering College. We competed alongside more than 40 teams.","7508800084671918081"],
 ["PromptWars × GDG on Campus","CIT","My two teammates and I used Google Antigravity to prototype Placement360 AI, a personalised placement preparation platform, in one day.","7511821448366288896"],
 ["GDG Hackathon","GRD","At Build with AI: Code for Communities, my team, AI Rangers, built MediExplain AI to explain medical reports in plain language.","7493904236838010880"]
]
const timeline=[
 ["2024","Started my B.Tech","Artificial Intelligence and Data Science at Sri Shakthi Institute of Engineering and Technology."],
 ["2025","From coursework to development","Completed data analytics simulations with Deloitte Australia and Tata, then joined Codec Technologies as a full-stack development intern in December."],
 ["April 2026","Published computer vision research","My paper on object detection and pixel-level segmentation combines YOLOv8 with the Segment Anything Model."],
 ["September 2026","WhizzHack ’26","Received Best Performer and Whizz Trailblazer recognition."],
 ["December 2026","OffCampus Bengaluru","Selected among 50 student builders from 2,370 applicants for the GrowthX event sponsored by AWS."],
 ["December 12–13, 2026","HackerRank Orchestrate","Submitted my Budget Optimization Agent for the campaign planning challenge."],
 ["December 19, 2026","AWS community meetup at ShellKode","Joined the AWS User Group for its December re:Invent meetup."],
 ["December 17–20, 2026","AWS Winter Hacks","Built Secret Santa, Sorted and received a certificate of participation."],
 ["2028","Expected graduation","B.Tech in Artificial Intelligence and Data Science."]
]
const small="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
function Split({id,title,heading,children}:{id:string,title:string,heading:string,children:React.ReactNode}){
 return <div id={id}><Container><div className="grid border-y border-line lg:grid-cols-[0.7fr_1.3fr]">
 <div className="border-b border-line p-8 md:p-10 lg:border-b-0 lg:border-r">
 <p className={small}>{title}</p><h2 className="mt-3 text-3xl tracking-tight md:text-4xl">{heading}</h2></div>
 <div className="divide-y divide-line">{children}</div></div></Container></div>
}
function About({full=false}){
 return <Split id="about" title="About" heading="Making AI results easier to check.">
 {sections[3][1].slice(0,full?3:1).map(([name,tag,body],i)=><article key={name} className="p-8 md:p-10">
 {i>0&&<><p className={small}>{tag}</p><h3 className="my-3 text-2xl">{name}</h3></>}
 <p className="max-w-2xl leading-relaxed text-foreground/85">{body}</p>
 {!full&&<a href="/about/" className="group mt-6 inline-block"><ArrowLink>More about me</ArrowLink></a>}
 </article>)}
 </Split>
}
function Projects(){return <FeaturedProjects/>}
function Leadership(){
 return <Split id="leadership" title="Leadership & community" heading="Helping students get started with cloud computing.">
 <article className="p-8 md:p-10"><img src={awsLogo} alt="AWS" width="76" className="mb-5 rounded-lg bg-white p-2"/>
 <p className={small}>2026 · Six-week program</p><h3 className="mt-3 text-2xl">AWS Student Builder Campus Leader</h3>
 <p className="mt-3 leading-relaxed text-foreground/80">I introduced AWS Builder Center through classroom visits, campus events and short demos. I helped more than 300 students sign up and verify their accounts.</p>
 <div className="mt-5 flex flex-wrap items-center gap-5"><ProfileLink account="aws"/><a className="group" href={post("7531255329318359041")}><ArrowLink>Read my campus story</ArrowLink></a></div></article></Split>
}
const publications = [
 {title:"AI Startup Validation Using Multi-Agents", journal:"JAAFR · October 2026 · JAAFR2610808", summary:"This paper explores how multiple AI agents can work together to evaluate a startup idea.", proof:"/jaafr-startup-validation.jpeg"},
 {title:"Deep Learning Framework for Accurate Object Detection and Pixel-Level Segmentation using YOLOv8 and SAM", journal:sections[1][1][0][1], summary:sections[1][1][0][2], proof:"/ijarpr-yolov8-sam.jpeg"},
 {title:sections[1][1][1][0], journal:sections[1][1][1][1], summary:sections[1][1][1][2], proof:null}
]
function Research(){
 return <Split id="research" title="Research" heading="Three papers on applied AI.">
 {publications.map(({title,journal,summary,proof})=><article className="p-8 md:p-10" key={title}>
 <p className={small}>{journal}</p><h3 className="my-3 text-2xl">{title}</h3>
 <p className="leading-relaxed text-foreground/80">{summary}</p>
 {proof && <a className="group mt-6 flex flex-wrap items-center gap-4 text-cyan-200" href={proof} target="_blank" rel="noopener noreferrer" aria-label={"View publication certificate for "+title}>
 <img src={proof} width="120" height="85" alt="" loading="lazy" className="rounded-md border border-line"/>
 <ArrowLink>View publication certificate</ArrowLink></a>}
 </article>)}<div className="p-8 md:p-10"><ProfileLink account="kaggle"/></div></Split>
}
function Events(){
 return <Split id="achievements" title="Hackathons & events" heading="Selections, submissions & awards.">
 {events.map(([name,tag,body,id],i)=><article className="p-8 md:p-10" key={name}>
 {name.includes("GDG")&&<GDGLogo/>}
 {(name.startsWith("OffCampus")||name.startsWith("AWS"))&&<img src={awsLogo} alt="AWS" width="76" className="mb-4 rounded-lg bg-white p-2"/>}
 {(name.startsWith("IIT")||name.startsWith("HackerRank"))&&<div className="mb-4"><ChallengeLogo iit={name.startsWith("IIT")}/></div>}<p className={small}>{tag}</p><h3 className="my-3 text-2xl">{name}</h3>
 <p className="leading-relaxed text-foreground/80">{body}</p>
 {name.startsWith("AWS Winter")&&<a className="group mt-4 inline-block" href={github+"/AWS_WinterHacks"}><ArrowLink>Secret Santa, Sorted on GitHub</ArrowLink></a>}
 {name.startsWith("AWS Winter")&&<a className="group mt-4 ml-4 inline-block" target="_blank" rel="noopener noreferrer" href="/winter-hacks.png"><ArrowLink>View certificate</ArrowLink></a>}
 {name.startsWith("IIT")&&<a className="group mt-4 inline-block" href={github+"/IIT_Brain_Tumour_Segmentation"}><ArrowLink>Brain Tumour Segmentation on GitHub</ArrowLink></a>}
 {name.startsWith("HackerRank")&&<a className="group mt-4 inline-block" href={github+"/Budget_Optimization_Agent"}><ArrowLink>View submission on GitHub</ArrowLink></a>}
 {name.includes("GDG")&&<a className="group mr-6 mt-4 inline-block" href={tag==="CIT"?"https://github.com/HARISH19819/PromptWars-X-GenAI":github+"/MediExplain-AI"}><ArrowLink>{tag==="CIT"?"Placement360 AI":"MediExplain AI"} on GitHub</ArrowLink></a>}
 {id&&<a href={post(id)} className="group mt-4 inline-block"><ArrowLink>Read on LinkedIn</ArrowLink></a>}</article>)}</Split>
}
function Timeline(){
 return <Split id="timeline" title="Timeline" heading="My journey through college.">
 {timeline.map(([date,name,body])=><article className="p-8 md:p-10" key={date}><p className={small}>{date}</p><h3 className="my-3 text-2xl">{name}</h3><p className="leading-relaxed text-foreground/80">{body}</p></article>)}</Split>
}
function Follow(){
 return <Split id="follow" title="Follow along" heading="See what I’m working on.">
 <div className="p-8 md:p-10"><p className="mb-6">I share code and experiment notes on GitHub, and write about hackathons and campus events on LinkedIn.</p>
 <div className="flex flex-wrap gap-6"><a href={github}><ArrowLink>Browse GitHub</ArrowLink></a><a href={linkedin}><ArrowLink>Follow on LinkedIn</ArrowLink></a></div></div></Split>
}
const groups=[
 ["Explore",["Projects","/projects/"],["Timeline","/timeline/"],["About","/about/"],["Achievements","/achievements/"],["Certificates","/certificates/"]],
 ["Projects",...sections[0][1].map(row=>[row[0],github+"/"+row[3]])],
 ["Research",["Startup validation","/research/"],["Computer vision","/research/"],["EDUNEXA","/research/"]],
 ["Elsewhere",["GitHub",github],["LinkedIn",linkedin],["Kaggle",profiles.kaggle.url],["AWS Builder Center",profiles.aws.url],["Contact","/contact/"]]
] as const
function Footer(){
 return <footer className="border-t border-line"><Container><div className="grid gap-10 px-8 py-16 md:grid-cols-3 xl:grid-cols-5">
 <div><a className="text-xl font-bold" href="/">AG · Anushree</a><p className="mt-4 font-mono text-xs text-muted-foreground">Researcher. Developer. Campus leader.</p></div>
 {groups.map(([label,...links])=><div key={label}><p className={small}>{label}</p>
 {links.map(([name,url])=><a className="mt-3 block text-sm text-foreground/80 hover:underline" key={name} href={url}>{name}</a>)}</div>)}
 </div><div className="flex justify-between border-t border-line p-6 text-xs"><span>© 2026 Anushree Gopalakrishnan</span><a href="#top">Back to top ↑</a></div></Container></footer>
}
export const pages=["en","projects","about","research","timeline","achievements","certificates","contact"]
export function Portfolio({page="en"}:{page?:string}){
 const home=page==="en"
 const skills=<div id="skills"><SkillsSection/></div>
 const contact=<div id="contact"><ContactCta/></div>
 const content:Record<string,React.ReactNode>={
  projects:<Projects/>,about:<><About full/><SectionGap/><Leadership/><SectionGap/>{skills}</>,
  timeline:<Timeline/>,research:<Research/>,achievements:<><Leadership/><SectionGap/><Events/></>,
  certificates:<Certificates/>,contact:<>{contact}<SectionGap/><Follow/></>
 }
 return <div id="top"><SiteHeader/><main>{home?<><Hero/><SectionGap/><ProofStats/><SectionGap/>
 <About/><SectionGap/><Projects/><SectionGap/><Leadership/><SectionGap/><Research/><SectionGap/>
 <Events/><SectionGap/>{skills}<SectionGap/><Certificates/><SectionGap/>{contact}<SectionGap/><Follow/></>:
 <><Container innerClassName="p-8 md:p-10"><h1 className="text-5xl font-bold uppercase tracking-tight md:text-7xl">{page}</h1></Container><SectionGap/>{content[page]}</>}</main><Footer/></div>
}
