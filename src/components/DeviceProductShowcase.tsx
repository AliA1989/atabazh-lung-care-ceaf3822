import { useState } from "react";
import { publicAsset } from "@/lib/publicAsset";

const features = [
  {
    name: "Handgrip",
    text: "The top handle gives the caregiver a place to hold and angle the device. Motion sensors track its orientation.",
    top: "18%", left: "53%",
  },
  {
    name: "Feedback display",
    text: "The proposed display shows contact force, percussion rate and session time together. The values shown here are examples.",
    top: "41%", left: "65%",
  },
  {
    name: "Contact surface",
    text: "The rounded base is where the device delivers mechanical taps to the chest wall. We’re testing how contact conditions affect each tap.",
    top: "86%", left: "51%",
  },
];

const DeviceProductShowcase = () => {
  const [selected, setSelected] = useState(1);
  return (
    <section aria-labelledby="design-heading" className="border-b border-slate-200 bg-white py-14 lg:py-20">
      <div className="company-container grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#006e70]">Device design</p>
          <h2 id="design-heading" className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            A closer look at Smart Lung Physio™
          </h2>
          <p className="mt-4 leading-7 text-slate-600">Select a component to explore its role.</p>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {features.map(({name, text}, i) => (
              <div key={name}>
                <button
                  type="button"
                  aria-expanded={selected === i}
                  aria-controls={`feature-${i}`}
                  aria-disabled={selected === i}
                  onClick={() => setSelected(i)}
                  className="flex w-full items-center gap-4 py-4 text-left text-lg font-semibold focus-visible:outline-teal-600"
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-sm ${selected === i ? "bg-[#0c555d] text-white" : "bg-slate-100 text-slate-600"}`}>0{i+1}</span>
                  {name}
                  <span className="ml-auto text-xl text-teal-700" aria-hidden="true">{selected === i ? "−" : "+"}</span>
                </button>
                <p id={`feature-${i}`} hidden={selected !== i} className="pb-5 pl-12 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-[#edf6fb] to-[#c1d5df]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[25rem]">
            <img src={publicAsset("media/slp-design.webp")} alt="Smart Lung Physio component locations" width={1440} height={1800} className="h-full w-full object-contain" />
            {features.map(({name, top, left}, i) => (
              <button
                key={name}
                type="button"
                aria-label={`Show ${name.toLowerCase()}`}
                aria-pressed={selected === i}
                aria-controls={`feature-${i}`}
                onClick={() => setSelected(i)}
                style={{top, left}}
                className="absolute grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-teal-700"
              >
                <span className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-sm font-bold shadow-lg ${selected === i ? "bg-[#41d9d0] text-slate-950 ring-8 ring-teal-400/30" : "bg-[#071525] text-white"}`}>0{i+1}</span>
              </button>
            ))}
          </div>
          <p className="px-4 pb-5 text-center text-sm font-semibold text-slate-800" aria-live="polite">0{selected+1} · {features[selected].name}</p>
        </div>
      </div>
    </section>
  );
};

export default DeviceProductShowcase;
