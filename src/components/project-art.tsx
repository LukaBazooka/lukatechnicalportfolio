"use client";
import { useState } from "react";
import { Pause, Play, MapPin, Gamepad2, Layers, AudioLines } from "lucide-react";
const previews: Record<string, { title: string; subtitle: string }> = {
  mobile: { title: "Discover nearby.", subtitle: "A story around every corner" },
  game: { title: "FEED HIM", subtitle: "Something is cooking." },
  pipeline: { title: "Content studio", subtitle: "Capture · Process · Caption · Publish" },
  growth: { title: "Play something new.", subtitle: "A playground for ideas" },
  content: { title: "AkulDev", subtitle: "Ideas worth sharing" },
};
/** Animated stand-ins for future project GIF/video assets, clipped to each screen. */
export function ProjectArt({ kind, compact = false, title, phoneTrio = false }: { kind: string; compact?: boolean; title?: string; phoneTrio?: boolean }) {
  const [paused, setPaused] = useState(false);
  const isContentPipeline = title === "Agentic Content Pipeline";
  const mobile = kind === "mobile" || isContentPipeline;
  const isFeedHim = title === "Feed Him";
  const isAkulDev = title === "AkulDev" || (kind === "content" && !title);
  const isIVLC = title === "Indigenous Virtual Learning Spaces (IVLC)";
  const isSpaceBetween = title === "The Space Between";
  const isOutlawOutdraw = title === "Outlaw Outdraw";
  const isDissonance = title === "Dissonance";
  const isGamePipeline = title === "Agentic Game Prototyping Pipeline";
  const isSteelBallBrawl = title === "Steel Ball Brawl";
  const hasFootage = kind === "growth" || isFeedHim || isAkulDev || isIVLC || isSpaceBetween || isOutlawOutdraw || isDissonance || isGamePipeline || isSteelBallBrawl || isContentPipeline;
  const footage = isContentPipeline ? "/media/content-pipeline.gif" : isSteelBallBrawl ? "/media/steel-ball-brawl.gif" : isGamePipeline ? "/media/game-prototyping.gif" : isDissonance ? "/media/dissonance.gif" : isOutlawOutdraw ? "/media/outlaw-outdraw.gif" : isSpaceBetween ? "/media/space-between.gif" : isIVLC ? "/media/ivlc.gif" : isAkulDev ? "/media/akuldev.gif" : isFeedHim ? "/media/feed-him.gif" : "/media/viggle-platform.gif";
  const poster = isContentPipeline ? "/media/content-pipeline-poster.jpg" : isSteelBallBrawl ? "/media/steel-ball-brawl-poster.jpg" : isGamePipeline ? "/media/game-prototyping-poster.jpg" : isDissonance ? "/media/dissonance-poster.jpg" : isOutlawOutdraw ? "/media/outlaw-outdraw-poster.jpg" : isSpaceBetween ? "/media/space-between-poster.jpg" : isIVLC ? "/media/ivlc-poster.jpg" : isAkulDev ? "/media/akuldev-poster.jpg" : isFeedHim ? "/media/feed-him-poster.jpg" : "/media/viggle-platform-poster.jpg";
  const isPitchington = title === "Pitchington";
  const isToothAndNail = title === "Tooth and Nail";
  const isUAVPro = title === "UAV Pro";
  const isChecklick = title === "Storefront Redesign";
  const hasScreenshot = title === "Nevada Tours App" || isPitchington || isToothAndNail || isUAVPro || isChecklick;
  const screenshot = isChecklick ? "/media/checklick-storefront-2.png" : isUAVPro ? "/media/uav-pro.png" : isToothAndNail ? "/media/tooth-and-nail.jpg" : isPitchington ? "/media/pitchington.png" : "/media/nevada-tours.png";
  const base = previews[kind] || previews.pipeline;
  const preview = title ? { title, subtitle: "Project overview" } : base;
  const Icon = mobile ? MapPin : kind === "game" || kind === "growth" ? Gamepad2 : kind === "content" ? AudioLines : Layers;
  return <div className={`device-stage ${phoneTrio ? "phone-trio-stage" : ""} ${isContentPipeline ? "content-pipeline-stage" : ""} ${compact ? "device-compact" : ""} ${paused ? "preview-paused" : ""}`}>
    <div className={`project-device ${mobile ? "device-phone" : "device-desktop"}`} aria-hidden="true">
      <div className="device-frame"><div className="device-camera" /><div className={`device-screen screen-${kind} ${hasFootage ? "screen-with-footage" : ""} ${hasScreenshot ? "screen-with-screenshot" : ""}`}>
        {hasScreenshot && <img className="screen-screenshot" style={isToothAndNail ? { objectFit: "cover", objectPosition: "top" } : undefined} src={screenshot} alt="" />}
        {hasFootage && <div className="screen-footage"><img className="footage-poster" src={poster} alt="" /><img className="footage-animation" src={paused ? poster : footage} alt="" /></div>}
        <div className="screen-toolbar"><span /><span /><span /><i>PROJECT</i></div>
        <div className="screen-scene"><div className="screen-orbit orbit-one" /><div className="screen-orbit orbit-two" /><Icon className="screen-icon" strokeWidth={1.2} /><strong>{preview.title}</strong><span className="screen-subtitle">{preview.subtitle}</span><div className="screen-panels"><div /><div /><div /></div><div className="screen-playhead"><i /></div></div>
      </div></div>
      {!mobile && <><div className="device-neck" /><div className="device-foot" /></>}
    </div>
    {isContentPipeline && phoneTrio && [1, 2].map(offset => <div key={offset} className={"project-device device-phone extra-phone extra-phone-" + offset} aria-hidden="true"><div className="device-frame"><div className="device-camera" /><div className="device-screen screen-with-footage"><div className="screen-footage"><img className="footage-poster" src={"/media/content-pipeline-offset-" + offset + "-poster.jpg"} alt="" /><img className="footage-animation" src={"/media/content-pipeline-offset-" + offset + (paused ? "-poster.jpg" : ".gif")} alt="" /></div></div></div></div>)}
    {isContentPipeline && <div className="pipeline-apps" aria-label="YouTube and X"><span className="pipeline-app youtube-app" role="img" aria-label="YouTube"><svg viewBox="0 0 32 24" aria-hidden="true"><rect y="1" width="32" height="22" rx="7" fill="#ff0033"/><path d="M13 7l9 5-9 5z" fill="white"/></svg></span><span className="pipeline-app x-app" role="img" aria-label="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L2.8 2h6.5l4.5 6.8L18.9 2zM17.8 20h1.7L8.4 4H6.6l11.2 16z"/></svg></span></div>}
    <span className="device-caption mono">{hasFootage ? (isContentPipeline ? "CONTENT PIPELINE" : isSteelBallBrawl ? "STEEL BALL BRAWL / GAMEPLAY" : isGamePipeline ? "GAME PROTOTYPING" : isDissonance ? "DISSONANCE / GAMEPLAY" : isOutlawOutdraw ? "OUTLAW OUTDRAW / GAMEPLAY" : isSpaceBetween ? "THE SPACE BETWEEN / GAMEPLAY" : isIVLC ? "IVLC / VIRTUAL TOUR" : isAkulDev ? "AKULDEV" : isFeedHim ? "FEED HIM / GAMEPLAY" : "VIGGLE GAMES PLATFORM") : hasScreenshot ? (isChecklick ? "CHECKLICK / STOREFRONT REDESIGN" : isUAVPro ? "UAV PRO / DASHBOARD DESIGN" : isToothAndNail ? "TOOTH AND NAIL / WEBSITE DESIGN" : isPitchington ? "PITCHINGTON / PROJECT COVER" : "NEVADA TOURS APP / SCREENSHOT") : "PROJECT VISUAL"}</span>
    {!hasScreenshot && <button type="button" className="preview-toggle" aria-label={paused ? "Play preview animation" : "Pause preview animation"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} /> : <Pause size={13} />}</button>}
    <span className="sr-only">{mobile ? "Phone" : "Desktop monitor"} {hasFootage ? (isContentPipeline ? "displaying Agentic Content Pipeline short-form footage." : isSteelBallBrawl ? "displaying Steel Ball Brawl gameplay footage." : isGamePipeline ? "displaying Agentic Game Prototyping Pipeline footage." : isDissonance ? "displaying Dissonance gameplay footage." : isOutlawOutdraw ? "displaying Outlaw Outdraw gameplay footage." : isSpaceBetween ? "displaying The Space Between gameplay footage." : isIVLC ? "displaying IVLC virtual tour footage." : isAkulDev ? "displaying AkulDev gameplay footage." : isFeedHim ? "displaying Feed Him gameplay footage." : "displaying Viggle Games Platform footage.") : hasScreenshot ? (isChecklick ? "displaying the Checklick storefront redesign." : isUAVPro ? "displaying the UAV Pro dashboard redesign." : isToothAndNail ? "displaying the Tooth and Nail website redesign." : isPitchington ? "displaying the Pitchington project cover." : "displaying the Nevada Tours App guided tour map and site controls.") : `displaying an abstract project illustration for ${preview.title}.`}</span>
  </div>;
}
