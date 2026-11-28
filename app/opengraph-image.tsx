import {ImageResponse} from "next/og";
export const alt="Aryan Kapil — Work & Creative";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"center",width:"100%",height:"100%",background:"#111613",color:"#d8f36a",padding:80,fontSize:90}}>Aryan Kapil<div style={{fontSize:36,color:"white",marginTop:30}}>Robotics & creative practice</div></div>,size)}
