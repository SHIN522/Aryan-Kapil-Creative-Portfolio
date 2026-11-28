import ProjectNavigation from '../../../components/ProjectNavigation';
import MediaGrid from '../../../components/MediaGrid';
import designs from '../../../content/designs.json';
import notes from '../../../content/design-notes.json';
import transparent from '../../../content/design-transparency.json';
export const metadata={title:'Design'};
export default function Designs(){const assets=designs.map((design,i)=>({src:design.src,width:design.width,height:design.height,title:notes[i].title,notes:notes[i].notes,black:(transparent as Record<string,boolean>)[design.src]}));return <main id="main" className="creative-section"><a className="back" href="/creatives">Back to Creatives</a><section className="intro listing-intro"><h1>Design</h1></section><MediaGrid assets={assets} label="Design" art/><ProjectNavigation group="creatives" current="/creatives/designs"/></main>}
