import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{return ["/work","/creatives","/about","/client-work","/creatives/designs","/creatives/film","/creatives/theatre","/creatives/photography","/work/chitti","/work/syringe-twin"].map(p=>({url:"https://aryankapil.netlify.app"+p}));}
