/* Lifter avatar v2. p = 0 (beginner) .. 1 (about two years of steady training).
   Drawing is parametric SVG; motion is driven by GSAP timelines when available. */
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
  sw:f?lerp(13.5,17,q):lerp(14.5,22,q), delt:f?lerp(4,6.2,q):lerp(4.2,8.2,q),
  chest:f?lerp(12.5,14.5,q):lerp(13,20,q), rib:f?lerp(11,12.2,q):lerp(12,16.5,q),
  waist:f?10.2:lerp(11,13,q), hips:f?lerp(14,15.6,q):lerp(12,13.5,q),
  arm:f?lerp(3.2,4.2,q):lerp(3.3,5.4,q), bi:f?lerp(3.6,4.9,q):lerp(3.6,6.8,q), fore:f?lerp(2.9,3.5,q):lerp(3,4.6,q),
  thigh:f?lerp(7,8.7,q):lerp(6.4,8.6,q), calf:f?lerp(4.4,5.3,q):lerp(4.2,5.7,q), neck:f?lerp(3.6,4.1,q):lerp(3.8,5.6,q),
  trap:f?0:lerp(0,4.5,q), base:f?7:lerp(7,13,q), hx:f?6.6:5.6}}
const upperPath=(d,s,flex)=>tube([[0,0,d.arm],[s*0.3,7,d.bi*(1+flex*0.16)],[0,16.5,d.arm*0.8]]);

