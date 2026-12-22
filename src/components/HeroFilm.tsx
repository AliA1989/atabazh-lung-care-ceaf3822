import { publicAsset } from "@/lib/publicAsset";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

// Optimized approved media is served as separate files.
const media = (name: string) => publicAsset(`media/hero-review/${name}`);

export default function HeroFilm({ open }: { open: boolean }) {
  return (
    <>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-2xl border-white/20 bg-[#071321] p-5 text-white motion-reduce:!animate-none [&>button]:min-h-11 [&>button]:min-w-11">
        <DialogTitle className="pr-12">The Smart Lung Physio story</DialogTitle>
        <DialogDescription className="pr-10 text-slate-300">Discover the story behind Smart Lung Physio. Press Play to watch with sound. Captions are included in the film.</DialogDescription>
        {/* Mounted only while open; no autoplay. Unmounting stops audio on close. */}
        {open && <video controls playsInline preload="metadata" poster={media("poster.webp")} className="aspect-video w-full rounded-lg" aria-label="Complete Smart Lung Physio promotional film, 39 seconds">
          <source src={publicAsset("media/smart-lung-full-story.mp4")} type="video/mp4" />
          Your browser does not support this video.
        </video>}
      </DialogContent>
    </>
  );
}
