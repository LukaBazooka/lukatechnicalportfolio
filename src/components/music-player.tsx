"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";
type Controller = { resume(): void; pause(): void; destroy(): void; addListener(event: string, callback: (event: { data: { isPaused: boolean; isBuffering: boolean } }) => void): void };
type API = { createController(element: HTMLElement, options: { uri: string; width: string; height: number }, callback: (controller: Controller) => void): void };
let apiPromise: Promise<API> | undefined;
function loadSpotify() {
  return apiPromise ??= new Promise<API>((resolve, reject) => {
    const win = window as Window & { onSpotifyIframeApiReady?: (api: API) => void };
    win.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script"); script.src = "https://open.spotify.com/embed/iframe-api/v1"; script.async = true;
    script.onerror = () => { apiPromise = undefined; reject(new Error("Spotify unavailable")); };
    document.body.appendChild(script);
  });
}
export function MusicPlayer() {
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<Controller | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState("Loading Spotify…");

  useEffect(() => {
    let disposed = false;
    const mount = document.createElement("div"); host.current?.appendChild(mount);
    loadSpotify().then(api => { if(disposed) return; api.createController(mount, {uri:"spotify:track:1qG89knvfz9BKvO3tTcpeP",width:"100%",height:152}, value => {
      if(disposed) { value.destroy(); return; } controller.current=value;
      value.addListener("ready", () => {setReady(true);setStatus("Ready to listen");});
      value.addListener("playback_update", event => {setPlaying(!event.data.isPaused);setStatus(event.data.isBuffering ? "Buffering…" : event.data.isPaused ? "Paused" : "Playing on Spotify");});
    }); }).catch(()=>{if(!disposed)setStatus("Spotify couldn’t load. Use the link below.");});
    return () => { disposed=true; controller.current?.destroy(); controller.current=null; mount.remove(); };
  }, []);
  return <div className="custom-music-player"><img className="headlines-cover" src="/media/take-care-cover.jpg" alt="Take Care album cover by Drake" width={160} height={160} /><div className="custom-music-controls" role="group" aria-label="Headlines playback"><button onClick={()=>{controller.current?.resume();setStatus("Starting… If playback doesn’t begin, use the Spotify link below.");}} disabled={!ready || playing} aria-label="Play Headlines"><Play size={20} fill="currentColor"/>Play</button><button onClick={()=>controller.current?.pause()} disabled={!ready || !playing} aria-label="Pause Headlines"><Pause size={20}/>Pause</button></div><p className="music-status" role="status">{status}</p><div ref={host} className="spotify-embed spotify-concealed" aria-hidden="true" inert/></div>;
}
