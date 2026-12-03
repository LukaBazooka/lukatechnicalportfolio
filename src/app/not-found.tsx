import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
export default function NotFound() { return <SiteFrame><header className="detail-hero"><p className="eyebrow">404 / UNCHARTED TERRITORY</p><h1>This one hasn’t<br />been built yet.</h1><p className="detail-lede">Let’s head back to something that has.</p><Link className="solid-button" href="/work">Explore the work</Link></header></SiteFrame>; }
