import { ArrowRight } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export const CompanyCTA = () => (
  <section className="company-section border-t border-white/10 bg-[#0b2236] text-white">
    <div className="company-container grid items-center gap-8 lg:grid-cols-[1fr_auto]">
      <div>
        <p className="company-eyebrow !text-[#65e3da]">Work with Atabazh</p>
        <h2 className="mt-4 text-3xl leading-tight tracking-tight sm:text-4xl">
          Discuss evaluation or collaboration
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">
          Talk with us about technical evaluation, research collaboration, long-term care pilot planning or commercialization.
        </p>
      </div>
      <NavLink
        to="/contact?intent=call"
        className="company-button bg-[#41d9d0] text-[#071525] hover:bg-white"
      >
        Discuss a collaboration{" "}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </NavLink>
    </div>
  </section>
);
