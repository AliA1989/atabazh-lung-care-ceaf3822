import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { publicAsset } from "@/lib/publicAsset";

export const ProductFilm = () => (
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
);
