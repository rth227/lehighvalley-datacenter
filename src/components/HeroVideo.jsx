import { useEffect, useRef, useState } from 'react';

// full-width background video on the home page with the page title on top.
// the video is decorative (no sound, no information the text doesn't give), so it is hidden
// from screen readers. it loops silently, has a pause button (moving content longer than
// 5 seconds needs one), and stays paused on its still image for people who turn on
// "reduce motion" in their device settings.
// files: public/clips/<video.file> and a still frame with the same name ending in .jpg
export default function HeroVideo({ title, video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, []);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="hero-media">
      <video
        ref={ref}
        className="hero-video"
        src={`/clips/${video.file}`}
        poster={`/clips/${video.file.replace(/\.mp4$/, '.jpg')}`}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="hero-media-shade" aria-hidden="true" />
      <div className="wrap hero-media-text">
        <h1>{title}</h1>
      </div>
      <div className="wrap hero-media-bar">
        <span className="hero-media-caption">{video.caption}</span>
        <button type="button" className="hero-media-toggle" onClick={toggle}>
          {playing ? video.pauseLabel : video.playLabel}
        </button>
      </div>
    </div>
  );
}
