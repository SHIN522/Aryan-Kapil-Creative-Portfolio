import Image from 'next/image';
import dimensions from '../content/image-dimensions.json';
type Props={src:string;alt:string;sizes:string;priority?:boolean;backdrop?:boolean;loading?:'eager'|'lazy'};
export default function FittedImage({src,alt,sizes,priority=false,backdrop=true,loading='lazy'}:Props){const size=(dimensions as Record<string,{width:number;height:number}>)[src]||{width:1600,height:900};return <div className={`fitted-image${backdrop?'':' on-black'}`}>{backdrop&&<Image className="image-backdrop" src={src} alt="" aria-hidden="true" fill sizes={sizes} quality={60} loading={loading}/>}<Image className="image-foreground" src={src} alt={alt} width={size.width} height={size.height} sizes={sizes} priority={priority} loading={priority?undefined:loading}/></div>}
