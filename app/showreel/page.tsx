import type {Metadata} from 'next';
import ReelPlayer from '../../components/ReelPlayer';
import './showreel.css';

export const metadata: Metadata = {
  title: 'Showreel',
  description: 'A 22-second cut of Aryan Kapil’s films, photography and design.',
  alternates: {canonical: '/showreel'},
  openGraph: {images: [{url: '/videos/showreel-poster.webp', width: 1600, height: 900}]},
};

export default function ShowreelPage() {
  return (
    <main id="main" className="reel-page">
      <div className="reel-masthead">
        <h1>Showreel<span aria-hidden="true">.</span></h1>
        <p>Film / Photography / Design</p>
      </div>
      <figure className="reel-figure">
        <ReelPlayer />
        <figcaption>
          <span>Aryan Kapil</span>
          <span>2026 <span aria-hidden="true">/</span> 22 sec</span>
        </figcaption>
      </figure>
    </main>
  );
}
