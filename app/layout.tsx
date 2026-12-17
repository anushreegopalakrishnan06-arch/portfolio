import localFont from "next/font/local"
import "./globals.css"
const sans=localFont({src:"./fonts/space-grotesk-latin.woff2",variable:"--font-sans",weight:"300 700"})
const mono=localFont({src:"./fonts/jetbrains-mono-latin.woff2",variable:"--font-mono"})
export const metadata={title:"Anushree Gopalakrishnan | AI & Data Science",description:"Computer vision, multi-agent systems and applied research by Anushree Gopalakrishnan, based in Tiruppur, India."}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" className={`dark ${sans.variable} ${mono.variable}`}><body className="font-sans">{children}</body></html>
}
