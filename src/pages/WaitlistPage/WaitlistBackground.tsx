import { memo, useEffect, useRef } from "react";
import videoSource from "@/assets/videos/bg_wl.mp4";
import poster from "@/assets/images/waitlist-poster.jpg";

const FADE_MS = 350;

/** Keep the outgoing frame visible until the next player's first frame is ready. */
export const WaitlistBackground = memo(function WaitlistBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(rootRef.current?.querySelectorAll("video") ?? []);
    if (videos.length !== 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0;
    let revision = 0;
    let disposed = false;
    let transitioning = false;
    let cancelFrame: (() => void) | undefined;
    let cancelFirstFrame: (() => void) | undefined;
    let fadeTimer: number | undefined;

    function nextFrame(video: HTMLVideoElement, callback: () => void) {
      if ("requestVideoFrameCallback" in video) {
        const id = video.requestVideoFrameCallback(callback);
        return () => video.cancelVideoFrameCallback(id);
      }
      const id = window.requestAnimationFrame(callback);
      return () => window.cancelAnimationFrame(id);
    }

    function watch() {
      const current = videos[active];
      cancelFrame = nextFrame(current, () => {
        if (disposed) return;
        if (document.hidden || motion.matches) {
          syncPlayback();
          return;
        }
        if (
          !transitioning &&
          Number.isFinite(current.duration) &&
          current.currentTime >= current.duration - FADE_MS / 1000 - 0.1
        ) {
          void handoff();
        } else if (!transitioning) {
          watch();
        }
      });
    }

    async function handoff() {
      if (transitioning || disposed || document.hidden || motion.matches)
        return;
      transitioning = true;
      const token = revision;
      const outgoing = videos[active];
      const incomingIndex = 1 - active;
      const incoming = videos[incomingIndex];
      incoming.currentTime = 0;

      try {
        await incoming.play();
        if (disposed || token !== revision) return;
        cancelFirstFrame = nextFrame(incoming, () => {
          if (disposed || token !== revision) return;
          // Fade only the upper layer; a fully opaque frame remains underneath.
          outgoing.style.zIndex = "0";
          incoming.style.zIndex = "1";
          incoming.style.opacity = "1";
          active = incomingIndex;
          fadeTimer = window.setTimeout(() => {
            outgoing.style.opacity = "0";
            outgoing.pause();
            outgoing.currentTime = 0;
            transitioning = false;
            watch();
          }, FADE_MS);
        });
      } catch {
        if (disposed || token !== revision) return;
        transitioning = false;
        // If a second decoder is unavailable, still loop with the current player.
        outgoing.loop = true;
        void outgoing.play().catch(() => {});
        watch();
      }
    }

    function syncPlayback() {
      revision += 1;
      const token = revision;
      cancelFrame?.();
      cancelFirstFrame?.();
      window.clearTimeout(fadeTimer);
      transitioning = false;
      videos.forEach((video, index) => {
        video.pause();
        video.style.transition = "none";
        video.style.opacity = !motion.matches && index === active ? "1" : "0";
        video.style.zIndex = index === active ? "1" : "0";
      });
      if (document.hidden || motion.matches) return;
      void videos[active]
        .play()
        .then(() => {
          if (disposed || token !== revision) return;
          videos.forEach((video) => {
            video.style.transition = "opacity " + FADE_MS + "ms linear";
          });
          watch();
        })
        .catch(() => {
          // Decorative video may be blocked by the browser; the poster stays visible.
        });
    }

    const ended = () => void handoff();
    videos.forEach((video) => video.addEventListener("ended", ended));
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", syncPlayback);
    syncPlayback();

    return () => {
      disposed = true;
      revision += 1;
      cancelFrame?.();
      cancelFirstFrame?.();
      window.clearTimeout(fadeTimer);
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", syncPlayback);
      videos.forEach((video) => {
        video.removeEventListener("ended", ended);
        video.pause();
      });
    };
  }, []);

  return (
    <div ref={rootRef} className="waitlist-background" aria-hidden="true">
      <img className="waitlist-background-poster" src={poster} alt="" />
      {[0, 1].map((index) => (
        <video
          key={index}
          src={videoSource}
          poster={poster}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          tabIndex={-1}
        />
      ))}
    </div>
  );
});
