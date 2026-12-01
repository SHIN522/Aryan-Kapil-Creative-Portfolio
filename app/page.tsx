import LandingMotif from '../components/LandingMotif';
import SocialLinks from '../components/SocialLinks';
export const metadata={title:{absolute:'Aryan Kapil Portfolio'}};
export default function Home(){return <main id="main" className="name-landing"><LandingMotif/><h1 className="landing-signature"><span>Aryan</span><span>Kapil</span></h1><nav className="landing-side-links" aria-label="Explore portfolio"><a className="landing-about-link" href="/about">About Me</a><a className="landing-creatives" href="/creatives">Creatives</a><a className="landing-showreel" href="/showreel">Showreel</a><a className="landing-client" href="/client-work">Client Work</a><a className="landing-work" href="/work">Robotics</a></nav><div className="landing-social-links"><SocialLinks/></div></main>}
