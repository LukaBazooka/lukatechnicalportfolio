import { UserRound } from "lucide-react";
import { companies, type Company } from "@/lib/companies";
export function CompanyIcon({ company }: { company: Company }) {
  const logo = companies[company].logo;
  return logo ? <img className="company-logo" src={logo} alt="" width={26} height={26} /> : <UserRound className="company-logo" size={26} aria-hidden="true" />;
}
