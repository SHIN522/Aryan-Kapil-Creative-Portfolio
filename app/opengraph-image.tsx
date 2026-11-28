import {ImageResponse} from 'next/og';
export const alt='Aryan Kapil Portfolio';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{display:'flex',position:'relative',width:'100%',height:'100%',background:'#780000',color:'#f2e8cf',padding:56,fontFamily:'sans-serif'}}><div style={{display:'flex',flexDirection:'column',justifyContent:'center',width:'100%',height:'100%',border:'2px solid #f2e8cf',padding:54}}><div style={{display:'flex',fontSize:30,fontWeight:700,letterSpacing:3,marginBottom:34}}>ARYAN KAPIL</div><div style={{display:'flex',flexDirection:'column',fontSize:100,fontWeight:800,lineHeight:1.02,letterSpacing:-4}}><span>Aryan Kapil</span><span>Portfolio</span></div><div style={{display:'flex',fontSize:26,marginTop:34}}>Robotics · Films · Design · Photography</div></div></div>,size)}
