import type { NextRequest } from 'next/server';
import { ImageResponse } from 'next/server';

export const config = { runtime: 'edge' };
export default function handler(_request: NextRequest) {
  return new ImageResponse(
    <div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',background:'#0a1728',color:'#ffffff',padding:70,fontFamily:'sans-serif'}}>
      <div style={{display:'flex',fontSize:28,color:'#a7c9ff',letterSpacing:5}}>PVN TECHNOLOGY</div>
      <div style={{display:'flex',flexDirection:'column',fontSize:64,fontWeight:700,lineHeight:1.1}}><div>The Infrastructure Behind</div><div style={{color:'#a7c9ff'}}>Intelligent Business.</div></div>
      <div style={{display:'flex',fontSize:23,color:'#c3cfdf'}}>Communications / Intelligence / Execution</div>
    </div>,
    {width:1200,height:630}
  );
}
