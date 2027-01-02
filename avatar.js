/* Cartoon lifter avatar. p = 0 (beginner) .. 1 (about two years of steady training).
   Flat cartoon style with simple cel shading; motion is driven by GSAP when available. */
(function(){
let uid=0;
const lerp=(a,b,t)=>a+(b-a)*t, F=n=>(+n).toFixed(2);
function cr(pts,move){let d=move?`M${F(pts[0][0])},${F(pts[0][1])}`:"";
  for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    d+=`C${F(p1[0]+(p2[0]-p0[0])/6)},${F(p1[1]+(p2[1]-p0[1])/6)} ${F(p2[0]-(p3[0]-p1[0])/6)},${F(p2[1]-(p3[1]-p1[1])/6)} ${F(p2[0])},${F(p2[1])}`}
  return d}
function tube(pts){const L=[],R=[];
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
    let dx=b[0]-a[0],dy=b[1]-a[1];const n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;const r=pts[i][2];
    L.push([pts[i][0]-dy*r,pts[i][1]+dx*r]);R.push([pts[i][0]+dy*r,pts[i][1]-dx*r])}
  const e=pts[pts.length-1],s=pts[0],RR=R.slice().reverse();
  return cr(L,true)+`A${F(e[2])},${F(e[2])} 0 0 0 ${F(RR[0][0])},${F(RR[0][1])}`+cr(RR,false)+`A${F(s[2])},${F(s[2])} 0 0 0 ${F(L[0][0])},${F(L[0][1])}Z`}

function dims(p,f){const q=Math.max(0,Math.min(1,p));return {q,
  sw:f?lerp(13,16.5,q):lerp(14,22,q), delt:f?lerp(4.2,6.2,q):lerp(4.4,8.4,q),
  chest:f?lerp(12,14,q):lerp(12.5,20,q), rib:f?lerp(10.8,12,q):lerp(11.8,16.5,q),
  waist:f?10.2:lerp(10.4,12.4,q), hips:f?lerp(14,15.4,q):lerp(11.2,12.8,q),
  arm:f?lerp(3.3,4.2,q):lerp(3.4,5.4,q), bi:f?lerp(3.6,4.8,q):lerp(3.7,6.8,q), fore:f?lerp(3,3.5,q):lerp(3.1,4.6,q),
  thigh:f?lerp(7,8.6,q):lerp(6.6,8.8,q), calf:f?lerp(4.5,5.3,q):lerp(4.4,5.8,q), neck:f?3.6:lerp(3.8,5.4,q),
  base:f?7:lerp(7,13,q), hx:f?6.6:5.6}}
const upperPath=(d,s,flex)=>tube([[0,0,d.arm],[s*0.3,7,d.bi*(1+flex*0.16)],[0,16.5,d.arm*0.8]]);

