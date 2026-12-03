
export function AboutAppBadge({ app }: { app: "youtube" | "music" | "photos" | "playstation" }) {
  const labels = { youtube: "YouTube", music: "Apple Music", photos: "Photos", playstation: "PlayStation" };
  return <span className={"about-app-badge app-badge-" + app} role="img" aria-label={labels[app]}>
    {app === "youtube" && <svg viewBox="0 0 32 24" aria-hidden="true"><rect y="1" width="32" height="22" rx="6" fill="#ff0033"/><path d="M13 7l9 5-9 5z" fill="white"/></svg>}
    {app === "music" && <img src="/media/apple-music.png" alt="" width={46} height={46} />}
    {app === "photos" && <svg viewBox="0 0 40 40" aria-hidden="true">{["#ffb52b","#ff8b30","#ff555d","#d56bb8","#6e88df","#63cce3","#65c68b","#b5d34c"].map((color,i)=><ellipse key={color} cx="20" cy="11" rx="6" ry="10" fill={color} fillOpacity=".8" transform={"rotate("+(i*45)+" 20 20)"}/>)}</svg>}
    {app === "playstation" && <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.984 2.596v17.548l3.915 1.261V6.688c0-.69.304-1.152.794-.994.636.18.76.815.76 1.504v5.877c2.44 1.18 4.36-.001 4.36-3.116 0-3.197-1.126-4.619-4.437-5.77-1.307-.448-3.733-1.19-5.392-1.593zM4.656 14.6c-1.53.54-3.09 1.147-4.402 2.075-1.004.747-.668 2.043 1.53 2.653 2.354.775 4.647.934 6.174.525v-1.979l-1.885.631c-.719.244-1.775.295-2.36.102-.582-.191-.473-.544.247-.788l3.998-1.431V14.18l-3.302.42zm10.319-.079v2.127l3.314-1.174c.72-.246 1.776-.295 2.36-.104.582.193.471.545-.249.789l-5.425 1.96v2.052l7.459-2.709c1.005-.368 1.454-.893 1.283-1.381-.277-.797-2.24-1.27-3.42-1.494-1.532-.266-3.274-.326-5.322-.066z"/></svg>}
  </span>;
}
