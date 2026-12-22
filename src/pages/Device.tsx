import LungTechnologyExplainer from "@/components/LungTechnologyExplainer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import DeviceProductShowcase from "@/components/DeviceProductShowcase";
import DeviceMeasurementSection from "@/components/DeviceMeasurementSection";
import LivePlatformSection from "@/components/LivePlatformSection";
import { publicAsset } from "@/lib/publicAsset";

const Device = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-950">
      <section className="relative overflow-hidden bg-[#071525] pb-14 pt-28 text-white lg:pb-20 lg:pt-36"
        style={{ backgroundImage: "radial-gradient(ellipse at 76% 44%, #19435a 0%, #0b2236 38%, #071525 73%)" }}>
        <div className="company-container">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#65e3da]">Smart Lung Physio™</p>
              <h1 className="text-4xl font-semibold leading-[1.09] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
                Localized chest percussion, <span className="text-[#80e6dd]">guided by sensing</span>
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-slate-200">
                We are developing a handheld airway-clearance device that combines mechanical chest percussion with contact sensing, orientation feedback and a connected caregiver interface.
              </p>
              <NavLink to="/contact" className="company-button bg-[#41d9d0] text-[#071525] hover:bg-white">
                Request More Information <ArrowRight size={17} aria-hidden="true" />
              </NavLink>
            </div>
            <div>
              <div className="relative mx-auto w-full max-w-[27rem]">
                <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-white">
                    <img
                      src={publicAsset("media/smart-lung-physio-device-hero.webp")}
                      alt="Illustrative Smart Lung Physio physical device visualization based on the functional prototype"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#0b1b2f]/95 px-4 py-3.5 text-white backdrop-blur-sm sm:px-5 sm:py-4">
                      <p className="text-xs font-semibold sm:text-sm">Based on our functional prototype</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        Concept interface with sample values. Current prototype uses mains power.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </section>

      <DeviceProductShowcase />

      <LungTechnologyExplainer layout="compact" />

      <DeviceMeasurementSection />

      <LivePlatformSection />

      {/* Designed for Care Settings - Unified styling */}
      <section className="border-t border-slate-200 bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-slate-800">Built around caregiver usability</h2>
          </ScrollReveal>

          <div className="space-y-6">
            <ScrollReveal>
              <Card className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-8 lg:p-10">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                      <h3 className="text-2xl lg:text-3xl font-bold text-slate-800">Structured onboarding</h3>
                      <p className="text-base text-slate-600">
                        The system is designed to help caregivers get started with guided workflows, visual prompts and practical reference material.
                      </p>
                    </div>
                    <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100/50">
                      <ul className="space-y-3 text-sm">
                        {["Intuitive companion app interface", "Instructional content in the app", "Session guidance and documentation prompts", "Technical support planning"].map((item, i) => (
                          <li key={i} className="flex items-start text-slate-700">
                            <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <Card className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                <CardContent className="p-8 lg:p-10">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="order-2 md:order-1 bg-blue-50/50 p-6 rounded-xl border border-blue-100/50">
                      <ul className="space-y-3 text-sm">
                        {["Handheld functional prototype", "Current prototype uses mains power", "Patient-contact interface under development", "Cleaning and material requirements under review"].map((item, i) => (
                          <li key={i} className="flex items-start text-slate-700">
                            <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4 order-1 md:order-2">
                      <h3 className="text-2xl lg:text-3xl font-bold text-slate-800">Form factor and hygiene development</h3>
                      <p className="text-base text-slate-600">
                        The current handheld prototype is mains-powered. Portability, patient-interface materials, and cleaning workflows are being evaluated for supervised care environments.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section - Soft Blue Gradient */}
      <section className="border-t border-white/10 bg-[#0b2236] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="container mx-auto max-w-4xl space-y-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold tracking-[-0.04em] text-white md:text-4xl lg:text-[2.75rem]">Discuss product fit for your care setting</h2>
            <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-200">
              Talk with our team about clinical workflows, a possible pilot or a technical review.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center pt-4">
              <Button 
                asChild 
                size="lg" 
                className="h-auto rounded-lg bg-[#41d9d0] px-6 py-3.5 text-sm font-semibold text-[#071525] hover:bg-white"
              >
                <NavLink to="/contact" className="flex items-center gap-2">
                  Request More Information
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Device;
