"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import * as THREE from "three";

const reels = [
  ["IDENTITY CRISIS", "/videos/showreel.mp4"],
  ["KALAKRITI / SHORT FILM", "/textures/videosTextures/tvScreen.mp4"],
  ["MUSIC VIDEO / EP", "/textures/videosTextures/tallScreen.mp4"],
  ["MOSAIC / THEATRE", "/textures/videosTextures/littleTVScreen.mp4"],
  ["CINEMATOGRAPHY & PHOTOGRAPHY", "/textures/videosTextures/smallScreen3.mp4"],
  ["VISUAL DESIGN", "/textures/videosTextures/smallScreen4.mp4"],
] as const;

const vertex = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fragment = `varying vec2 vUv;uniform sampler2D uTex;uniform float uTime;uniform float uWarp;void main(){vec2 uv=vUv;vec2 c=uv-.5;float r2=dot(c,c);uv=.5+c*(1.+.032*r2);uv.x+=uWarp*sin(uv.y*28.+uTime*30.)*.025;if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))){gl_FragColor=vec4(.005,.008,.013,1.);return;}vec2 q=(floor(uv*vec2(240.,136.))+.5)/vec2(240.,136.);float ab=.0015+.0025*r2;vec3 col=vec3(texture2D(uTex,q+vec2(ab,0)).r,texture2D(uTex,q).g,texture2D(uTex,q-vec2(ab,0)).b);col*=.93+.07*cos(uv.y*136.*6.28318);col+=.025*pow(1.-uv.y,3.);col*=1.-.30*pow(r2*1.55,1.6);gl_FragColor=vec4(col,1.);}`;

function faceViewer(model: THREE.Object3D, screen: THREE.Mesh) {
  const geometry = screen.geometry, position = geometry.getAttribute("position");
  if (!position || position.count < 3) return;
  const a = new THREE.Vector3().fromBufferAttribute(position, 0), b = new THREE.Vector3().fromBufferAttribute(position, 1), c = new THREE.Vector3().fromBufferAttribute(position, 2);
  const normal = new THREE.Vector3().crossVectors(c.sub(b), a.sub(b)).normalize();
  screen.updateMatrixWorld(true); normal.applyMatrix3(new THREE.Matrix3().getNormalMatrix(screen.matrixWorld)).normalize();
  if (normal.z < 0) normal.negate();
  model.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(normal, new THREE.Vector3(0, 0, 1)));
}

