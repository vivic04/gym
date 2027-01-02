/* Comic-style avatar from artwork of Vihaan and Meghala. p = 0..1 (strength-class progress) picks one of 5 stages.
   Idle motion: breathing, sway and blinking; level-up pops and cross-fades to the next stage. */
(function(){
const STAGE=p=>p<.107?1:p<.333?2:p<.58?3:p<.867?4:5; // matches Novice / Intermediate / Advanced / Elite boundaries
const who=sex=>sex==="f"?"her":"him";
const src=(sex,s,closed)=>`av/${who(sex)}${s}${closed?"b":""}.webp`;
const imgs=(sex,s,op)=>`<image href="${src(sex,s)}" x="0" y="2" width="110" height="136" preserveAspectRatio="xMidYMax meet" data-part="open" opacity="${op}"/>
  <image href="${src(sex,s,1)}" x="0" y="2" width="110" height="136" preserveAspectRatio="xMidYMax meet" data-part="closed" opacity="0"/>`;
const preload=sex=>{for(let s=1;s<=5;s++){new Image().src=src(sex,s);new Image().src=src(sex,s,1)}};
window.Avatar={
  svg(p,sex){return `<ellipse cx="55" cy="137" rx="20" ry="2.6" fill="#000" opacity=".3"/>${imgs(sex,STAGE(p),1)}`},
  mount(svgEl,sex,p){
    let stage=STAGE(p), alive=true; preload(sex);
    const m={breath:0,sway:0,pop:0};
    svgEl.innerHTML=`<ellipse cx="55" cy="137" rx="22" ry="2.8" fill="#000" opacity=".35"/><g data-part="root"><g data-part="body">${imgs(sex,stage,1)}</g></g>`;
    const q=s=>svgEl.querySelector(`[data-part="${s}"]`);
    const apply=()=>{if(!alive||!svgEl.isConnected) return; const r=q("root"), b=q("body"); if(!r) return;
      r.setAttribute("transform",`rotate(${(m.sway*0.7).toFixed(3)} 55 138)`);
      const sx=1+m.breath*0.006+m.pop*0.07, sy=1+m.breath*0.012+m.pop*0.05;
      b.setAttribute("transform",`translate(55 138) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(-55 -138)`)};
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches, g=window.gsap, tl=[];
    let bt=null;
    const blink=()=>{if(!alive) return; const o=q("open"), c=q("closed"); if(o&&c){c.setAttribute("opacity",1); o.setAttribute("opacity",0);
        setTimeout(()=>{const o2=q("open"),c2=q("closed"); if(c2){c2.setAttribute("opacity",0); o2.setAttribute("opacity",1)}},130);
        if(Math.random()<.2) setTimeout(()=>{const o3=q("open"),c3=q("closed"); if(c3){c3.setAttribute("opacity",1);o3.setAttribute("opacity",0); setTimeout(()=>{c3.setAttribute("opacity",0);o3.setAttribute("opacity",1)},110)}},280)}
      bt=setTimeout(blink,2400+Math.random()*3600)};
    if(!reduce){bt=setTimeout(blink,1400)}
    if(g&&!reduce){g.ticker.add(apply); g.set(m,{sway:-1});
      tl.push(g.to(m,{breath:1,duration:2,ease:"sine.inOut",yoyo:true,repeat:-1}));
      tl.push(g.to(m,{sway:1,duration:3.6,ease:"sine.inOut",yoyo:true,repeat:-1}))}
    apply();
    const swap=s=>{const b=q("body"); if(!b) return; b.innerHTML=imgs(sex,s,1); stage=s};
    const pop=()=>{if(!g||reduce) return; g.timeline().to(m,{pop:1,duration:.32,ease:"back.out(2)"}).to(m,{pop:0,duration:.6,ease:"power2.inOut"})};
    return {
      set(np,animate){const s=STAGE(np); if(s===stage) return; if(animate&&g&&!reduce){pop(); setTimeout(()=>swap(s),240)} else swap(s)},
      flex(){pop()},
      destroy(){alive=false; clearTimeout(bt); if(g){g.ticker.remove(apply); tl.forEach(t=>t&&t.kill&&t.kill())}}
    }}
};
})();
