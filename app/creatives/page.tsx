import FittedImage from '../../components/FittedImage';
import media from '../../content/media.json';
import designs from '../../content/designs.json';
export const metadata={title:'Creatives'};
export default function Creatives(){
 const film=media.film.find(p=>p.filename==='Lakeer.png')!;
 const categories=[
  {title:'Film',href:'/creatives/film',src:film.src},
  {title:'Design',href:'/creatives/designs',src:designs[1].src},
  {title:'Theatre',href:'/creatives/theatre',src:'/portfolio/theatre-attached.webp'},
  {title:'Photography',href:'/creatives/photography',src:media.photography[0].src}
 ];
 return <main id="main" className="creatives-entry-page"><section className="creative-entry-grid" aria-label="Creative categories">{categories.map((c,i)=><a className="creative-entry-tile" key={c.title} href={c.href} aria-label={`Explore ${c.title}`}><FittedImage src={c.src} alt={`${c.title} selection`} sizes="(max-width:650px) 75vw, 38vw" priority={i<2} backdrop={i!==1}/><span className="creative-entry-title">{c.title}.</span></a>)}</section></main>;
}