function build(o){
  const {p,sex,id}=o; const f=sex==="f"; const d=dims(p,f); const {q,sw,delt,chest,rib,waist,hips,arm,fore,thigh,calf,neck,trap,hx}=d;
  const cx=55, G="a"+id;
  const sk=f?["#dda585","#c4896b","#9d664f","#7c4d3b"]:["#e0a383","#c78868","#a16a50","#7f503c"];
  const top=f?["#8a6ad6","#6c4fbf","#4f3896"]:["#ec5638","#d8432a","#a8301c"];
  const bot=f?["#34363c","#23252a","#141518"]:["#3a6f90","#2d5d7b","#1f4359"];
  const hair=["#2d2623","#1a1514"];
  const defs=`<defs>
   <linearGradient id="${G}s" x1="0" x2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset=".5" stop-color="${sk[1]}"/><stop offset="1" stop-color="${sk[2]}"/></linearGradient>
   <radialGradient id="${G}hl" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <linearGradient id="${G}t" x1="0" x2="1"><stop offset="0" stop-color="${top[0]}"/><stop offset=".55" stop-color="${top[1]}"/><stop offset="1" stop-color="${top[2]}"/></linearGradient>
   <linearGradient id="${G}b" x1="0" x2="1"><stop offset="0" stop-color="${bot[0]}"/><stop offset=".55" stop-color="${bot[1]}"/><stop offset="1" stop-color="${bot[2]}"/></linearGradient>
   <linearGradient id="${G}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hair[0]}"/><stop offset="1" stop-color="${hair[1]}"/></linearGradient>
   <radialGradient id="${G}gs"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <filter id="${G}bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".7"/></filter>
   <clipPath id="${G}c1"><rect x="0" y="${f?39.5:36}" width="110" height="${f?16.5:44}"/></clipPath>
   <clipPath id="${G}c2"><rect x="0" y="${f?72.5:77.5}" width="110" height="${f?60:23}"/></clipPath>
  </defs>`;
  const S=`url(#${G}s)`, BL=`url(#${G}bl)`;
  const torso=tube([[cx,33,neck],[cx,38.5,sw*0.92],[cx,47,chest],[cx,60,rib],[cx,72,waist],[cx,82,hips]]);
  const traps=trap>0.3?`<path d="${tube([[cx-sw*0.55,37,trap*0.5],[cx,33.5,trap*0.55],[cx+sw*0.55,37,trap*0.5]])}" fill="${S}"/>`:"";
  const legPts=s=>[[cx+s*hx,80,thigh],[cx+s*(hx+0.6),95,thigh*0.86],[cx+s*(hx+0.4),106,4.3],[cx+s*(hx+0.4),113,calf],[cx+s*(hx+0.2),124,2.9],[cx+s*(hx+0.2),127.5,2.7]];
  const legs=tube(legPts(-1))+tube(legPts(1));
  const kneeX=s=>cx+s*(hx+0.4);
  const legDetail=f?``
    :`<g filter="${BL}" fill="${sk[3]}" opacity="${F(0.18+q*0.35)}"><path d="M${F(kneeX(-1)+1)},97 q2.5,4 0.5,8 q-1.2,-3 -0.5,-8z M${F(kneeX(1)-1)},97 q-2.5,4 -0.5,8 q1.2,-3 0.5,-8z"/></g>
      <g stroke="${sk[3]}" stroke-opacity=".35" stroke-width=".55" fill="none"><path d="M${F(kneeX(-1)-2)},105.5 q2,1.5 4,0 M${F(kneeX(1)-2)},105.5 q2,1.5 4,0"/></g>
      <ellipse cx="${F(kneeX(-1)-1.2)}" cy="114" rx="1.6" ry="4" fill="#fff" opacity="${F(0.1+q*0.12)}" filter="${BL}"/><ellipse cx="${F(kneeX(1)-1.2)}" cy="114" rx="1.6" ry="4" fill="#fff" opacity="${F(0.08+q*0.1)}" filter="${BL}"/>`;
  const shoe=s=>{const x=cx+s*(hx+0.2);return `<g transform="translate(${F(x)} 0) scale(${s} 1)">
    <path d="M-3.6,130.6 C-3.8,128.2 -2.6,126.6 -0.6,126.4 C1.8,126.2 3.6,127.4 5.6,129.2 C6.4,130 6.2,130.8 5.4,130.9 Z" fill="#f2f2f0"/>
    <path d="M-3.4,129.6 C-3.5,127.9 -2.5,126.7 -0.6,126.6 C1.6,126.4 3.3,127.5 5.1,129.1 Z" fill="#2a2c31"/>
    <path d="M-1.6,127.4 l2.4,.2 M-1,128.3 l2.4,.2" stroke="#f2f2f0" stroke-width=".45" stroke-linecap="round"/></g>`};
  const torsoShade=`<path d="${torso}" fill="url(#${G}hl)"/>
    <ellipse cx="${cx}" cy="36.5" rx="${F(neck*1.4)}" ry="2.2" fill="${sk[3]}" opacity=".35" filter="${BL}"/>
    ${f&&q>0.3?`<g stroke="${sk[3]}" stroke-opacity="${F((q-0.3)*0.75)}" stroke-width=".55" fill="none" filter="${BL}"><path d="M${cx},57 V71"/><path d="M${cx-3.6},62 q3.6,1 7.2,0"/><path d="M${cx-3.3},66.5 q3.3,.9 6.6,0"/></g>`:""}
    ${f?`<path d="M${F(cx-waist+0.4)},62 q-1,5 0.2,10 M${F(cx+waist-0.4)},62 q1,5 -0.2,10" stroke="${sk[3]}" stroke-opacity=".25" stroke-width=".9" fill="none" filter="${BL}"/>`:""}`;
  const tee=f?`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g>
      <path d="M${F(cx-chest*0.92)},55.6 Q${cx},57.6 ${F(cx+chest*0.92)},55.6" stroke="${top[2]}" stroke-width="1.5" fill="none"/>
      <path d="M${F(cx-chest*0.6)},40.6 L${F(cx-sw*0.62)},36.8 M${F(cx+chest*0.6)},40.6 L${F(cx+sw*0.62)},36.8" stroke="${top[1]}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M${F(cx-chest*0.7)},41 Q${cx},45.5 ${F(cx+chest*0.7)},41" stroke="${top[2]}" stroke-width=".6" fill="none" opacity=".6"/>
      <path d="M${F(cx-chest*0.25)},47 q${F(chest*0.25)},2.6 ${F(chest*0.5)},0" stroke="${top[2]}" stroke-width=".5" fill="none" opacity=".5"/>`
    :`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g>
      <path d="M${cx-5.6},36.1 Q${cx},44.5 ${cx+5.6},36.1 L${cx+4},35.2 Q${cx},41.6 ${cx-4},35.2Z" fill="${top[2]}"/>
      <path d="M${cx-5.4},36.1 Q${cx},43.6 ${cx+5.4},36.1" fill="${sk[1]}"/>
      <path d="M${F(cx-sw*0.6)},37 Q${F(cx-sw*0.98)},46 ${F(cx-chest*0.82)},55.5 M${F(cx+sw*0.6)},37 Q${F(cx+sw*0.98)},46 ${F(cx+chest*0.82)},55.5" stroke="${top[2]}" stroke-width="${F(1.3+q*0.6)}" fill="none"/>
      <path d="M${F(cx-chest*0.74)},${F(49+q*2)} Q${F(cx-chest*0.36)},${F(53.5+q*3)} ${cx},${F(50.5+q*1.5)} Q${F(cx+chest*0.36)},${F(53.5+q*3)} ${F(cx+chest*0.74)},${F(49+q*2)}" stroke="${top[2]}" stroke-opacity="${F(0.3+q*0.5)}" stroke-width=".8" fill="none" filter="${BL}"/>
      <path d="M${F(cx-waist*0.6)},70 q2,1.6 4,.4 M${F(cx+waist*0.2)},73 q2,-1.2 3.6,.6 M${F(cx-waist*0.9)},75 q2.4,.8 4.4,-.4" stroke="${top[2]}" stroke-opacity=".45" stroke-width=".55" fill="none"/>`;
  const shorts=`<g clip-path="url(#${G}c2)"><path d="${torso}" fill="url(#${G}b)"/><path d="${legs}" fill="url(#${G}b)"/></g>
    <path d="M${F(cx-(f?waist+0.6:hips-0.6))},${f?73.6:78.6} Q${cx},${f?75:80} ${F(cx+(f?waist+0.6:hips-0.6))},${f?73.6:78.6}" stroke="${bot[2]}" stroke-width="${f?2.2:1.8}" fill="none"/>
    ${f?`<path d="M${F(cx-hx-thigh*0.5+1)},84 Q${F(cx-hx-thigh*0.7)},104 ${F(kneeX(-1)-3.2)},126 M${F(cx+hx+thigh*0.5-1)},84 Q${F(cx+hx+thigh*0.7)},104 ${F(kneeX(1)+3.2)},126" stroke="#fff" stroke-opacity=".12" stroke-width=".5" fill="none"/>`
      :`<path d="M${F(cx-hx-thigh*0.86)},84 L${F(cx-hx-thigh*0.95)},99.6 M${F(cx+hx+thigh*0.86)},84 L${F(cx+hx+thigh*0.95)},99.6" stroke="#fff" stroke-opacity=".7" stroke-width=".7"/>
        <path d="M${cx-1},81 q1,4 0,10" stroke="${bot[2]}" stroke-width=".5" fill="none" opacity=".7"/>`}`;
  const eye=x=>`<g><path d="M${F(x-1.9)},19.5 Q${F(x)},17.9 ${F(x+1.9)},19.5 Q${F(x)},20.9 ${F(x-1.9)},19.5Z" fill="#f6efe9"/>
     <circle cx="${F(x+0.1)}" cy="19.45" r="${f?1.05:0.95}" fill="#3a2419"/><circle cx="${F(x+0.1)}" cy="19.45" r=".5" fill="#120c09"/><circle cx="${F(x+0.45)}" cy="19.05" r=".28" fill="#fff"/>
     <path d="M${F(x-2)},19.4 Q${F(x)},17.6 ${F(x+2)},19.4" stroke="#2a1d18" stroke-width="${f?0.75:0.55}" fill="none" stroke-linecap="round"/></g>`;
  const headInner=`
    <path d="${tube([[cx,27,neck],[cx,35,neck*1.05]])}" fill="${S}"/>
    <path d="M${F(cx-neck*0.9)},29 Q${cx},31.6 ${F(cx+neck*0.9)},29 L${F(cx+neck)},31 Q${cx},33.6 ${F(cx-neck)},31Z" fill="${sk[3]}" opacity=".45" filter="${BL}"/>
    ${!f&&q>0.35?`<path d="M${cx-2.6},29.8 L${cx-1},35 M${cx+2.6},29.8 L${cx+1},35" stroke="${sk[3]}" stroke-opacity="${F(q*0.4)}" stroke-width=".55" fill="none"/>`:""}
    <ellipse cx="${cx-8.7}" cy="20.6" rx="1.7" ry="2.7" fill="${sk[1]}"/><ellipse cx="${cx-8.7}" cy="20.6" rx=".8" ry="1.6" fill="${sk[3]}" opacity=".4"/>
    <ellipse cx="${cx+8.7}" cy="20.6" rx="1.7" ry="2.7" fill="${sk[2]}"/><ellipse cx="${cx+8.7}" cy="20.6" rx=".8" ry="1.6" fill="${sk[3]}" opacity=".45"/>
    <path d="M${cx},8 C${cx+6.6},8 ${cx+9.1},12.6 ${cx+9.1},18.6 C${cx+9.1},${f?24.6:25.2} ${cx+5.2},${f?29.4:30.2} ${cx},${f?29.6:30.4} C${cx-5.2},${f?29.4:30.2} ${cx-9.1},${f?24.6:25.2} ${cx-9.1},18.6 C${cx-9.1},12.6 ${cx-6.6},8 ${cx},8Z" fill="${S}"/>
    <ellipse cx="${cx-2.6}" cy="13.5" rx="4.5" ry="3.2" fill="#fff" opacity=".13" filter="${BL}"/>
    <path d="M${cx+8.6},17 C${cx+8.6},24 ${cx+5.6},28.6 ${cx+1},29.4" stroke="${sk[3]}" stroke-opacity=".3" stroke-width="1.6" fill="none" filter="${BL}"/>
    ${f?`<path d="M${cx-9.7},21 C${cx-11.4},9.4 ${cx-5.2},5.4 ${cx+0.4},5.7 C${cx+6.4},5.6 ${cx+11.4},9.2 ${cx+9.7},18.6 C${cx+8.4},14.4 ${cx+5.6},12.2 ${cx+1.6},11.6 C${cx-2.6},11.6 ${cx-6.4},13.4 ${cx-8.2},16.6 C${cx-8.9},17.9 ${cx-9.4},19.4 ${cx-9.7},21Z" fill="url(#${G}h)"/>
        <path d="M${cx+1},6.4 C${cx-3},8 ${cx-6.4},10.6 ${cx-8},15 M${cx+3},6.6 C${cx+6.4},8 ${cx+8.4},10.6 ${cx+9},14" stroke="#5a4a42" stroke-opacity=".5" stroke-width=".5" fill="none"/>
        <circle cx="${cx+7.6}" cy="9.6" r="1.7" fill="${top[1]}"/>`
      :`<path d="M${cx-9.3},18 C${cx-9.9},9.2 ${cx-4.6},6.1 ${cx},6.3 C${cx+5.2},6.1 ${cx+10.1},9.1 ${cx+9.3},17.4 C${cx+8.6},14.2 ${cx+7.4},12.6 ${cx+5},12 C${cx+1.6},11.2 ${cx-2.2},11.6 ${cx-5},12.4 C${cx-7.4},13.2 ${cx-8.7},15.2 ${cx-9.3},18Z" fill="url(#${G}h)"/>
        <path d="M${cx-6},8.6 q4,-1.6 8.6,-.4 M${cx-7.4},10.6 q5,-1.4 11,-.2" stroke="#5a4a42" stroke-opacity=".55" stroke-width=".45" fill="none"/>`}
    <path d="M${cx-5.9},16.4 Q${cx-3.8},${f?15.2:15.5} ${cx-1.6},16.3 M${cx+1.6},16.3 Q${cx+3.8},${f?15.2:15.5} ${cx+5.9},16.4" stroke="${hair[0]}" stroke-width="${f?0.75:1.05}" fill="none" stroke-linecap="round"/>
    <g data-part="eyes">${eye(cx-3.6)}${eye(cx+3.6)}</g>
    <path d="M${cx-0.4},19.6 C${cx-0.6},21.6 ${cx-1.6},22.8 ${cx-1.1},23.6 C${cx-0.4},24 ${cx+0.6},24 ${cx+1.2},23.6" stroke="${sk[3]}" stroke-opacity=".55" stroke-width=".55" fill="none" stroke-linecap="round"/>
    <path d="M${cx+0.2},19.8 L${cx+0.3},22.4" stroke="#fff" stroke-opacity=".25" stroke-width=".6"/>
    <path data-part="mouth" d="${mouthPath(0)}" fill="${f?"#b5584e":"#9b5046"}"/>`;
  const ponytail=f?`<g data-part="pony"><path d="M${cx+5.6},11.2 C${cx+15.6},9.6 ${cx+17.6},20.8 ${cx+14.6},33.6 C${cx+13.6},29.6 ${cx+12.4},26.6 ${cx+10.4},23.4 C${cx+8.6},20.4 ${cx+6.6},16.6 ${cx+4.8},14.4Z" fill="url(#${G}h)"/>
      <path d="M${cx+8.6},12.4 C${cx+13.6},14 ${cx+14.6},22 ${cx+13.8},30 M${cx+7.6},14 C${cx+10.6},17 ${cx+11.6},22 ${cx+11.8},27" stroke="#5a4a42" stroke-opacity=".5" stroke-width=".45" fill="none"/></g>`:"";
  const armG=s=>{const K=s<0?"L":"R"; const lower=tube([[0,0,arm*0.8],[0,6,fore],[0,15,2.3]]);
    return `<g data-part="sh${K}" transform="translate(${F(cx+s*sw)} 39.5)"><g data-part="arm${K}" transform="rotate(${F(-s*d.base)})">
      <path data-part="up${K}" d="${upperPath(d,s,0)}" fill="${S}"/>
      <ellipse cx="${F(s*0.7)}" cy="7.2" rx="${F(d.bi*0.45)}" ry="${F(d.bi*0.95)}" fill="#fff" opacity="${F(0.1+q*0.14)}" filter="${BL}"/>
      ${q>0.25?`<path d="M${F(s*d.bi*0.62)},4.6 Q${F(s*d.bi*1.05)},8 ${F(s*d.bi*0.42)},12.4" stroke="${sk[3]}" stroke-opacity="${F(q*0.55)}" stroke-width=".6" fill="none" filter="${BL}"/>`:""}
      <g transform="translate(0 16.5)"><g data-part="fo${K}" transform="rotate(${F(-s*4)})"><path d="${lower}" fill="${S}"/>
        ${q>0.3&&!f?`<path d="M${F(-s*fore*0.3)},3 q${F(s*0.6)},4 ${F(-s*0.3)},9" stroke="${sk[3]}" stroke-opacity="${F(q*0.4)}" stroke-width=".45" fill="none"/>`:""}
        <path d="M-2.3,15.6 C-2.8,18.6 -1.6,20.8 0,20.9 C1.6,20.8 2.7,18.6 2.3,15.6 Z" fill="${sk[1]}"/><path d="M${F(-s*1.4)},16.6 q${F(-s*1.2)},1 ${F(-s*0.6)},2.6" stroke="${sk[3]}" stroke-opacity=".4" stroke-width=".4" fill="none"/></g></g>
      <ellipse cx="0" cy="1" rx="${F(delt)}" ry="${F(delt*1.08)}" fill="${S}"/>
      <ellipse cx="${F(-s*delt*0.25)}" cy="0" rx="${F(delt*0.55)}" ry="${F(delt*0.6)}" fill="#fff" opacity="${F(0.12+q*0.14)}" filter="${BL}"/>
      ${q>0.2?`<path d="M${F(-delt*0.72)},${F(delt*0.62)} Q0,${F(delt*1.3)} ${F(delt*0.72)},${F(delt*0.62)}" stroke="${sk[3]}" stroke-opacity="${F(q*0.5)}" stroke-width=".6" fill="none" filter="${BL}"/>`:""}
    </g></g>`};
  return `${defs}<ellipse cx="${cx}" cy="131" rx="${F(19+q*6)}" ry="3.4" fill="url(#${G}gs)"/>
   <g data-part="root">${ponytail}
    <path d="${legs}" fill="${S}"/>${legDetail}${shoe(-1)}${shoe(1)}
    <g data-part="torso"><path d="${torso}" fill="${S}"/>${traps}${torsoShade}${shorts}${tee}</g>
    ${armG(-1)}${armG(1)}
    <g data-part="head">${headInner}</g>
   </g>`;
}
function mouthPath(flex,cx=55){const sm=1.2+flex*1.4; return `M${cx-2.9},25.7 Q${cx},${F(25.1-flex*0.2)} ${cx+2.9},25.7 Q${cx},${F(25.7+sm)} ${cx-2.9},25.7Z`}

