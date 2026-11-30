/* Parametric lifter. p = 0 (beginner) .. 1 (about two years of steady training). */
(function(){
let uid=0;
const lerp=(a,b,t)=>a+(b-a)*t;
function crPath(pts,move){ // Catmull-Rom through pts -> cubic bezier commands
  let d=move?`M${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`:`L${pts[0][0].toFixed(2)},${pts[0][1].toFixed(2)}`;
  for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
    d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(2)},${(p1[1]+(p2[1]-p0[1])/6).toFixed(2)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(2)},${(p2[1]-(p3[1]-p1[1])/6).toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`}
  return d}
function tube(pts){ // pts [[x,y,r]] -> smooth tapered outline
  const L=[],R=[];
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];
    let dx=b[0]-a[0],dy=b[1]-a[1]; const n=Math.hypot(dx,dy)||1; dx/=n; dy/=n; const nx=-dy,ny=dx,r=pts[i][2];
    L.push([pts[i][0]+nx*r,pts[i][1]+ny*r]); R.push([pts[i][0]-nx*r,pts[i][1]-ny*r])}
  const e=pts[pts.length-1], s=pts[0];
  return crPath(L,true)+`A${e[2]},${e[2]} 0 0 0 ${R[R.length-1][0].toFixed(2)},${R[R.length-1][1].toFixed(2)}`+crPath(R.slice().reverse(),false).replace(/^L[^C]*/,"")+`A${s[2]},${s[2]} 0 0 0 ${L[0][0].toFixed(2)},${L[0][1].toFixed(2)}Z`}

function build(o){
  const {p,sex,flex=0,id}=o; const f=sex==="f"; const q=Math.max(0,Math.min(1,p));
  const cx=55;
  // proportions
  const sw=f?lerp(13.5,17,q):lerp(14.5,22,q);           // shoulder half-width (pivot)
  const delt=f?lerp(4,6.2,q):lerp(4.2,8.2,q);
  const chest=f?lerp(12.5,14.5,q):lerp(13,20,q), rib=f?lerp(11,12.2,q):lerp(12,16.5,q);
  const waist=f?10.2:lerp(11,13,q), hips=f?lerp(14,15.5,q):lerp(12,13.5,q);
  const arm=f?lerp(3.2,4.2,q):lerp(3.3,5.4,q), bi=(f?lerp(3.6,4.9,q):lerp(3.6,6.8,q))*(1+flex*0.12), fore=f?lerp(2.9,3.5,q):lerp(3,4.6,q);
  const thigh=f?lerp(7,8.6,q):lerp(6.4,8.6,q), calf=f?lerp(4.4,5.2,q):lerp(4.2,5.6,q), neck=f?lerp(3.6,4.1,q):lerp(3.8,5.6,q), trap=f?0:lerp(0,4.5,q);
  const skin=f?["#d39a7c","#b77c5f","#94604a"]:["#d69a7a","#bd7f61","#9b644c"];
  const top=f?"#7b5cc4":"#e0442b", topD=f?"#5f45a1":"#b83420", bottom=f?"#26282d":"#2d5d7b", bottomD=f?"#17181b":"#22475e", hair="#211d1b";
  const G=`g${id}`;
  const defs=`<defs>
   <linearGradient id="${G}s" x1="0" x2="1"><stop offset="0" stop-color="${skin[0]}"/><stop offset=".55" stop-color="${skin[1]}"/><stop offset="1" stop-color="${skin[2]}"/></linearGradient>
   <linearGradient id="${G}t" x1="0" x2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${topD}"/></linearGradient>
   <linearGradient id="${G}b" x1="0" x2="1"><stop offset="0" stop-color="${bottom}"/><stop offset="1" stop-color="${bottomD}"/></linearGradient>
   <radialGradient id="${G}sh"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
   <clipPath id="${G}c1"><rect x="0" y="${f?39:36}" width="110" height="${f?17:44}"/></clipPath>
   <clipPath id="${G}c2"><rect x="0" y="${f?73:78}" width="110" height="${f?60:22}"/></clipPath>
  </defs>`;
  const S=`url(#${G}s)`;
  // torso and legs
  const torso=tube([[cx,33,neck],[cx,38.5,sw*0.92],[cx,47,chest],[cx,60,rib],[cx,72,waist],[cx,82,hips]]);
  const traps=trap>0.3?tube([[cx-sw*0.55,37,trap*0.5],[cx,33.5,trap*0.55],[cx+sw*0.55,37,trap*0.5]]):"";
  const hx=f?6.6:5.6;
  const leg=s=>tube([[cx+s*hx,80,thigh],[cx+s*(hx+0.6),95,thigh*0.86],[cx+s*(hx+0.4),106,4.2],[cx+s*(hx+0.4),113,calf],[cx+s*(hx+0.2),124,2.9],[cx+s*(hx+0.2),127.5,2.7]]);
  const legs=leg(-1)+leg(1);
  // arms: pivot at shoulder, built pointing down; rotated by sh (shoulder) and el (elbow)
  const base=f?7:lerp(7,13,q);
  const sh=lerp(base,98,flex), el=lerp(4,82,flex);
  const armSVG=s=>{const px=cx+s*sw, py=39.5;
    const upper=tube([[0,0,arm],[s*0.3,7,bi],[0,16.5,arm*0.8]]);
    const lower=tube([[0,0,arm*0.8],[0,6,fore],[0,15,2.3]]);
    const curve=q>0.25?`<path d="M${(-s*bi*0.55).toFixed(2)},5 Q${(-s*bi*1.05).toFixed(2)},8 ${(-s*bi*0.4).toFixed(2)},12" stroke="${skin[2]}" stroke-opacity="${(q*0.6).toFixed(2)}" stroke-width=".6" fill="none"/>`:"";
    return `<g transform="translate(${px} ${py}) rotate(${(-s*sh).toFixed(2)})">
      <path d="${upper}" fill="${S}"/>${curve}
      <g transform="translate(0 16.5) rotate(${(-s*el).toFixed(2)})"><path d="${lower}" fill="${S}"/><ellipse cx="0" cy="17.6" rx="2.5" ry="3.1" fill="${skin[1]}"/></g>
      <ellipse cx="0" cy="1" rx="${delt.toFixed(2)}" ry="${(delt*1.08).toFixed(2)}" fill="${S}"/>
      ${q>0.2?`<path d="M${(-delt*0.7).toFixed(2)},${(delt*0.6).toFixed(2)} Q0,${(delt*1.25).toFixed(2)} ${(delt*0.7).toFixed(2)},${(delt*0.6).toFixed(2)}" stroke="${skin[2]}" stroke-opacity="${(q*0.5).toFixed(2)}" stroke-width=".6" fill="none"/>`:""}
    </g>`};
  // details
  const pec=!f&&q>0.15?`<path d="M${cx-chest*0.75},${49+q*2} Q${cx-chest*0.35},${53+q*3} ${cx},${50+q*1.5} Q${cx+chest*0.35},${53+q*3} ${cx+chest*0.75},${49+q*2}" stroke="${topD}" stroke-opacity="${(0.25+q*0.5).toFixed(2)}" stroke-width=".8" fill="none"/>`:"";
  const abs=f&&q>0.35?`<g stroke="${skin[2]}" stroke-opacity="${((q-0.35)*0.9).toFixed(2)}" stroke-width=".55" fill="none"><path d="M${cx},58 V71"/><path d="M${cx-3.5},62.5 q3.5,1 7,0"/><path d="M${cx-3.2},67 q3.2,.9 6.4,0"/></g>`:"";
  const quad=!f&&q>0.35?`<path d="M${cx-hx-thigh*0.45},99 q${thigh*0.35},4 ${thigh*0.25},7.5 M${cx+hx+thigh*0.45},99 q${-thigh*0.35},4 ${-thigh*0.25},7.5" stroke="${skin[2]}" stroke-opacity="${(q*0.55).toFixed(2)}" stroke-width=".6" fill="none"/>`:"";
  // head
  const ponyBack=f?`<g class="av-pony"><path d="M${cx+6},12 C${cx+16},10 ${cx+17},22 ${cx+14},33 C${cx+12},27 ${cx+9},21 ${cx+5},17Z" fill="${hair}"/></g>`:"";
  const head=`<g class="av-head">
    <path d="${tube([[cx,27,neck],[cx,35,neck*1.05]])}" fill="${S}"/>
    <ellipse cx="${cx-8.6}" cy="21" rx="1.6" ry="2.6" fill="${skin[1]}"/><ellipse cx="${cx+8.6}" cy="21" rx="1.6" ry="2.6" fill="${skin[2]}"/>
    <path d="M${cx},8 C${cx+6.5},8 ${cx+9},12.5 ${cx+9},18.5 C${cx+9},25 ${cx+5},30 ${cx},30 C${cx-5},30 ${cx-9},25 ${cx-9},18.5 C${cx-9},12.5 ${cx-6.5},8 ${cx},8Z" fill="${S}"/>
    ${f?`<path d="M${cx-9.6},20 C${cx-11},9 ${cx-5},5.5 ${cx},5.8 C${cx+6},5.6 ${cx+11},9 ${cx+9.6},18 C${cx+6},12.5 ${cx-1},11 ${cx-6.5},14.5 C${cx-8},16 ${cx-8.6},18 ${cx-9.6},20Z" fill="${hair}"/><circle cx="${cx+7.8}" cy="10" r="2" fill="${top}"/>`
       :`<path d="M${cx-9.2},17.5 C${cx-9.6},9 ${cx-4.5},6.2 ${cx},6.4 C${cx+5},6.2 ${cx+9.8},9 ${cx+9.2},17 C${cx+7.5},13 ${cx+3},11.4 ${cx-2},11.8 C${cx-5.5},12.2 ${cx-8},14 ${cx-9.2},17.5Z" fill="${hair}"/>`}
    <path d="M${cx-5.6},16.6 q2,-1 3.8,0 M${cx+1.8},16.6 q2,-1 3.8,0" stroke="${hair}" stroke-width=".9" fill="none" stroke-linecap="round"/>
    <g class="av-eyes"><ellipse cx="${cx-3.6}" cy="19.4" rx="1.05" ry="1.25" fill="#1d1a19"/><ellipse cx="${cx+3.6}" cy="19.4" rx="1.05" ry="1.25" fill="#1d1a19"/></g>
    <path d="M${cx-0.6},20.5 q.9,2.6 -.2,3.4" stroke="${skin[2]}" stroke-width=".6" fill="none"/>
    <path d="M${cx-2.8},25.6 q2.8,${(1.4+flex*0.8).toFixed(2)} 5.6,0" stroke="#7a3d33" stroke-width=".9" fill="none" stroke-linecap="round"/>
  </g>`;
  // assemble
  const clothesTop=f?`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g>`
     :`<g clip-path="url(#${G}c1)"><path d="${torso}" fill="url(#${G}t)"/></g><path d="M${cx-5.4},36.2 Q${cx},44 ${cx+5.4},36.2" fill="${skin[1]}"/>
       <path d="M${cx-sw*0.62},37 Q${cx-sw*0.95},46 ${cx-chest*0.8},55 M${cx+sw*0.62},37 Q${cx+sw*0.95},46 ${cx+chest*0.8},55" stroke="${skin[1]}" stroke-width="${(1.2+q).toFixed(2)}" fill="none"/>`;
  const clothesBottom=`<g clip-path="url(#${G}c2)"><path d="${torso}" fill="url(#${G}b)"/><path d="${legs}" fill="url(#${G}b)"/></g>`;
  const shoe=s=>`<path d="M${cx+s*(hx+0.2)-4.2},130.5 q0,-3.6 4.2,-3.6 q4.6,0 5.2,3.6 z" transform="${s<0?`translate(${2*(cx+s*(hx+0.2))} 0) scale(-1 1)`:""}" fill="#2a2c31"/>`;
  return `${defs}
   <ellipse cx="${cx}" cy="131" rx="${(18+q*6).toFixed(1)}" ry="3.2" fill="url(#${G}sh)"/>
   ${ponyBack}
   <g class="av-body">
     <path d="${legs}" fill="${S}"/>${quad}
     ${shoe(-1)}${shoe(1)}
     <path d="${torso}" fill="${S}"/>${traps?`<path d="${traps}" fill="${S}"/>`:""}${abs}
     ${clothesBottom}${clothesTop}${pec}
     ${armSVG(-1)}${armSVG(1)}
   </g>${head}`;
}

const CSS=`.av-body{transform-box:fill-box;transform-origin:50% 100%;animation:avBreath 4s ease-in-out infinite}
.av-head{animation:avHead 4s ease-in-out infinite}
.av-eyes{transform-box:fill-box;transform-origin:50% 50%;animation:avBlink 5.2s infinite}
.av-pony{transform-box:fill-box;transform-origin:0% 0%;animation:avPony 3.4s ease-in-out infinite}
@keyframes avBreath{50%{transform:scale(1.006,1.012)}}
@keyframes avHead{50%{transform:translateY(-.35px)}}
@keyframes avBlink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes avPony{50%{transform:rotate(5deg)}}
@media(prefers-reduced-motion:reduce){.av-body,.av-head,.av-eyes,.av-pony{animation:none}}`;
(function(){const s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s)})();

window.Avatar={
  svg(p,sex){return build({p,sex,id:"s"+(uid++)})},
  mount(svgEl,sex,p){const st={el:svgEl,sex,p,flex:0,id:"m"+(uid++),raf:0};
    const draw=()=>{st.el.innerHTML=build(st)}; draw();
    return {
      set(np,animate){ if(!animate||Math.abs(np-st.p)<0.001||matchMedia("(prefers-reduced-motion: reduce)").matches){st.p=np;draw();return}
        const a=st.p,t0=performance.now(),dur=1400; cancelAnimationFrame(st.raf);
        const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3); st.p=a+(np-a)*e; draw(); if(k<1) st.raf=requestAnimationFrame(step)}; st.raf=requestAnimationFrame(step)},
      sex(s){st.sex=s;draw()},
      flex(){ if(matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t0=performance.now(),dur=2200;
        const step=t=>{const k=(t-t0)/dur; let v; if(k<0.22) v=k/0.22; else if(k<0.75) v=1; else v=Math.max(0,1-(k-0.75)/0.25);
          const e=v<.5?2*v*v:1-Math.pow(-2*v+2,2)/2; st.flex=k>=1?0:e*(1+(k>0.22&&k<0.75?Math.sin((k-0.22)*24)*0.03:0)); draw(); if(k<1) requestAnimationFrame(step)};
        requestAnimationFrame(step)}
    }}
};
})();
