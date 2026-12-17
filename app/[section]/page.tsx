import {Portfolio,pages} from "@/components/portfolio"
export const dynamicParams=false
export function generateStaticParams(){return pages.map(section=>({section}))}
type Props={params:Promise<{section:string}>}
export async function generateMetadata({params}:Props){
 const {section}=await params
 return {title:(section==="en"?"AI & Data Science":section[0].toUpperCase()+section.slice(1))+" | Anushree Gopalakrishnan"}
}
export default async function Page({params}:Props){return <Portfolio page={(await params).section}/>}
