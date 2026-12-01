'use client';
import MorphingPhoto from './MorphingPhoto';
import {useRef,useState} from 'react';
type Slide={src:string;width:number;height:number;filename?:string;alt?:string};
export default function PanningGallery({slides,label,fitToImage=false}:{slides:Slide[];label:string;fitToImage?:boolean}){
 const [active,setActive]=useState(0);const touch=useRef<number|null>(null);const go=(next:number)=>setActive((next+slides.length)%slides.length);const slide=slides[active];
 return <section className="panning-gallery morphing-gallery" aria-label={`${label} image gallery`} aria-roledescription="carousel" onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();go(active+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(active-1)}}} tabIndex={0} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{if(touch.current!==null){const distance=e.changedTouches[0].clientX-touch.current;if(Math.abs(distance)>45)go(active+(distance<0?1:-1));touch.current=null}}}>
 <MorphingPhoto backdrop={!fitToImage} photo={{...slide,alt:slide.alt||`${label} photograph ${active+1}`}}>
 <button className="gallery-toggle previous" type="button" aria-label={`Previous ${label} image`} onClick={()=>go(active-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7"/></svg></button><button className="gallery-toggle next" type="button" aria-label={`Next ${label} image`} onClick={()=>go(active+1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7"/></svg></button>
 <div className="gallery-dots" aria-label={`${label} image selection`}>{slides.map((s,i)=><button key={s.src} type="button" aria-label={`Show ${label} image ${i+1}`} aria-current={active===i?'true':undefined} onClick={()=>go(i)}/>)}</div><span className="gallery-plate-count" aria-hidden="true">{String(active+1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span></MorphingPhoto><span className="sr-only" aria-live="polite">{label}: image {active+1} of {slides.length}</span></section>
}
