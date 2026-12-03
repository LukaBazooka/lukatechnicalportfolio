"use client";
import { useEffect, useRef, useState } from "react";
import { geoOrthographic, geoPath, geoGraticule } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { X, RotateCcw } from "lucide-react";
import { TorontoTime } from "./interactive";
const HOME = { yaw: 79.38, pitch: -25 };
const VISITED = new Set(["CAN", "USA", "ESP", "MAR", "FRA", "DEU", "NLD", "GRC", "HRV", "BIH", "SRB"]);
const PLACES = [
{name:"Toronto",country:"Canada",lat:43.65,lon:-79.38,dx:-35,dy:24,description:"Where I’m currently based, and where all my coolest projects are being built."},
{name:"Ottawa",country:"Canada",lat:45.42,lon:-75.70,dx:24,dy:-22,description:"My hometown and where I went to school."},
{name:"Mostar",country:"Bosnia and Herzegovina",lat:43.34,lon:17.81,dx:-30,dy:30,description:"My father’s hometown."},
{name:"Petrinja",country:"Croatia",lat:45.44,lon:16.28,dx:-42,dy:-24,description:"My mother’s hometown."},
{name:"Belgrade",country:"Serbia",lat:44.79,lon:20.45,dx:40,dy:0,description:"Where all my family lives."},
];
const rad = Math.PI / 180;
function project(lat: number, lon: number, yaw: number, pitch: number) {
  const x = Math.cos(lat * rad) * Math.sin((lon + yaw) * rad);
  const y = -Math.sin(lat * rad);
  const z = Math.cos(lat * rad) * Math.cos((lon + yaw) * rad);
  return { x: 200 + x * 155, y: 200 + (y * Math.cos(pitch * rad) - z * Math.sin(pitch * rad)) * 155, z: y * Math.sin(pitch * rad) + z * Math.cos(pitch * rad) };
}
export function LocationExplorer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number; id: number } | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { if(new URLSearchParams(window.location.search).get("globe") === "open") setOpen(true); }, []);
  const [countries, setCountries] = useState<FeatureCollection<Geometry, {name: string; code: string}> | null>(null);
  const [mapError, setMapError] = useState(false);
  useEffect(() => { if (!open || countries) return; const controller = new AbortController(); fetch("/data/countries.geojson", {signal:controller.signal}).then(r => {if(!r.ok) throw Error("Map unavailable"); return r.json();}).then(data => {setCountries(data);setMapError(false);}).catch(error => {if(error.name !== "AbortError") setMapError(true);}); return () => controller.abort(); }, [open, countries]);
  const [rotation, setRotation] = useState(HOME);
  const [selected, setSelected] = useState<typeof PLACES[number] | null>(null);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { document.body.style.overflow = old; };
  }, [open]);
  function close() { const url = new URL(window.location.href); if(url.searchParams.has("globe")) { url.searchParams.delete("globe"); window.history.replaceState(null, "", url); } dialog.current?.close(); setOpen(false); trigger.current?.focus(); }
  const projection = geoOrthographic().translate([200,200]).scale(155).rotate([rotation.yaw, rotation.pitch]).clipAngle(90);
  const path = geoPath(projection);
  function selectPlace(place: typeof PLACES[number]) { setSelected(place); setRotation({yaw:-place.lon,pitch:-place.lat}); }
  return <><button ref={trigger} className="location-open" aria-label="Explore Toronto on an interactive globe" aria-haspopup="dialog" onClick={() => setOpen(true)} /><dialog ref={dialog} className="location-dialog" aria-labelledby="globe-title" onCancel={event => { event.preventDefault(); close(); }} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="location-panel"><header><p className="eyebrow">A SMALL DOT ON A BIG PLANET</p><button className="theme-toggle" aria-label="Close globe" onClick={close} autoFocus><X size={18} /></button></header><h2 id="globe-title">Hello from<br />Toronto.</h2><p className="globe-intro">Based in Toronto, Canada. Building things for people everywhere.</p>
    <div className="globe-explorer-layout"><div><svg className={`interactive-globe ${dragging ? "is-dragging" : ""}`} viewBox="0 0 400 400" role="group" aria-label="Rotatable three-dimensional grid globe" aria-describedby="globe-help" tabIndex={0}
      onPointerDown={event => { if (event.pointerType === "mouse" && event.button !== 0) return; event.currentTarget.setPointerCapture(event.pointerId); drag.current = { x: event.clientX, y: event.clientY, ...rotation, id: event.pointerId }; setDragging(true); }}
      onPointerMove={event => { const start = drag.current; if (!start || start.id !== event.pointerId) return; setRotation({ yaw: start.yaw + (event.clientX-start.x)*.5, pitch: Math.max(-85, Math.min(85, start.pitch-(event.clientY-start.y)*.5)) }); }}
      onPointerUp={event => { drag.current=null; setDragging(false); if(event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); }}
      onPointerCancel={() => { drag.current=null; setDragging(false); }} onLostPointerCapture={() => { drag.current=null; setDragging(false); }}
      onKeyDown={event => { const steps: Record<string, number[]> = { ArrowLeft: [-10,0], ArrowRight: [10,0], ArrowUp: [0,10], ArrowDown: [0,-10] }; if(event.key === "Home") { event.preventDefault();setRotation(HOME); } else if(steps[event.key]) { event.preventDefault();const [x,y]=steps[event.key];setRotation(r=>({yaw:r.yaw+x,pitch:Math.max(-85,Math.min(85,r.pitch+y))})); } }}>
      <circle cx="200" cy="200" r="155" className="globe-sphere" />
      <g className="globe-countries">{countries?.features.map(country => <path key={country.properties.code} d={path(country) || undefined} className={VISITED.has(country.properties.code) ? "country visited-country" : "country"}><title>{country.properties.name}{VISITED.has(country.properties.code) ? " — visited" : ""}</title></path>)}</g><path className="globe-grid" d={path(geoGraticule().step([15,15])()) || undefined} aria-hidden="true" />
      {PLACES.map(place => {
const pin = project(place.lat,place.lon,rotation.yaw,rotation.pitch);
if(pin.z < 0) return null;
const x=pin.x+place.dx,y=pin.y+place.dy;
return <g key={place.name} className="globe-place" role="button" tabIndex={0} aria-label={"Learn about " + place.name} aria-pressed={selected?.name===place.name} onPointerDown={e=>e.stopPropagation()} onClick={()=>selectPlace(place)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();selectPlace(place);}}}>
<path d={"M"+pin.x+","+pin.y+"L"+x+","+y} className="globe-place-line"/><circle cx={pin.x} cy={pin.y} r="3" className="globe-pin"/><rect x={x-27} y={y-12} width="54" height="24" rx="8" className="globe-place-tag"/><text x={x} y={y+3} textAnchor="middle" className="globe-place-label">{place.name}</text></g>;
})}
    </svg></div><aside className="globe-place-panel" aria-label="Places important to me"><p className="eyebrow">PLACES THAT SHAPED ME</p><div className="globe-place-options">{PLACES.map(place=><button key={place.name} onClick={()=>selectPlace(place)} aria-pressed={selected?.name===place.name}>{place.name}</button>)}</div><div aria-live="polite">{selected ? <section className="globe-place-detail"><button className="globe-place-dismiss" aria-label="Close location description" onClick={()=>setSelected(null)}><X size={16}/></button><h3>{selected.name}</h3><p className="globe-place-country">{selected.country}</p><p>{selected.description}</p></section> : <p className="fine-print">Pick a marker or a city to see why it’s important to me.</p>}</div></aside></div>
    <p id="globe-help" className="fine-print">Drag to spin · Arrow keys to rotate · Home to reset</p><button className="globe-reset" onClick={() => setRotation(HOME)}><RotateCcw size={15} /> Back to Toronto</button><div className="globe-location"><span className="mono">43.65° N / 79.38° W</span><TorontoTime /></div><p className="fine-print">{mapError ? "Country map could not load. Close and reopen to retry." : !countries ? "Loading country outlines…" : "Country outlines: Natural Earth (1:110m)."}</p><div className="visited-legend"><span aria-hidden="true" />11 countries visited</div><p className="fine-print">Canada, USA, Spain, Morocco, France, Germany, Netherlands, Greece, Croatia, Bosnia and Herzegovina, Serbia.</p></div>
  </dialog></>;
}

