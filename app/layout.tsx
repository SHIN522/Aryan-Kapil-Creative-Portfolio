import MobileMenu from '../components/MobileMenu';
import SocialLinks from '../components/SocialLinks';

import type {Metadata} from 'next';

import './globals.css';

// Per-request rendering lets Next.js apply the CSP nonce to its scripts.
export const dynamic='force-dynamic';

export const metadata:Metadata={metadataBase:new URL('https://aryankapil.netlify.app'),title:{default:'Aryan Kapil Portfolio',template:'%s | Aryan Kapil'},description:'Films, design, photography and robotics by Aryan Kapil.',openGraph:{title:'Aryan Kapil Portfolio',description:'Films, design, photography and robotics by Aryan Kapil.',url:'https://aryankapil.netlify.app',siteName:'Aryan Kapil Portfolio',type:'website'},twitter:{card:'summary_large_image',title:'Aryan Kapil Portfolio',description:'Films, design, photography and robotics by Aryan Kapil.'}};

export default function Layout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><svg aria-hidden="true" width="0" height="0" style={{position:'absolute',pointerEvents:'none'}}><defs><filter id="paisley-cream-relief" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .94902 0 0 0 0 .90980 0 0 0 0 .81176 0 1.6 .4 0 -.25"/><feDropShadow dx="1" dy="1" stdDeviation=".45" floodColor="#280000" floodOpacity=".85"/></filter><filter id="home-floral-relief" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .94902 0 0 0 0 .90980 0 0 0 0 .81176 -.5 -1 -.3 0 1.35"/><feDropShadow dx="1.2" dy="1.2" stdDeviation=".55" floodColor="#780000" floodOpacity=".45"/></filter></defs></svg><a className="skip" href="#main">Skip to content</a><aside className="site-sidebar"><a className="sidebar-brand" href="/" aria-label="Aryan Kapil home"><span className="brand-full">ARYAN<br/>KAPIL.</span><span className="brand-short">AK.</span></a><nav aria-label="Main navigation"><a href="/about">About Me</a><a href="/creatives">Creatives</a><a href="/showreel">Showreel</a><a href="/client-work">Client Work</a><a href="/work">Robotics</a></nav><SocialLinks/><small className="sidebar-copyright">All rights reserved 2026 ©</small></aside><MobileMenu/>{children}</body></html>}
