import { Gamepad2 } from "lucide-react";

export function FeedHimLinks({ showSteam = true, playHref }: { showSteam?: boolean; playHref?: string }) {
  return <div className="project-social-links">
    <span className="eyebrow">SEE MORE HERE</span>
    <div>
      <a className="solid-button project-social-button project-social-youtube" href="https://youtube.com/@akulgamedev?si=4ruFdnbi20WUJVo9" target="_blank" rel="noreferrer">
        <svg viewBox="0 0 32 24" aria-hidden="true"><rect y="1" width="32" height="22" rx="7" fill="white"/><path d="M13 7l9 5-9 5z" fill="#e60000"/></svg><span>YouTube ↗</span>
      </a>
      {showSteam && <a className="solid-button project-social-button project-social-steam" href="https://store.steampowered.com/app/4854730/FEED_HIM/" target="_blank" rel="noreferrer">
        <Gamepad2 aria-hidden="true" size={20}/><span>Steam ↗</span>
      </a>}
      {playHref && <a className="solid-button" href={playHref} target="_blank" rel="noreferrer">Play Here ↗</a>}
    </div>
  </div>;
}

export function FeedHimVideo() {
  const id = "BO2OhIMd5NM";
  return <div className="feed-him-video-card">
    <div className="feed-him-video-frame"><iframe src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${id}`} title="Feed Him video" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
    <div className="feed-him-video-meta"><span className="eyebrow">WATCH THE GAME</span><a href={`https://youtu.be/${id}`} target="_blank" rel="noreferrer">Watch on YouTube ↗</a></div>
  </div>;
}
