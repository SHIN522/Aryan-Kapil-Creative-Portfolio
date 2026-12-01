'use client';

import {useEffect, useRef, useState} from 'react';

const reel = '/videos/aryan-kapil-showreel.mp4';

export default function ReelPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);

  async function play() {
    try {
      await video.current?.play();
      video.current?.focus();
    } catch {
      setError(true);
    }
  }

  return (
    <div className="reel-player">
      <video ref={video} controls={!ready || started || error} playsInline preload="none"
        poster="/videos/showreel-poster.webp" aria-label="Aryan Kapil’s showreel"
        onPlay={() => { setStarted(true); setError(false); }}
        onError={() => setError(true)}>
        <source src={reel} type="video/mp4" />
        <a href={reel}>Open the showreel video</a>
      </video>
      {ready && !started && !error && (
        <button type="button" className="reel-play" aria-label="Play showreel" onClick={play}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path fill="currentColor" d="M8 4.5 20 12 8 19.5Z" />
          </svg>
        </button>
      )}
      {error && <p className="reel-play-error" role="status"><a href={reel}>Open the showreel video</a></p>}
    </div>
  );
}
