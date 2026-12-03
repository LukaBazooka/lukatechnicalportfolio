"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun, Copy, Check, Video, Scissors, Captions, Send } from "lucide-react";
import { workflow } from "@/lib/content";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return <button className="theme-toggle" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(dark ? "light" : "dark")}><span>{dark ? <Sun size={18} /> : <Moon size={18} />}</span></button>;
}

export function TorontoTime() {
  const [time, setTime] = useState("Toronto local time");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()) + " LOCAL TIME");
    update(); const timer = setInterval(update, 1000 * 30); return () => clearInterval(timer);
  }, []);
  return <span className="mono location-time">{time}</span>;
}

export function Asterisk() {
  const reduced = useReducedMotion();
  return <motion.span className="asterisk" aria-hidden="true" whileHover={reduced ? undefined : { rotate: 90 }} transition={{ duration: 0.25 }}>✳</motion.span>;
}

export function WorkflowDiagram() {
  const [active, setActive] = useState(0);
  const icons = [Video, Scissors, Captions, Send];
  return <div className="workflow"><div className="workflow-nodes" role="group" aria-label="Explore the workflow stages">{workflow.map((stage, index) => {
    const Icon = icons[index];
    return <button key={stage.title} aria-pressed={active === index} onClick={() => setActive(index)} className={`workflow-node ${active === index ? "selected" : ""}`}><Icon size={23} strokeWidth={1.5} /><span>{stage.title}</span></button>;
  })}</div><div className="workflow-detail" aria-live="polite"><span className="mono">{workflow[active].title}</span><span>{workflow[active].text}</span></div></div>;
}

export function CopyEmail({ email }: { email: string | null }) {
  const [status, setStatus] = useState("");
  return email ? <div className="email-controls"><a className="contact-link" href={`mailto:${email}`}>{email}</a><button className="theme-toggle" aria-label="Copy email address" onClick={async () => {
    try { await navigator.clipboard.writeText(email); setStatus("Email copied"); } catch { setStatus("Copy unavailable. Use the email link."); }
  }}>{status === "Email copied" ? <Check size={18} /> : <Copy size={18} />}</button><span role="status">{status}</span></div> : <p className="contact-pending">Email address <span className="pending-mark">pending</span></p>;
}
