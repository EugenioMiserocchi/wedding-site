import { gsap } from "gsap";
import { el } from "../lib/dom.js";

export function envelope(onOpen) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealed = false;
  let ticking = false;
  let lastProgress = 0;

  const video = el("video", {
    class: "envelope-video__media",
    src: "/assets/video/busta.mp4",
    preload: "auto",
    playsinline: "playsinline",
    muted: "muted"
  });

  const wrapper = el(
    "div",
    {
      class: "envelope-video",
      role: "button",
      tabindex: "0",
      "aria-label": "Apri invito",
      onkeydown: (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          wrapper.click();
        }
      },
      onclick: (event) => {
        event.preventDefault();
        if (wrapper.dataset.opened === "true") return;
        wrapper.dataset.opened = "true";
        video.currentTime = 0;
        video.play();
      }
    },
    video
  );

  const revealOnce = () => {
    if (revealed) return;
    revealed = true;
    if (typeof onOpen === "function") onOpen();
  };

  const setProgress = gsap.quickSetter(wrapper, "--video-progress", "");

  const getProgress = () => {
    if (!video.duration) return null;
    return video.currentTime / video.duration;
  };

  const updateProgress = (progressValue) => {
    const progress = Math.min(1, Math.max(0, progressValue));
    lastProgress = progress;
    if (!prefersReduced) {
      setProgress(progress.toFixed(4));
    }
    if (progress > 0.55) {
      revealOnce();
    }
  };

  const tick = () => {
    if (!ticking) return;
    const progress = getProgress();
    if (typeof progress === "number") {
      updateProgress(progress);
    }
  };

  const stopTicking = () => {
    if (ticking) {
      ticking = false;
      gsap.ticker.remove(tick);
    }
  };

  video.addEventListener("play", () => {
    if (prefersReduced) return;
    if (!ticking) {
      ticking = true;
      gsap.ticker.add(tick);
    }
  });

  video.addEventListener("pause", stopTicking);
  video.addEventListener("ended", stopTicking);

  video.addEventListener("timeupdate", () => {
    if (prefersReduced) {
      const progress = getProgress();
      if (typeof progress === "number") {
        updateProgress(progress);
      }
    }
  });

  video.addEventListener("ended", () => {
    wrapper.classList.add("ended");
    setProgress("1");
    lastProgress = 1;
    revealOnce();
  });

  return wrapper;
}
