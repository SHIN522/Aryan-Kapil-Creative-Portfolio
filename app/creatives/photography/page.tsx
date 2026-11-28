import ProjectNavigation from '../../../components/ProjectNavigation';
import MediaGrid from '../../../components/MediaGrid';
import media from '../../../content/media.json';
export const metadata={title:'Photography'};
export default function Photography(){return <main id="main" className="photography-section"><a className="back" href="/creatives">Back to Creatives</a><section className="intro"><p className="eyebrow">Creatives / Photography</p><h1>Look.<br/><em>Then look again.</em></h1></section><MediaGrid assets={media.photography} label="Photography"/><ProjectNavigation group="creatives" current="/creatives/photography"/></main>}