function PSPStage({ reel, onNext, onPrevious }: { reel: number; onNext: () => void; onPrevious: () => void }) {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = mount.current!; let raf = 0, dragging = false, last = { x: 0, y: 0 }, vx = 0, vy = 0, warp = 0;
    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true, powerPreference:"high-performance" }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(host.clientWidth,host.clientHeight); renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05; host.appendChild(renderer.domElement);
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(innerWidth>=720?32:42,host.clientWidth/host.clientHeight,.1,400); camera.position.z=8.1;
    const composer=new EffectComposer(renderer); composer.addPass(new RenderPass(scene,camera)); composer.addPass(new UnrealBloomPass(new THREE.Vector2(host.clientWidth,host.clientHeight),.22,.25,.88)); composer.addPass(new OutputPass());
    scene.add(new THREE.HemisphereLight("#2a3a4d","#05070a",.55)); [["#bcd4e8",.85,-8,9,12],["#7fe3ff",1.15,11,4,-9],["#ff2e7e",.75,-12,-5,-7]].forEach(([color,intensity,x,y,z])=>{const light=new THREE.DirectionalLight(color as string,intensity as number);light.position.set(x as number,y as number,z as number);scene.add(light)});
    const video=document.createElement("video"); video.src=reels[reel][1]; video.muted=true; video.defaultMuted=true; video.loop=true; video.playsInline=true; video.preload="auto"; const startVideo=()=>video.play().catch(()=>{}); video.addEventListener("loadeddata",startVideo,{once:true}); video.addEventListener("canplay",startVideo,{once:true}); video.addEventListener("error",()=>{if(reel===0&&video.src!==location.origin+"/textures/videosTextures/tvScreen.mp4"){video.src="/textures/videosTextures/tvScreen.mp4";video.load();}}); video.load(); startVideo(); const texture=new THREE.VideoTexture(video); texture.colorSpace=THREE.SRGBColorSpace;
    const screenMaterial=new THREE.ShaderMaterial({uniforms:{uTex:{value:texture},uTime:{value:0},uWarp:{value:0}},vertexShader:vertex,fragmentShader:fragment});
    const pressLight=new THREE.PointLight("#c8ff3c",0,8);scene.add(pressLight);const loader=new GLTFLoader(); let consoleRoot:THREE.Group|undefined, pressed:{mesh:THREE.Object3D;home:THREE.Vector3;t:number}|undefined; const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
    loader.load("/models/psp.glb",gltf=>{consoleRoot=new THREE.Group();const bounds=new THREE.Box3().setFromObject(gltf.scene),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());gltf.scene.position.sub(center);gltf.scene.scale.setScalar(12.8/Math.max(size.x,size.y,size.z));let primaryScreen:THREE.Mesh|undefined;gltf.scene.traverse(object=>{if(!(object instanceof THREE.Mesh))return;const name=object.name.toLowerCase();if(name.includes("ground"))object.visible=false;if(name.includes("screen")){object.material=screenMaterial;if(!primaryScreen||name.includes("screen_low"))primaryScreen=object;}});if(primaryScreen)faceViewer(gltf.scene,primaryScreen);consoleRoot.position.set(0,2.65,0);consoleRoot.rotation.z=.10;consoleRoot.add(gltf.scene);scene.add(consoleRoot)});
    const selectButton=(event:PointerEvent)=>{if(!consoleRoot)return;const rect=renderer.domElement.getBoundingClientRect();pointer.set(((event.clientX-rect.left)/rect.width)*2-1,-((event.clientY-rect.top)/rect.height)*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(consoleRoot.children,true)[0]?.object;const name=hit?.name.toLowerCase() ?? "";const press=()=>{if(!hit)return;pressed={mesh:hit,home:hit.position.clone(),t:1};const point=new THREE.Vector3();hit.getWorldPosition(point);pressLight.position.copy(point).add(new THREE.Vector3(0,0,1.2));pressLight.intensity=8};if(name.includes("button2")||name.includes("button5")||name.includes("right")||name.includes("triangle")){press();onNext();warp=1;return true}if(name.includes("button4")||name.includes("button6")||name.includes("left")||name.includes("circle")){press();onPrevious();warp=1;return true}return false};
    const down=(event:PointerEvent)=>{if(selectButton(event))return;dragging=true;last={x:event.clientX,y:event.clientY};host.setPointerCapture(event.pointerId)};const move=(event:PointerEvent)=>{if(!dragging)return;vx+=(event.clientX-last.x)*.00042;vy+=(event.clientY-last.y)*.00030;last={x:event.clientX,y:event.clientY}};const up=()=>dragging=false;host.addEventListener("pointerdown",down);host.addEventListener("pointermove",move);host.addEventListener("pointerup",up);
    const clock=new THREE.Clock();const render=()=>{raf=requestAnimationFrame(render);if(consoleRoot){consoleRoot.rotation.y+=vx;consoleRoot.rotation.x=THREE.MathUtils.clamp(consoleRoot.rotation.x+vy,-.55,.55);vx*=.90;vy*=.90;if(!dragging){consoleRoot.rotation.x+=(0-consoleRoot.rotation.x)*.045;consoleRoot.rotation.y+=(0-consoleRoot.rotation.y)*.045;}}if(pressed){pressed.t*=.80;pressed.mesh.position.copy(pressed.home).add(new THREE.Vector3(0,0,-.12*pressed.t));if(pressed.t<.01){pressed.mesh.position.copy(pressed.home);pressed=undefined}}pressLight.intensity*=.84;screenMaterial.uniforms.uTime.value=clock.getElapsedTime();warp*=.88;screenMaterial.uniforms.uWarp.value=warp;composer.render()};render();
    const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight);composer.setSize(host.clientWidth,host.clientHeight)};const observer=new ResizeObserver(resize);observer.observe(host);return()=>{cancelAnimationFrame(raf);observer.disconnect();video.pause();texture.dispose();screenMaterial.dispose();composer.dispose();renderer.dispose();host.replaceChildren()};
  },[reel,onNext,onPrevious]);
  return <div ref={mount} className="psp-canvas" aria-label="Interactive 3D PSP. Click its left and right controls to change reels, or drag to rotate."/>;
}

export default function Showreel(){
  const [reel,setReel]=useState(0);
  const page=useRef<HTMLElement>(null);
  const next=useCallback(()=>setReel(value=>(value+1)%reels.length),[]);
  const previous=useCallback(()=>setReel(value=>(value+reels.length-1)%reels.length),[]);
  useEffect(()=>{const key=(event:KeyboardEvent)=>{if(event.key==="ArrowRight")next();if(event.key==="ArrowLeft")previous()};addEventListener("keydown",key);return()=>removeEventListener("keydown",key)},[next,previous]);
  const move=(event:ReactPointerEvent<HTMLElement>)=>{const r=event.currentTarget.getBoundingClientRect();page.current?.style.setProperty("--show-x",`${((event.clientX-r.left)/r.width)*100}%`);page.current?.style.setProperty("--show-y",`${((event.clientY-r.top)/r.height)*100}%`)};
  return <main ref={page} className="showreel-page" onPointerMove={move}>
    <header><Link href="/">← BACK TO SHOP</Link><span>ARYAN KAPIL / SHOWREEL</span></header>
    <div className="flower-halftone" aria-hidden="true">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
    <div className="psp-ephemera" aria-hidden="true"><img className="dice-asset" src="/sounds/dice-transparent.png" alt=""/><img className="cards-asset" src="/sounds/cards-transparent.png" alt=""/></div>
    <PSPStage reel={reel} onNext={next} onPrevious={previous}/>
    <div className="showreel-copy" style={{maxWidth:"min(34vw, 500px)",bottom:"clamp(42px, 7vh, 70px)",left:"clamp(22px, 5vw, 76px)"}}><p>{String(reel+1).padStart(2,"0")} / {String(reels.length).padStart(2,"0")}</p><h1 style={{fontSize:"clamp(32px, 4vw, 64px)",lineHeight:.84,overflowWrap:"anywhere"}}>{reels[reel][0]}</h1><span>USE THE PSP BUTTONS OR ← →</span></div>
    <nav className="work-nav">{reels.map(([title],index)=><button key={title} onClick={()=>setReel(index)} className={index===reel?"active":""} aria-label={`Show ${title}`}/>)}</nav>
  </main>
}
