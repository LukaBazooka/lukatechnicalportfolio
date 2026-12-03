const shorts = [
  { id: "SgCn-sa4vZ4", label: "AkulDev Short 1" },
  { id: "BgHIMVxn-V8", label: "AkulDev Short 2" },
];

export function AkulDevShorts() {
  return <div className="akuldev-shorts" aria-label="AkulDev YouTube Shorts">
    {shorts.map(short => <article className="akuldev-short-card" key={short.id}>
      <div className="akuldev-short-video">
        <iframe
          src={`https://www.youtube.com/embed/${short.id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${short.id}`}
          title={short.label}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <a href={`https://www.youtube.com/shorts/${short.id}`} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
    </article>)}
  </div>;
}
