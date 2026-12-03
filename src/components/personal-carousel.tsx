"use client";
import { AboutAppBadge } from "./about-app-badge";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
const photos = [
  { src: "/media/gallery-1.jpg", alt: "The CN Tower and Rogers Centre above Toronto's railway tracks" },
  { src: "/media/gallery-2.jpg", alt: "Luka out for a walk in a winter jacket" },
  { src: "/media/gallery-3.jpg", alt: "The CN Tower glowing purple beside the blue-lit Rogers Centre at night" },
  { src: "/media/gallery-4.jpg", alt: "Waterfront buildings and lights reflected in the marina at night" },
];
const gameCovers = [
  { src: "/media/game-cover-1.jpg", alt: "Half-Life 2 cover art" },
  { src: "/media/game-cover-2.jpg", alt: "Silent Hill 2 cover art" },
  { src: "/media/game-cover-3.jpg", alt: "Shadow of the Colossus cover art" },
  { src: "/media/game-cover-4.jpg", alt: "Bloodborne cover art" },
  { src: "/media/game-cover-5.jpg", alt: "The Last of Us cover art" },
];
export function PersonalCarousel({ games = false }: { games?: boolean }) {
  const slides = games ? gameCovers : photos;
  const slideCount = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || motion.matches) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slideCount), 4000);
    return () => window.clearInterval(timer);
  }, [paused, slideCount]);
  return <section className={"about-square personal-carousel " + (games ? "games-carousel" : "photos-carousel")} aria-label={games ? "Favourite games" : "Photo gallery"}>
    <AboutAppBadge app={games ? "playstation" : "photos"}/><p className="eyebrow">{games ? "MY ALL-TIME FAVOURITES" : "LIFE OUTSIDE THE EDITOR"}</p>
    {games ? <div className="game-display"><div className="game-case"><img src={slides[index].src} alt={slides[index].alt} /></div></div> : <img className="personal-slide" src={slides[index].src} alt={slides[index].alt} />}
    <div className="personal-carousel-controls"><div>{Array.from({ length: slideCount }, (_, i) => i).map(i=><button key={i} onClick={()=>setIndex(i)} aria-label={"Show slide " + (i+1)} aria-pressed={index===i}><span /></button>)}</div><button aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={()=>setPaused(!paused)}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button></div>
  </section>;
}
