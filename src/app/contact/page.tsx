import { SiteFrame } from "@/components/site-frame";
import { ContactChat } from "@/components/contact-chat";
import { profile } from "@/lib/content";
export const metadata = { title: "Let’s build something — Luka Jovanovic" };
export default function Contact() {
  return <SiteFrame><header className="contact-chat-intro"><p className="eyebrow">LET’S CONNECT</p><h1>Good things start<br />with a hello.</h1><p>A product, a project, or a possibility. Let’s talk.</p></header><ContactChat /><div className="chat-other-links"><span>More of my corner of the internet</span>{profile.github && <a href={profile.github}>GitHub ↗</a>}{profile.linkedin && <a href={profile.linkedin}>LinkedIn ↗</a>}</div></SiteFrame>;
}

