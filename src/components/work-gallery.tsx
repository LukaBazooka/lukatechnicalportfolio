"use client";
import { useEffect, useState } from "react";
import { CardLink } from "./bento";
import { ProjectArt } from "./project-art";
import { CompanyIcon } from "./company-icon";
import { caseStudies } from "@/lib/case-studies";
import { companies, projectCompany, type Company } from "@/lib/companies";
export function WorkGallery() {
  const [filter, setFilter] = useState<Company | "All work">("All work");
  useEffect(() => {
    const sync = () => { const company = new URLSearchParams(window.location.search).get("company"); setFilter(company && Object.hasOwn(companies, company) ? company as Company : "All work"); };
    sync(); window.addEventListener("popstate", sync); return () => window.removeEventListener("popstate", sync);
  }, []);
  const visible = caseStudies.filter(study => filter === "All work" || projectCompany(study.slug) === filter);
  return <><div className="company-filters" role="group" aria-label="Filter work by company">{(["All work", ...Object.keys(companies)] as (Company | "All work")[]).map(company => <button key={company} aria-pressed={filter === company} aria-controls="filtered-work" onClick={() => { setFilter(company); const url = new URL(window.location.href); if(company === "All work") url.searchParams.delete("company"); else url.searchParams.set("company", company); window.history.replaceState(null, "", url); }}>{company !== "All work" && <CompanyIcon company={company} />}{company}<span className="company-count">{company === "All work" ? caseStudies.length : caseStudies.filter(study => projectCompany(study.slug) === company).length}</span></button>)}</div><p className="work-filter-status fine-print" role="status">{visible.length} projects · {filter}</p><div className="work-grid" id="filtered-work">{visible.map(study => <article className="work-tile" key={study.slug}><ProjectArt kind={study.visual} title={study.title} compact /><div className="work-tile-copy"><div className="project-company"><CompanyIcon company={projectCompany(study.slug)} /><span>{projectCompany(study.slug)}</span></div><p className="eyebrow">{study.category}</p><h2>{study.title}</h2><p>{study.summary}</p><CardLink href={`/work/${study.slug}`}>Learn more</CardLink></div></article>)}</div></>;
}
