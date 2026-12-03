"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const groups = [
  { audience: "Client", screens: ["Dashboard and projects", "Storage and inbox", "Billing and services", "Account settings"] },
  { audience: "Pilot", screens: ["Dashboard and flight planning", "Training modules", "Inbox and account settings"] },
  { audience: "Student", screens: ["Dashboard and courses", "Certification and feedback"] },
];

type EvidenceSlide = { src: string; caption: string };

export function ImageEvidenceCarousel({ title, slides }: { title: string; slides: EvidenceSlide[] }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const swiped = useRef(false);
  const { src, caption } = slides[index];
  function advance(step: number) { setIndex(current => (current + step + slides.length) % slides.length); }
  return <section className="uav-evidence-group" aria-label={`${title} images`}>
    <div className="uav-carousel-heading"><h3>{title}</h3><span className="fine-print">{index + 1} / {slides.length}</span></div>
    <div className="uav-carousel-frame" onTouchStart={event => { touchStart.current = event.touches[0].clientX; swiped.current = false; }} onTouchEnd={event => { if (touchStart.current === null) return; const distance = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(distance) > 40) { swiped.current = true; advance(distance < 0 ? 1 : -1); } touchStart.current = null; }}>
      <a key={src} className="uav-carousel-slide" href={src} target="_blank" rel="noreferrer" aria-label={`View full-size ${title} image: ${caption} (opens in a new tab)`} onClick={event => { if (swiped.current) { event.preventDefault(); swiped.current = false; } }}><img src={src} alt={`${title}: ${caption}`} /></a>
      <button type="button" className="uav-carousel-arrow uav-carousel-prev" onClick={() => advance(-1)} aria-label={`Previous ${title} image`}><ChevronLeft size={20} /></button>
      <button type="button" className="uav-carousel-arrow uav-carousel-next" onClick={() => advance(1)} aria-label={`Next ${title} image`}><ChevronRight size={20} /></button>
    </div>
    <p className="uav-carousel-caption" aria-live="polite">{caption}</p>
    <div className="uav-carousel-dots" aria-label={`${title} slides`}>{slides.map((slide, position) => <button type="button" key={slide.src} aria-label={`Show ${slide.caption}`} aria-current={position === index ? "true" : undefined} onClick={() => setIndex(position)} />)}</div>
  </section>;
}

export function UavEvidenceCarousels() {
  return <div className="uav-evidence">{groups.map(group => <ImageEvidenceCarousel key={group.audience} title={`${group.audience} experience`} slides={group.screens.map((caption, index) => ({ src: `/media/uav-pro-${group.audience.toLowerCase()}-${index + 1}.png`, caption }))} />)}</div>;
}

export function ToothAndNailCarousel() {
  const captions = ["Homepage and featured brews", "Cart and receipt", "Beer and merch order screen", "Beer menu", "Homepage and featured brews, alternate capture"];
  const extensions = ["jpg", "png", "png", "jpg", "jpg"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Tooth and Nail redesign" slides={captions.map((caption, index) => ({ src: `/media/tooth-and-nail-${index + 1}.${extensions[index]}`, caption }))} /></div>;
}

export function DissonanceCarousel() {
  const captions = ["Exploring the world", "Victory and its choices", "Combat and abilities", "Dialogue encounter", "Interdimensional portal"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Dissonance gameplay" slides={captions.map((caption, index) => ({ src: `/media/dissonance-evidence-${index + 1}.jpg`, caption }))} /></div>;
}

export function SteelBallBrawlCarousel() {
  const captions = ["Two-player match lobby", "Arena in development", "Steel Ball Brawl title screen"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Steel Ball Brawl" slides={captions.map((caption, index) => ({ src: `/media/steel-ball-evidence-${index + 1}.png`, caption }))} /></div>;
}

export function OutlawOutdrawCarousel() {
  const captions = ["Quick-draw gameplay", "Title screen", "Banana duel", "Western standoff"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Outlaw Outdraw" slides={captions.map((caption, index) => ({ src: `/media/outlaw-outdraw-evidence-${index + 1}.png`, caption }))} /></div>;
}

export function PitchingtonCarousel() {
  const captions = ["Backend code screenshot", "Presentation interface", "Team with the project", "Testing the app", "Planning whiteboard", "Design session"];
  const extensions = ["png", "png", "jpg", "jpg", "jpg", "jpg"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Pitchington" slides={captions.map((caption, index) => ({ src: `/media/pitchington-evidence-${index + 1}.${extensions[index]}`, caption }))} /></div>;
}

export function TheSpaceBetweenCarousel() {
  const captions = ["Title screen", "Dimensional corridor", "Game systems code", "Maintenance room", "Creature encounter", "Flashlight exploration"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="The Space Between" slides={captions.map((caption, index) => ({ src: `/media/the-space-between-evidence-${index + 1}.png`, caption }))} /></div>;
}

export function FeedHimGameplayCarousel() {
  const captions = ["Preparing food", "Ingredients on the counter", "Cooking on the grill", "The creature appears", "Pickup range upgrade", "A request from Louren", "The dark hallway", "Bedroom", "Dining area", "Outside at night", "Kitchen storage", "A knife on the shelf"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Feed Him · In-game screenshots" slides={captions.map((caption, index) => ({ src: `/media/feed-him-gameplay-${index + 1}.png`, caption }))} /></div>;
}

export function FeedHimBrandingCarousel() {
  const captions = ["Steam header capsule", "Steam main capsule", "Steam small capsule", "Steam vertical capsule"];
  return <div className="uav-evidence"><ImageEvidenceCarousel title="Feed Him · Official art and branding" slides={captions.map((caption, index) => ({ src: `/media/feed-him-branding-${index + 1}.png`, caption }))} /></div>;
}
