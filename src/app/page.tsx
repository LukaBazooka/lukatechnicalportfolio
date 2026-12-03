import { MainNav } from "@/components/main-nav";
import { BentoGrid } from "@/components/bento";
import { ThemeToggle } from "@/components/interactive";
import { IntroCard, LocationCard, MetricCard, WorkflowCard, ProjectCard, ExperienceCard, ToolkitCard, FunFactsCard, ContactCard } from "@/components/cards";
import { projects } from "@/lib/content";

export default function Home() {
  return <><a href="#main" className="skip-link">Skip to content</a><div className="site-shell"><header className="site-header"><a href="#" aria-label="Luka home" className="wordmark">luka<span>✳</span></a><MainNav /><ThemeToggle /></header><main id="main"><div className="page-kicker"><span className="mono">A SMALL CORNER OF THE INTERNET</span></div><BentoGrid><IntroCard /><LocationCard /><MetricCard kind="viggle" /><WorkflowCard /><MetricCard kind="akuldev" />{projects.map(project => <ProjectCard key={project.id} project={project} />)}<ExperienceCard /><ToolkitCard /><FunFactsCard /><ContactCard /></BentoGrid></main><footer><span>© {new Date().getFullYear()} Luka Jovanovic</span><span>Designed, built & occasionally overengineered.</span><a href="#">Back to top</a></footer></div></>;
}