function build(o){
  const {p,sex,id}=o; const f=sex==="f"; const d=dims(p,f); const {q,sw,delt,chest,rib,waist,hips,arm,fore,thigh,calf,neck,hx}=d;
  const cx=55, G="c"+id;
  const skin=f?"#bd8461":"#c48d69", skinS=f?"#a26c4d":"#a97552";
  const top=f?"#2a2a30":"#3a3e45", topS=f?"#18181c":"#2b2e34";
  const bot=f?"#e7a0b6":"#1f2125", botS=f?"#c97f98":"#151618", hair="#1d1816", ink="#241d1a";
  // cel shading: flat base with a soft-edged shade on the right
  const cel=(id2,a,b)=>`<linearGradient id="${G}${id2}" x1="0" x2="1"><stop offset=".5" stop-color="${a}"/><stop offset=".78" stop-color="${b}"/></linearGradient>`;
  const defs=`<defs>${cel("s",skin,skinS)}${cel("t",top,topS)}${cel("b",bot,botS)}
   <clipPath id="${G}c1"><rect x="0" y="${f?34:36}" width="110" height="${f?24:44}"/></clipPath>
   <clipPath id="${G}c2"><rect x="0" y="${f?72.5:77.5}" width="110" height="${f?60:23}"/></clipPath></defs>`;
  const S=`url(#${G}s)`;
  const torso=tube([[cx,33,neck],[cx,38.5,sw*0.92],[cx,47,chest],[cx,60,rib],[cx,72,waist],[cx,82,hips]]);
  const legPts=s=>[[cx+s*hx,80,thigh],[cx+s*(hx+0.6),95,thigh*0.86],[cx+s*(hx+0.4),106,4.4],[cx+s*(hx+0.4),113,calf],[cx+s*(hx+0.2),124,3],[cx+s*(hx+0.2),127.5,2.8]];
  const legs=tube(legPts(-1))+tube(legPts(1));
  const shoe=s=>{const x=cx+s*(hx+0.2);return `<g transform="translate(${F(x)} 0) scale(${s} 1)"><path d="M-3.8,130.8 C-4,128 -2.6,126.4 -0.5,126.3 C2,126.2 4,127.6 5.8,129.4 C6.6,130.2 6.2,131 5.4,131 Z" fill="#f4f3f0" stroke="#c9c6c0" stroke-width=".35"/><path d="M-3.9,130.2 L6.1,130.2 C6.2,130.7 5.9,131.1 5.3,131.1 L-3.7,131.1Z" fill="#d9d6d0"/><path d="M-3.7,129.9 C-3.9,128.6 -3.4,127.6 -2.4,127.2 L-2,129.9Z" fill="${f?"#f0a6b4":"#d9d6d0"}"/></g>`};
  const tee=f?`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g>
      <path d="M${cx-4.6},34.6 Q${cx},40.4 ${cx+4.6},34.6" fill="${skin}"/>
      <path d="M${F(cx-rib*0.98)},57.6 Q${cx},58.8 ${F(cx+rib*0.98)},57.6" stroke="#4a4a52" stroke-width=".55" fill="none"/>`
    :`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g>
      <path d="M${cx-5.4},36 Q${cx},43.2 ${cx+5.4},36" fill="${skin}"/>
      <path d="M${F(cx-sw*0.6)},37 Q${F(cx-sw*0.96)},46 ${F(cx-chest*0.84)},55 M${F(cx+sw*0.6)},37 Q${F(cx+sw*0.96)},46 ${F(cx+chest*0.84)},55" stroke="${skin}" stroke-width="${F(1.2+q*0.7)}" fill="none"/>
      ${q>0.3?`<path d="M${F(cx-chest*0.6)},${F(50+q*2)} Q${F(cx-chest*0.3)},${F(53+q*2.5)} ${cx},${F(51+q*1.2)} Q${F(cx+chest*0.3)},${F(53+q*2.5)} ${F(cx+chest*0.6)},${F(50+q*2)}" stroke="${topS}" stroke-opacity="${F((q-0.3)*1.1)}" stroke-width="1" fill="none" stroke-linecap="round"/>`:""}`;
  const shorts=`<g clip-path="url(#${G}c2)"><path d="${torso}" fill="url(#${G}b)"/><path d="${legs}" fill="url(#${G}b)"/></g>
    ${f?"":`<path d="M${F(cx-hx-thigh*0.86)},84 L${F(cx-hx-thigh*0.95)},99.4 M${F(cx+hx+thigh*0.86)},84 L${F(cx+hx+thigh*0.95)},99.4" stroke="#5a5e66" stroke-opacity=".9" stroke-width=".6"/>`}${f?`<path d="M${F(cx-hx-thigh*0.8)},86 Q${F(cx-hx-thigh*0.55)},100 ${F(cx-hx-3.2)},112 M${F(cx+hx+thigh*0.8)},86 Q${F(cx+hx+thigh*0.55)},100 ${F(cx+hx+3.2)},112 M${cx-9},76 Q${cx},79.5 ${cx+9},76" stroke="${botS}" stroke-opacity=".8" stroke-width=".6" fill="none"/>`:""}`;
  const head=`
    <path d="${tube([[cx,26,neck],[cx,35,neck]])}" fill="${skinS}"/>
    <circle cx="${cx-9.6}" cy="21" r="2.1" fill="${skin}"/><circle cx="${cx+9.6}" cy="21" r="2.1" fill="${skinS}"/>
    <ellipse cx="${cx}" cy="19.5" rx="10.2" ry="11" fill="url(#${G}s)"/>
    ${f?`<path d="M${cx-10.8},22 C${cx-12.2},9 ${cx-6},5.4 ${cx-1},5.6 C${cx+6},5.6 ${cx+11.8},9.4 ${cx+10.8},21 C${cx+9.4},15.6 ${cx+6.4},12.4 ${cx+1.4},11.4 C${cx-2.4},12 ${cx-5.4},12.4 ${cx-7.6},14.6 C${cx-9.2},16.4 ${cx-10.2},19 ${cx-10.8},22Z" fill="${hair}"/>
         <path d="M${cx+1.4},11.4 C${cx-1.6},8.8 ${cx-5.6},8.6 ${cx-8.6},10.6" stroke="#3a302b" stroke-width=".5" fill="none" opacity=".6"/>
         <circle cx="${cx-9.7}" cy="24.6" r="1.15" stroke="#d4a63a" stroke-width=".55" fill="none"/><circle cx="${cx+9.7}" cy="24.6" r="1.15" stroke="#c4962c" stroke-width=".55" fill="none"/>`
       :`<path d="M${cx-10.2},18.6 C${cx-10.8},9.4 ${cx-5},6.4 ${cx},6.6 C${cx+5.6},6.4 ${cx+11},9.4 ${cx+10.2},18 C${cx+8.6},13.2 ${cx+4},11.8 ${cx-1},12.2 C${cx-5.6},12.6 ${cx-8.8},14.8 ${cx-10.2},18.6Z" fill="${hair}"/><circle cx="${cx-9.6}" cy="14.2" r="2.9" fill="${hair}"/><circle cx="${cx-9.2}" cy="9.6" r="3.2" fill="${hair}"/><circle cx="${cx-6.4}" cy="6" r="3.4" fill="${hair}"/><circle cx="${cx-2.4}" cy="4.2" r="3.5" fill="${hair}"/><circle cx="${cx+1.8}" cy="4" r="3.5" fill="${hair}"/><circle cx="${cx+5.8}" cy="5.6" r="3.4" fill="${hair}"/><circle cx="${cx+8.9}" cy="9" r="3.2" fill="${hair}"/><circle cx="${cx+9.8}" cy="13.6" r="2.8" fill="${hair}"/><circle cx="${cx-4.6}" cy="9.2" r="3.2" fill="${hair}"/><circle cx="${cx+0}" cy="8.2" r="3.4" fill="${hair}"/><circle cx="${cx+4.6}" cy="8.8" r="3.2" fill="${hair}"/><circle cx="${cx-7.6}" cy="12.6" r="2.6" fill="${hair}"/><circle cx="${cx+7.6}" cy="12.2" r="2.6" fill="${hair}"/>
         <path d="M${cx-6.4},26.2 Q${cx},31.6 ${cx+6.4},26.2 Q${cx+7.8},23 ${cx+8.6},20.6 L${cx+9.4},22.6 Q${cx+7.6},30.4 ${cx},31.2 Q${cx-7.6},30.4 ${cx-9.4},22.6 L${cx-8.6},20.6 Q${cx-7.8},23 ${cx-6.4},26.2Z" fill="${ink}" opacity=".16"/>
         <path d="M${cx-3.2},24.4 Q${cx},23.4 ${cx+3.2},24.4" stroke="${ink}" stroke-width="1" opacity=".18" fill="none" stroke-linecap="round"/>`}
    <g data-part="eyes"><ellipse cx="${cx-3.7}" cy="20" rx="1.25" ry="1.5" fill="${ink}"/><ellipse cx="${cx+3.7}" cy="20" rx="1.25" ry="1.5" fill="${ink}"/>
      <circle cx="${cx-3.3}" cy="19.5" r=".4" fill="#fff"/><circle cx="${cx+4.1}" cy="19.5" r=".4" fill="#fff"/></g>
    ${f?`<path d="M${cx-5.3},18.2 l-.9,-.7 M${cx+5.3},18.2 l.9,-.7" stroke="${ink}" stroke-width=".7" stroke-linecap="round"/>`
       :`<g data-part="glasses" fill="#b8d3ee" fill-opacity=".2" stroke="#5e5a5c" stroke-opacity=".88" stroke-width=".95">
          <rect x="${cx-7.9}" y="16.4" width="7.3" height="6.4" rx="2.3"/><rect x="${cx+0.6}" y="16.4" width="7.3" height="6.4" rx="2.3"/>
          <path d="M${cx-0.6},18.4 Q${cx},17.8 ${cx+0.6},18.4 M${cx-7.9},17.6 L${cx-9.9},18.4 M${cx+7.9},17.6 L${cx+9.9},18.4" fill="none"/></g>`}
    <path d="M${cx-5.6},16.6 Q${cx-3.7},15.6 ${cx-1.9},16.4 M${cx+1.9},16.4 Q${cx+3.7},15.6 ${cx+5.6},16.6" stroke="${ink}" stroke-width="${f?0.95:1.1}" fill="none" stroke-linecap="round"/>
    <circle cx="${cx-6}" cy="23.4" r="1.6" fill="#e86a5a" opacity=".22"/><circle cx="${cx+6}" cy="23.4" r="1.6" fill="#e86a5a" opacity=".22"/>
    <path data-part="mouth" d="${mouth(0)}" fill="#7a2f2a"/>`;
  const ponytail=f?`<g data-part="pony"><path d="M${cx-10.4},12 C${cx-14.6},20 ${cx-13},28 ${cx-15.6},36 C${cx-17.8},43 ${cx-14},48 ${cx-16.4},55 C${cx-13},57.4 ${cx-9},55.6 ${cx-7.6},52 L${cx+7.6},52 C${cx+9},55.6 ${cx+13},57.4 ${cx+16.4},55 C${cx+14},48 ${cx+17.8},43 ${cx+15.6},36 C${cx+13},28 ${cx+14.6},20 ${cx+10.4},12 C${cx+6},6 ${cx-6},6 ${cx-10.4},12Z" fill="${hair}"/></g>`:"";
  // a lock of her hair falls in front of one shoulder
  const lock=f?`<path d="M${cx+10.4},23 C${cx+13.4},28 ${cx+11.6},33 ${cx+13.6},38 C${cx+15},42 ${cx+13},47 ${cx+14},51 C${cx+11.6},49 ${cx+10.6},45 ${cx+11.2},41 C${cx+9.8},36 ${cx+10.6},31 ${cx+9.4},27Z" fill="${hair}"/>`:"";
  const SL=f?`url(#${G}t)`:S, cuff=f?`<path d="M-2.6,14.2 L2.6,14.2" stroke="#4a4a52" stroke-width=".6"/>`:"";
  const armG=s=>{const K=s<0?"L":"R"; const lower=tube([[0,0,arm*0.8],[0,6,fore],[0,15,2.4]]);
    return `<g data-part="sh${K}" transform="translate(${F(cx+s*sw)} 39.5)"><g data-part="arm${K}" transform="rotate(${F(-s*d.base)})">
      <path data-part="up${K}" d="${upperPath(d,s,0)}" fill="${SL}"/>
      <g transform="translate(0 16.5)"><g data-part="fo${K}" transform="rotate(${F(-s*4)})"><path d="${lower}" fill="${SL}"/>${cuff}<ellipse cx="0" cy="17.8" rx="2.7" ry="3.2" fill="${s<0?skin:skinS}"/></g></g>
      <ellipse cx="0" cy="1" rx="${F(delt)}" ry="${F(delt*1.06)}" fill="${SL}"/>
    </g></g>`};
  return `${defs}<ellipse cx="${cx}" cy="131.2" rx="${F(18+q*6)}" ry="2.8" fill="#000" opacity=".1"/>
   <g transform="${f?`translate(${cx} 131) scale(.92) translate(${-cx} -131)`:""}"><g data-part="root">${ponytail}
    <path d="${legs}" fill="${S}"/>
    <g data-part="torso"><path d="${torso}" fill="${S}"/>${shorts}${tee}</g>${shoe(-1)}${shoe(1)}
    ${armG(-1)}${armG(1)}
    <g data-part="head">${head}</g>${lock}
   </g></g>`;
}
function mouth(flex,cx=55){const w=2.8+flex*0.8,dp=1.2+flex*2.2; return `M${F(cx-w)},25.2 Q${cx},${F(25.2+dp*1.9)} ${F(cx+w)},25.2 Q${cx},${F(25.2+dp*0.55)} ${F(cx-w)},25.2Z`}

