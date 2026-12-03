import { CompanyIcon } from "./company-icon";
import { LocationExplorer } from "./location-explorer";
import { resume } from "@/lib/resume";
import { ProjectArt } from "./project-art";
import { Play, SquareUser, Code2, Cookie, Palette, Shirt, MapPin, AudioLines, Layers, Terminal, Sparkles, Braces, GitBranch } from "lucide-react";
import { BentoCard, PendingLink, CardLink } from "./bento";
import { Asterisk, TorontoTime } from "./interactive";
import { profile, projects } from "@/lib/content";

export function IntroCard() {
  return <BentoCard label="Introduction" id="about" className="intro-card"><div className="eyebrow">PRODUCT & GROWTH ENGINEER</div><Asterisk /><p className="hello">Hey, I’m Luka.</p><h1>I build things<br />that <span>grow.</span></h1><p className="intro-description">Digital products, intelligent systems,<br className="desktop-break" /> and a healthy amount of curiosity.</p><div className="intro-links"><PendingLink label="Résumé" href={profile.resume || "/resume"} /><PendingLink label="GitHub" href={profile.github} /></div><div className="intro-socials" aria-label="Social profiles">{[{label: "YouTube", href: profile.youtube, icon: <Play size={16} />}, {label: "LinkedIn", href: profile.linkedin, icon: <SquareUser size={16} />}].map(social => social.href ? <a className="social-button" key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} (opens in a new tab)`}><span aria-hidden="true">{social.icon}</span>{social.label}</a> : <span className="social-button social-pending" key={social.label} aria-label={`${social.label}: profile link pending`}><span aria-hidden="true">{social.icon}</span>{social.label}<span className="pending-mark">pending</span></span>)}</div></BentoCard>;
}

export function LocationCard() {
  return <BentoCard label="Based in Toronto" className="location-card"><div className="map-art" aria-hidden="true"><div className="map-water" /><div className="street s1" /><div className="street s2" /><div className="street s3" /><div className="street s4" /><div className="street s5" /><div className="map-pin"><MapPin size={22} /></div><span className="map-coordinate mono">43.65° N / 79.38° W</span></div><div className="location-caption"><span className="eyebrow">BASED IN</span><h2>Toronto, CA</h2><TorontoTime /><p className="fine-print">Explore the globe</p></div><LocationExplorer /></BentoCard>;
}

export function MetricCard({ kind }: { kind: "viggle" | "akuldev" }) {
  const viggle = kind === "viggle";
  return <BentoCard label={viggle ? "Viggle growth" : "AkulDev YouTube views"} className={`metric-card ${viggle ? "viggle-card" : "views-card"}`}><div className="metric-top"><span className="eyebrow">{viggle ? "VIGGLE GAMES PLATFORM" : "AKULDEV / EST. 2022"}</span>{viggle ? <Sparkles size={20} /> : <AudioLines size={22} />}</div><ProjectArt kind={viggle ? "growth" : "content"} compact /><div><p className="metric-value">{viggle ? "67" : "400"}<span>{viggle ? "%" : "K+"}</span></p><h2>{viggle ? "Daily active user growth" : "AkulDev YouTube views"}</h2></div><p className="fine-print">{viggle ? "In 1.5 months · 100K+ social views" : "50+ videos · 3K+ subscribers"}</p><CardLink href={viggle ? "/work/viggle" : "/work/akuldev"}>Learn more</CardLink></BentoCard>;
}

export function WorkflowCard() {
  return <BentoCard label="Featured agentic content pipeline" id="work" className="workflow-card"><div className="card-top"><span className="eyebrow">FEATURED / AI & AUTOMATION</span><span className="small-pill">System design</span></div><h2>Less busywork.<br />More building.</h2><p className="card-description">An agentic content pipeline that takes gameplay<br className="desktop-break" /> from recording to scheduled posts on X.</p><ProjectArt kind="pipeline" title="Agentic Content Pipeline" compact phoneTrio /><div className="card-bottom"><h3>Agentic Content Pipeline</h3><CardLink href="/work/agentic-pipeline">Learn more</CardLink></div></BentoCard>;
}

export function ProjectCard({ project }: { project: typeof projects[number] }) {
  const mobile = project.id === "cims";
  return <BentoCard label={project.name} className={`project-card ${mobile ? "cims-card" : "game-card"}`}><ProjectArt kind={mobile ? "mobile" : "game"} title={project.name} compact /><div className="project-copy"><p className="eyebrow">{project.category}</p><h2>{project.name}</h2><p className="card-description">{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><CardLink href={`/work/${project.id}`}>Learn more</CardLink></div></BentoCard>;
}

export function ExperienceCard() {
  const featured = ["Viggle AI", "Carleton Immersive Media Studio", "AkulDev Studios"].map(name => resume.experience.find(job => job.company === name)!);
  return <BentoCard label="Experience" className="experience-card"><p className="eyebrow">WHERE I’VE BUILT THINGS</p><h2>From ideas<br />to impact.</h2><div className="experience-list">{featured.map(job => <div className="experience-row" key={job.company}><span className="experience-symbol">{job.company.includes("Viggle") ? <CompanyIcon company="Viggle AI" /> : job.company.includes("Immersive") ? <CompanyIcon company="CIMS" /> : job.company.includes("AkulDev") ? <CompanyIcon company="AkulDev" /> : <Code2 size={18} />}</span><div><h3>{job.company}</h3><p>{job.role}</p><p className="experience-dates">{job.dates}</p></div></div>)}</div><CardLink href="/resume">Learn more</CardLink></BentoCard>;
}

export function ToolkitCard() {
  const kit = [[Braces, "TypeScript"], [Layers, "Next.js"], [Code2, "React"], [Terminal, "Python"], [GitBranch, "Git"], [Sparkles, "AI tooling"], [Terminal, "Codex"], [Sparkles, "Claude Code"], [Layers, "Unity"], [Code2, "VS Code"]] as const;
  return <BentoCard label="Toolkit" className="toolkit-card"><p className="eyebrow">TOOLS OF THE TRADE</p><h2>My building blocks.</h2><div className="tool-grid">{kit.map(([Icon, name]) => <div className="tool-item" key={name}><Icon size={24} strokeWidth={1.4} /><span>{name}</span></div>)}</div></BentoCard>;
}

export function FunFactsCard() {
  const facts = [{ icon: Cookie, text: "I can bake good cookies." }, { icon: Palette, text: "I like to paint landscapes." }, { icon: Shirt, text: "My new obsession is vintage clothing." }];
  return <BentoCard label="Fun facts about me" className="fun-facts-card"><p className="eyebrow">BEYOND THE SCREEN</p><h2>A little<br />about me.</h2><ul className="fun-facts-list">{facts.map(({ icon: Icon, text }) => <li key={text}><span className="fun-fact-icon" aria-hidden="true"><Icon size={21} strokeWidth={1.5} /></span><p>{text}</p></li>)}</ul><img className="fun-facts-photo" src="/media/gallery-2.jpg" alt="Luka outside on a winter day" /><CardLink href="/about">More about me</CardLink></BentoCard>;
}

export function ContactCard() {
  return <BentoCard label="Contact" id="contact" className="contact-card"><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let’s build<br />something <span>good.</span></h2></div><div className="contact-details"><a className="solid-button contact-cta" href="/contact">Let’s talk</a><PendingLink label="LinkedIn" href={profile.linkedin} /><p className="fine-print">A conversation is a good place to start.</p></div><span className="contact-star" aria-hidden="true">✳</span></BentoCard>;
}
