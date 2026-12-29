const l={F:"4,0 0,0 0,6|0,3 3,3",L:"0,0 0,6 4,6",U:"0,0 0,5 1,6 3,6 4,5 4,0",V:"0,0 2,6 4,0",Z:"0,0 4,0 0,6 4,6",A:"0,6 0,2 2,0 4,2 4,6|0,4 4,4",B:"0,0 0,6 3,6 4,5 4,4 3,3 0,3|0,0 3,0 3.7,.8 3.7,2.2 3,3",C:"4,1 3,0 1,0 0,1 0,5 1,6 3,6 4,5",D:"0,0 0,6 2.5,6 4,4.5 4,1.5 2.5,0 0,0",E:"4,0 0,0 0,6 4,6|0,3 3,3",G:"4,1 3,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3.2 2.4,3.2",H:"0,0 0,6|4,0 4,6|0,3 4,3",I:"2,0 2,6",K:"0,0 0,6|4,0 0,3.6|1.4,2.5 4,6",M:"0,6 0,0 2,3 4,0 4,6",N:"0,6 0,0 4,6 4,0",O:"1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0",P:"0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4",R:"0,6 0,0 3,0 4,1 4,2.4 3,3.4 0,3.4|2,3.4 4,6",S:"4,1 3,0 1,0 0,1 0,2 1,3 3,3 4,4 4,5 3,6 1,6 0,5",T:"0,0 4,0|2,0 2,6",W:"0,0 1,6 2,2 3,6 4,0",X:"0,0 4,6|4,0 0,6",Y:"0,0 2,3 4,0|2,3 2,6",0:"1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0",2:"0,1 1,0 3,0 4,1 4,2.2 0,6 4,6",4:"3,6 3,0 0,4.2 4,4.2",7:"0,0 4,0 1.4,6",8:"1,0 3,0 4,1 4,2 3,3 1,3 0,2 0,1 1,0|1,3 0,4 0,5 1,6 3,6 4,5 4,4 3,3"},w={\u00D8:"1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0|3,1.7 1,4.3",J:"4,0 4,5 3,6 1,6 0,5",Q:"1,0 3,0 4,1 4,5 3,6 1,6 0,5 0,1 1,0|2.6,4.4 4.2,6.2",1:"0.8,1.2 2.2,0 2.2,6",3:"0,1 1,0 3,0 4,1 4,2 3,3 1.6,3|3,3 4,4 4,5 3,6 1,6 0,5",5:"4,0 0.4,0 0,2.8 1,2.3 3,2.3 4,3.3 4,5 3,6 1,6 0,5",6:"4,1 3,0 1,0 0,1 0,5 1,6 3,6 4,5 4,3.6 3,2.7 1,2.7 0,3.6",9:"0,5 1,6 3,6 4,5 4,1 3,0 1,0 0,1 0,2.4 1,3.3 3,3.3 4,2.4","+":"2,1.4 2,5|0.2,3.2 3.8,3.2","\xD7":"0.5,1.6 3.5,5|3.5,1.6 0.5,5",":":"2,1.8 2,1.81|2,4.8 2,4.81",".":"2,6 2,5.99","\xB7":"2,3.2 2,3.21","-":"1,3.2 3,3.2","#":"1.5,0.8 0.9,5.2|3.1,0.8 2.5,5.2|0.2,2.1 3.9,2.1|0.1,3.9 3.8,3.9","@":"2.9,4 2,4.3 1.2,3.6 1.2,2.5 2,1.8 2.9,2.1 2.9,4 3.5,4.3 4.1,3.6 4.1,1.2 3,0 1,0 0,1 0,5 1,6 3.4,6"};Object.assign(l,w);

const isCJK=t=>/[\u3400-\u9fff\uff00-\uffef\u3000-\u303f]/.test(t);
const d=o=>o===" "||o==="I"||o==="."||o==="\xB7"||o===":"?3:isCJK(o)?6.6:5.7;
const b=o=>d(o)===3&&o!==" "?-1.35:0;
const C=o=>[...o].reduce((s,n)=>s+d(n),0)-1.7;
function M(o,s,n,u,r,c,p=0){
  const e=r/6,a=t=>d(t)*e,h=[...s].reduce((t,i)=>t+a(i),0)-1.7*e;
  let f=n-h*p;o.lineWidth=c;o.lineCap=o.lineJoin="round";
  for(const t of s){
    if(t!==" "){
      if(isCJK(t)){
        o.save();o.font=`700 ${r*1.02}px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif`;
        o.fillStyle=o.strokeStyle;o.textBaseline="alphabetic";
        o.fillText(t,f,u+r*0.94);o.restore();
      }else if(!l[t.toUpperCase()]){console.error("no letter",t)}
      else{
        const i=b(t)*e;o.beginPath();
        for(const $ of l[t.toUpperCase()].split("|"))$.split(" ").forEach((F,v)=>{
          const[x,E]=F.split(",").map(Number);o[v?"lineTo":"moveTo"](f+i+x*e,u+E*e)});
        o.stroke();
      }
    }
    f+=a(t);
  }
}
function m(o,s,n,u){
  const r=u/6;let c=s,p="";
  for(const e of o.toUpperCase()){
    if(e!==" "&&l[e])for(const a of l[e].split("|"))a.split(" ").forEach((h,f)=>{
      const[t,i]=h.split(",").map(Number);
      p+=`${f?"L":"M"}${(c+(b(e)+t)*r).toFixed(2)} ${(n+i*r).toFixed(2)}`});
    c+=d(e)*r;
  }
  return p;
}
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const N=o=>{
  if(!o)return"";
  if(![...o].some(isCJK))return`<svg viewBox="-1 -1 ${(C(o)+2).toFixed(1)} 8" aria-hidden="true"><path class="edge" d="${m(o,0,0,6)}"/><path d="${m(o,0,0,6)}"/></svg>`;
  // Mixed / CJK: render as SVG text so Chinese glyphs show with system fonts.
  const w=C(o)+2;
  return`<svg viewBox="-1 -1 ${w.toFixed(1)} 8" aria-hidden="true"><text x="0" y="5.9" font-size="6.1" font-weight="700" font-family="'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif" fill="currentColor" stroke="none" letter-spacing="0.4">${esc(o)}</text></svg>`;
};
export{C as length,N as line,m as strokes,M as word};
