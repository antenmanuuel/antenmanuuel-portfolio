import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

interface DemoVideoProps {
  title: string;
  video: string;
  preview: string;
}

const DemoVideo = ({ title, video, preview }: DemoVideoProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    // If the browser blocks playback, the controls are still there.
    player.current?.play().catch(() => {});
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Watch the ${title} demo`}
        className="photo relative z-10 block w-full self-center overflow-hidden rounded-2xl border border-border"
      >
        <img src={preview} alt="" width={1280} height={720} loading="lazy" className="block aspect-video w-full object-cover" />
        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 whitespace-nowrap items-center gap-2 rounded-full bg-navy px-5 py-3 font-semibold text-white">
          <Play aria-hidden="true" className="h-4 w-4 fill-current" />
          Watch demo
        </span>
      </button>
      {/* Mounted only while open, so the video is not downloaded before then. */}
      {open && (
        <dialog
          ref={dialog}
          aria-label={`${title} demo video`}
          onClose={() => setOpen(false)}
          onClick={(event) => event.target === dialog.current && dialog.current.close()}
          className="m-auto w-[min(94vw,75rem,142vh)] max-w-none bg-navy text-white backdrop:bg-navy/80"
        >
          <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2">
            <p className="font-semibold">{title}</p>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="p-2">
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <video ref={player} src={video} controls playsInline className="block aspect-video w-full" />
        </dialog>
      )}
    </>
  );
};

export default DemoVideo;
