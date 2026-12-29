import {
  ArrowRight,
  ArrowUpRight,
  Play,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NavLink } from "@/components/NavLink";
import { eyeopenerFeature } from "@/data/mediaCoverage";
import { publicAsset } from "@/lib/publicAsset";
import { developmentFacts, developmentPriorities } from "@/data/development";
import { CompanyCTA } from "@/components/CompanyCTA";
import marsLogo from "@/assets/support/mars.svg";
import ibzLogo from "@/assets/support/ibz.svg";
import innovationFactoryLogo from "@/assets/support/innovation-factory.svg";
import lab2MarketLogo from "@/assets/support/lab2market-validate.webp";
import mitacsLogo from "@/assets/support/mitacs.svg";
import baycrestLogo from "@/assets/support/baycrest.png";

const Home = () => {
  return (
  <div className="company-page">
    <section className="bg-[#071525] pt-[4.5rem] text-white" aria-labelledby="lung-heading">
      <h1 id="lung-heading" className="sr-only">Smart Lung Physio™ — Making Chest Percussion Measurable</h1>
      <iframe
        title="Smart Lung Physio™ — interactive chest percussion illustration"
        src={publicAsset("lung-v3/hero.html")}
        className="slp-home-frame block w-full border-0"
      />
      <div className="company-container flex flex-col-reverse gap-4 border-t border-white/15 py-4 lg:py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl text-base leading-relaxed text-slate-200">
          Atabazh Medical is developing Smart Lung Physio™ to guide chest percussion, with input from caregivers and care teams.
        </p>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <NavLink to="/device" className="company-button bg-[#41d9d0] text-[#071525] hover:bg-white">
            Explore the Technology <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className="company-button border border-white/50 text-white hover:border-[#41d9d0] hover:text-[#41d9d0]">
                <Play className="h-4 w-4" aria-hidden="true" />
                Watch Film · 13 sec
              </button>
            </DialogTrigger>
            <DialogContent className="w-[94vw] max-w-4xl gap-0 overflow-hidden rounded-lg border-white/20 bg-[#071525] p-0 text-white">
              <DialogTitle className="px-5 py-4 pr-14 text-base">Smart Lung Physio™</DialogTitle>
              <DialogDescription className="sr-only">
                An illustrative film showing a woman breathing, an animation of the lungs and a design concept for a guided chest percussion device in development.
              </DialogDescription>
              <video
                aria-label="Smart Lung Physio™ concept film"
                className="aspect-video max-h-[calc(90dvh-4rem)] w-full bg-black object-contain"
                src={publicAsset("media/smart-lung-physio-film.mp4")}
                controls
                playsInline
                autoPlay
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

    </section>

    <section
      aria-label="Development at a glance"
      className="border-b border-slate-200 bg-white"
    >
      <div className="company-container grid divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {developmentFacts.map((fact) => (
          <div key={fact.label} className="py-7 sm:px-7 sm:first:pl-0">
            <p className="text-3xl font-semibold tracking-tight text-[#164d69]">
              {fact.value}
            </p>
            <h2 className="mt-1 text-sm font-semibold tracking-normal">
              {fact.label}
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              {fact.context}
            </p>
          </div>
        ))}
      </div>
    </section>


    <section className="company-section border-y border-slate-200 bg-[#f3f6f8]">
      <div className="company-container">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="company-eyebrow">Development program</p>
            <h2 className="company-heading mt-4">
              From prototype to structured evaluation
            </h2>
          </div>
          <p className="company-lead text-slate-600 lg:pt-8">
            We have developed three prototype generations and used stakeholder interviews to inform the design. We are now preparing to evaluate technical performance and usability under defined conditions.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {developmentPriorities.map((item, i) => (
            <article
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-7"
            >
              <p className="text-xs font-semibold tracking-widest text-[#164d69]">
                0{i + 1} / DEVELOPMENT PRIORITY
              </p>
              <h3 className="mt-5 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm text-slate-500">
            Review our engineering records, evaluation priorities and current stage of development.
          </p>
          <NavLink
            to="/clinical-evidence"
            className="company-text-link shrink-0"
          >
            Evidence & development{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>
      </div>
    </section>

    <section className="company-section bg-white">
      <div className="company-container grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="company-eyebrow">Initial care-setting focus</p>
          <h2 className="company-heading mt-4">
            Designing around long-term care workflows
          </h2>
          <p className="company-lead mt-5 text-slate-600">
            Care teams need practical setup, clear training, and documentation
            that fits their routines. Those needs guide our device design and evaluation plans.
          </p>
          <NavLink to="/long-term-care" className="company-text-link mt-6">
            Explore LTC evaluation priorities{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>
        <div className="rounded-2xl border border-[#d2e4ea] bg-[#eaf2f7] p-8 text-slate-950 sm:p-10">
          <p className="company-eyebrow !text-[#164d69]">Company & team</p>
          <h2 className="mt-4 text-2xl font-semibold leading-[1.2] tracking-tight sm:text-3xl">
            Engineering, clinical input and commercialization
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Led by biomedical engineer Ali Abedinpour, Atabazh brings together
            technical contributors and advisors across mechanical design,
            electronics, embedded systems, respiratory care, and market
            development.
          </p>
          <NavLink to="/about" className="company-text-link mt-6 !text-[#164d69]">
            Meet the team <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>
      </div>
    </section>

    <section className="border-t border-slate-200 bg-[#f8fafc] py-12">
      <div className="company-container">
        <div className="flex flex-col justify-between gap-3 sm:flex-row">
          <h2 className="text-base font-semibold tracking-normal">
            Development programs and support
          </h2>
          <NavLink to="/about" className="company-text-link text-sm">
            View company background{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>
        <div className="mt-8 grid grid-cols-3 items-center gap-7 md:grid-cols-6">
          {[
            { name: "MaRS", src: marsLogo },
            { name: "Innovation Boost Zone", src: ibzLogo },
            { name: "Innovation Factory", src: innovationFactoryLogo },
            { name: "Lab2Market Validate", src: lab2MarketLogo },
            { name: "Mitacs", src: mitacsLogo },
            { name: "Baycrest", src: baycrestLogo },
          ].map((item) => (
            <div className="flex h-16 justify-center" key={item.name}>
              <img
                src={item.src}
                alt={item.name}
                loading="lazy"
                className="max-h-14 max-w-[110px] object-contain grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
      <a
        href={eyeopenerFeature.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block border-y border-slate-200 bg-white transition-colors hover:bg-[#eaf2f7]"
      >
        <div className="company-container flex items-center gap-4 py-4">
          <img
            src={publicAsset("media/eyeopener-ali-smart-lung.jpg")}
            alt=""
            width={64}
            height={44}
            className="h-11 w-16 shrink-0 rounded object-cover"
          />
          <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#164d69]">
              In the news · The Eyeopener
            </span>
            <span className="mt-1 block text-sm text-slate-900 sm:mt-0">
              The story behind Smart Lung Physio™
            </span>
          </div>
          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-[#164d69]"
            aria-hidden="true"
          />
          <span className="sr-only">Read the article (opens in a new tab)</span>
        </div>
      </a>
    <CompanyCTA />
    <p className="company-container py-5 text-xs leading-5 text-slate-600">
      3D anatomy adapted from the <a className="underline" href="https://humanatlas.io/3d-reference-library">Human Reference Atlas</a> (K. Browne, H. Schlehlein et al., HuBMAP), based on Visible Human Male, U.S. National Library of Medicine, and <a className="underline" href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html">BodyParts3D</a>, © The Database Center for Life Science. Both modified under <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
    </p>
  </div>
);
};
export default Home;
