import { MainNav } from "./main-nav";
import Link from "next/link";
import { ThemeToggle } from "./interactive";
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main">Skip to content</a><div className="site-shell"><header className="site-header"><Link className="wordmark" href="/" aria-label="Luka home">luka<span>✳</span></Link><MainNav /><ThemeToggle /></header><main id="main">{children}</main><footer><span>© {new Date().getFullYear()} Luka Jovanovic</span><span>Designed, built & occasionally overengineered.</span><Link href="/">Back to the bento</Link></footer></div></>;
}