window.Avatar={
  svg(p,sex){return build({p,sex,id:"s"+(uid++)})},
  mount(svgEl,sex,p){
    const st={p,sex,id:"m"+(uid++)}; const m={breath:0,sway:0,head:0,arms:0,flex:0,blink:0,pony:0};
    let parts={}, dd=null; const tl=[];
    const draw=()=>{svgEl.innerHTML=build(st); parts={}; svgEl.querySelectorAll("[data-part]").forEach(n=>parts[n.dataset.part]=n); dd=dims(st.p,st.sex==="f"); apply()};
    const apply=()=>{if(!parts.root||!svgEl.isConnected) return; const cx=55;
      parts.root.setAttribute("transform",`rotate(${F(m.sway*0.7)} ${cx} 131)`);
      parts.torso.setAttribute("transform",`translate(${cx} 74) scale(${F(1+m.breath*0.007+m.flex*0.02)} ${F(1+m.breath*0.013)}) translate(${-cx} -74)`);
      for(const [k,s] of [["L",-1],["R",1]]){
        parts["sh"+k].setAttribute("transform",`translate(${F(cx+s*dd.sw*(1+m.flex*0.02))} ${F(39.5-m.breath*0.45-m.flex*0.6)})`);
        const sh=dd.base+m.arms*1.3*s+(98-dd.base)*m.flex, el=4+78*m.flex;
        parts["arm"+k].setAttribute("transform",`rotate(${F(-s*sh)})`); parts["fo"+k].setAttribute("transform",`rotate(${F(-s*el)})`);
        if(m.flex>0.001||parts["up"+k]._f){parts["up"+k].setAttribute("d",upperPath(dd,s,m.flex)); parts["up"+k]._f=m.flex>0.001}
      }
      parts.head.setAttribute("transform",`translate(0 ${F(-m.breath*0.35-m.flex*0.5)}) rotate(${F(m.head*1.6-m.flex*2)} ${cx} 30)`);
      parts.eyes.setAttribute("transform",`translate(0 19.4) scale(1 ${F(1-m.blink*0.88)}) translate(0 -19.4)`);
      parts.mouth.setAttribute("d",mouthPath(m.flex));
      if(parts.pony) parts.pony.setAttribute("transform",`rotate(${F(m.pony*6+m.sway*3-m.flex*4)} ${cx+6} 12)`);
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