window.Avatar={
  svg(p,sex){return build({p,sex,id:"s"+(uid++)})},
  mount(svgEl,sex,p){
    const st={p,sex,id:"m"+(uid++)}; const m={breath:0,sway:0,head:0,arms:0,flex:0,blink:0,pony:0};
    let parts={}, dd=null; const tl=[];
    const draw=()=>{svgEl.innerHTML=build(st); parts={}; svgEl.querySelectorAll("[data-part]").forEach(n=>parts[n.dataset.part]=n); dd=dims(st.p,st.sex==="f"); apply()};
    const apply=()=>{if(!parts.root||!svgEl.isConnected) return; const cx=55;
      parts.root.setAttribute("transform",`rotate(${F(m.sway*0.6)} ${cx} 131)`);
      parts.torso.setAttribute("transform",`translate(${cx} 74) scale(${F(1+m.breath*0.006+m.flex*0.02)} ${F(1+m.breath*0.012)}) translate(${-cx} -74)`);
      for(const [k,s] of [["L",-1],["R",1]]){
        parts["sh"+k].setAttribute("transform",`translate(${F(cx+s*dd.sw*(1+m.flex*0.02))} ${F(39.5-m.breath*0.4-m.flex*0.6)})`);
        const sh=dd.base+m.arms*1.2*s+(98-dd.base)*m.flex, el=4+78*m.flex;
        parts["arm"+k].setAttribute("transform",`rotate(${F(-s*sh)})`); parts["fo"+k].setAttribute("transform",`rotate(${F(-s*el)})`);
        if(m.flex>0.001||parts["up"+k]._f){parts["up"+k].setAttribute("d",upperPath(dd,s,m.flex)); parts["up"+k]._f=m.flex>0.001}
      }
      parts.head.setAttribute("transform",`translate(0 ${F(-m.breath*0.3-m.flex*0.5)}) rotate(${F(m.head*1.5-m.flex*2)} ${cx} 30)`);
      parts.eyes.setAttribute("transform",`translate(0 20) scale(1 ${F(1-m.blink*0.9)}) translate(0 -20)`);
      parts.mouth.setAttribute("d",mouth(m.flex));
      if(parts.pony) parts.pony.setAttribute("transform",`rotate(${F((m.pony*6+m.sway*3-m.flex*4)*0.25)} ${cx} 10)`);
    };
    draw();
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches, g=window.gsap;
    if(g&&!reduce){
      g.ticker.add(apply); g.set(m,{sway:-1,head:-1,arms:-1,pony:-1});
      tl.push(g.to(m,{breath:1,duration:1.9,ease:"sine.inOut",yoyo:true,repeat:-1}));
      tl.push(g.to(m,{sway:1,duration:3.4,ease:"sine.inOut",yoyo:true,repeat:-1}));
      tl.push(g.to(m,{head:1,duration:4.6,ease:"sine.inOut",yoyo:true,repeat:-1,delay:.8}));
      tl.push(g.to(m,{arms:1,duration:2.8,ease:"sine.inOut",yoyo:true,repeat:-1,delay:.4}));
      tl.push(g.to(m,{pony:1,duration:1.7,ease:"sine.inOut",yoyo:true,repeat:-1,delay:.25}));
      const blink=()=>{if(!svgEl.isConnected) return; const t=g.timeline({onComplete:()=>tl.push(g.delayedCall(2.4+Math.random()*3.6,blink))});
        t.to(m,{blink:1,duration:.07,ease:"power1.in"}).to(m,{blink:0,duration:.13,ease:"power1.out"});
        if(Math.random()<0.2) t.to(m,{blink:1,duration:.06}).to(m,{blink:0,duration:.11}); tl.push(t)};
      tl.push(g.delayedCall(1.4,blink));
    }
    return {
      set(np,animate){ if(!animate||!g||reduce||Math.abs(np-st.p)<0.001){st.p=np;draw();return}
        const o={v:st.p}; g.to(o,{v:np,duration:1.6,ease:"power2.inOut",onUpdate:()=>{st.p=o.v;draw()}})},
      flex(){ if(!g||reduce) return;
        g.timeline().to(m,{flex:1,duration:.55,ease:"back.out(1.7)"}).to(m,{flex:.93,duration:.16,ease:"sine.inOut",yoyo:true,repeat:3}).to(m,{flex:0,duration:.7,ease:"power2.inOut"},"+=.25")},
      destroy(){ if(g){g.ticker.remove(apply); tl.forEach(t=>t&&t.kill&&t.kill())} }
    }}
};
})();
