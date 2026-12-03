import { WorkGallery } from "@/components/work-gallery";
import { SiteFrame } from "@/components/site-frame";
export const metadata = { title: "Selected work — Luka Jovanovic" };
export default function Work() {
  return <SiteFrame><header className="detail-hero"><p className="eyebrow">SELECTED WORK</p><h1>Built with curiosity.<br />Driven by purpose.</h1><p className="detail-lede">Products, systems and experiments at the intersection of engineering and growth.</p></header><WorkGallery /></SiteFrame>;
}
