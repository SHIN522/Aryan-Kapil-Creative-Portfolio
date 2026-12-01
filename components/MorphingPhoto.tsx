'use client';
import Image from 'next/image';
import {useEffect,useRef,useState,type ReactNode} from 'react';
export type MorphPhoto={src:string;width:number;height:number;alt:string;black?:boolean};
export default function MorphingPhoto({photo,fullscreen=false,backdrop=false,children}:{photo:MorphPhoto;fullscreen?:boolean;backdrop?:boolean;children?:ReactNode}){
 const viewport=useRef<HTMLDivElement>(null),shown=useRef(photo);
 const [current,setCurrent]=useState(photo),[previous,setPrevious]=useState<MorphPhoto|null>(null);
 const [size,setSize]=useState<{width:number;height:number}|null>(null);
 useEffect(()=>{if(photo.src===shown.current.src)return;let cancelled=false;let cleanup:ReturnType<typeof setTimeout>|undefined;
  const preload=new window.Image();preload.src=photo.src;
  const arrive=()=>{if(cancelled)return;setPrevious(shown.current);shown.current=photo;setCurrent(photo);cleanup=setTimeout(()=>{if(!cancelled)setPrevious(null)},980);};
  preload.decode().then(arrive).catch(()=>{if(preload.complete&&preload.naturalWidth)arrive()});
  return()=>{cancelled=true;if(cleanup)clearTimeout(cleanup)};
 },[photo]);
 useEffect(()=>{const node=viewport.current;if(!node)return;const measure=()=>{const availableWidth=node.clientWidth;if(!availableWidth)return;const availableHeight=fullscreen?node.clientHeight:window.innerHeight*.78;if(!availableHeight)return;const ratio=current.width/current.height;const width=Math.min(availableWidth,availableHeight*ratio);setSize({width,height:width/ratio});};const observer=new ResizeObserver(measure);observer.observe(node);window.addEventListener('resize',measure);measure();return()=>{observer.disconnect();window.removeEventListener('resize',measure)};},[current.width,current.height,fullscreen]);
 return <div ref={viewport} className={`morph-photo-viewport${fullscreen?' fullscreen-morph':''}`} style={!fullscreen&&size?{height:size.height}:undefined}><div className={`morph-photo${current.black?' on-black':''}`} style={size?{width:size.width,height:size.height}:{width:'100%',aspectRatio:`${current.width}/${current.height}`}} data-image-src={current.src} data-image-ratio={current.width/current.height}>{backdrop&&<div className="morph-backdrop" aria-hidden="true">{previous&&<Image key={`backdrop-previous-${previous.src}`} className="morph-backdrop-image morph-image-out" src={previous.src} alt="" fill unoptimized sizes="100vw"/>}<Image key={`backdrop-${current.src}`} className={`morph-backdrop-image${previous?' morph-image-in':''}`} src={current.src} alt="" fill unoptimized sizes="100vw"/></div>}{previous&&<Image key={`previous-${previous.src}`} className="morph-image morph-image-out" src={previous.src} alt="" aria-hidden="true" fill unoptimized sizes="100vw"/>}<Image key={current.src} className={`morph-image${previous?' morph-image-in':''}`} src={current.src} alt={current.alt} fill unoptimized sizes="100vw" loading="eager"/>{children}</div></div>;
}
