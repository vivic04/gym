{
const PROFILES=[{id:"vihaan",name:"Vihaan",avatar:"m"},{id:"meghala",name:"Meghala",avatar:"f"}];
const DEFAULT_PLANS={vihaan:{week:["UA","LA","UB",null,"LB","SA","RUN"],sessions:{UA:{name:"Upper A",ex:[["smith_press","Smith chest press",145,3,6,10,"chest press machine"],["mts_row","MTS row",100,3,6,10,"seated row"],["db_ohp","DB shoulder press",60,2,6,10],["pulldown","MTS pulldown",110,3,6,10,"lat pulldown"],["bench_curl","Bicep bench curl",35,2,6,10],["pushdown","Tricep pushdown",120,2,8,12],["rev_pec","Reverse pec deck",null,2,10,15]]},LA:{name:"Lower A",ex:[["leg_press","Leg press",260,3,8,12],["rdl","DB Romanian deadlift",null,3,8,10],["leg_ext","Leg extension",190,2,10,15],["leg_curl","Leg curl",95,3,8,12],["calf","Calf raise",200,3,10,15],["cable_crunch","Cable crunch",null,2,10,15]]},UB:{name:"Upper B",ex:[["chest_machine","Chest press machine",85,3,8,12],["seated_row","Seated row (upper)",90,3,8,12],["ohp_machine","Shoulder press machine",80,2,6,10],["pulldown_b","MTS pulldown",100,3,8,12,"lat pulldown"],["pec_fly","Pec fly",140,2,10,12],["lateral","Lateral raise machine",75,3,10,15],["preacher","Preacher curl (each arm)",50,2,8,12]]},LB:{name:"Lower B",ex:[["smith_squat","Smith squat",null,3,8,12,"leg press"],["leg_curl","Leg curl",95,3,8,12],["leg_ext","Leg extension",190,3,10,15],["cable_abduction","Cable hip abduction (each leg)",null,3,12,15,"hip abductor machine"],["calf","Calf raise",200,3,10,15],["adductor","Adductor",90,2,10,15],["cable_crunch","Cable crunch",null,2,10,15]]},SA:{name:"Shoulders + Arms",ex:[["lateral","Lateral raise machine",75,3,12,15],["curl_machine","Bicep curl machine",100,2,8,12],["overhead_ext","Overhead cable tricep extension",40,2,10,15],["rev_pec","Reverse pec deck",null,2,12,15],["conc_curl","Concentration curl (each arm)",35,2,8,12],["dips","Tricep dips machine",195,2,8,12]]},RUN:{name:"Run",kind:"run",ex:[]}}},meghala:{week:["LA",null,"UA",null,"LB","UB","RUN"],sessions:{LA:{name:"Lower A",ex:[["rdl","DB Romanian deadlift",null,3,8,10],["abductor","Abductor",null,3,12,15],["leg_press","Leg press",null,3,10,12],["leg_curl","Leg curl",null,2,10,12],["hip_thrust","Smith hip thrust",null,3,8,12]]},UA:{name:"Upper A",ex:[["ohp_machine","Shoulder press machine",null,2,8,12],["lateral","Lateral raise",null,2,12,15],["pulldown","Lat pulldown",null,3,8,12],["face_pull","Face pull",null,2,12,15],["seated_row","Seated row",null,3,10,12]]},LB:{name:"Lower B",ex:[["smith_squat","Smith squat",null,3,8,12],["leg_ext","Leg extension",null,2,10,15],["back_ext","Back extension",null,2,10,15],["hip_thrust","Smith hip thrust",null,3,10,12],["calf","Calf raise",null,2,12,15]]},UB:{name:"Upper B",ex:[["assist_pullup","Assisted pull-up",null,3,6,10],["cable_row","Cable row",null,3,10,12],["db_ohp","DB shoulder press",null,2,8,12],["pushdown","Tricep pushdown",null,2,10,12],["curl_machine","Bicep curl machine",null,2,10,12]]},RUN:{name:"Run",kind:"run",ex:[]}}}};
const DAYS=["Su","Mo","Tu","We","Th","Fr","Sa"];
// How-to cues per exercise: [YouTube search phrase, cue, cue, cue]
const HOWTO={
 smith_press:["smith machine bench press form","Set the bench so the bar lowers to mid-chest.","Shoulder blades squeezed back, feet planted.","Lower under control to touch your chest, then press up."],
 chest_machine:["machine chest press form","Set the seat so the handles line up with mid-chest.","Keep your shoulder blades back against the pad.","Press out, then let the handles return slowly."],
 mts_row:["hammer strength MTS row form","Chest on the pad, pull your elbows back past your torso.","Squeeze your shoulder blades together for a second.","Don't jerk with your lower back."],
 seated_row:["seated cable row form","Sit tall and pull the handle to your belly button.","Lead with your elbows and squeeze your back.","Let your shoulders stretch forward on the way back."],
 cable_row:["seated cable row form","Sit tall and pull the handle to your belly button.","Lead with your elbows and squeeze your back.","Let your shoulders stretch forward on the way back."],
 pulldown:["lat pulldown form","Lock your thighs under the pad and lean back slightly.","Pull to your upper chest, driving elbows down and in.","Control it back up to a full stretch."],
 pulldown_b:["lat pulldown form","Lock your thighs under the pad and lean back slightly.","Pull to your upper chest, driving elbows down and in.","Control it back up to a full stretch."],
 db_ohp:["seated dumbbell shoulder press form","Back supported, dumbbells at ear height.","Press up until your arms are nearly straight.","Keep your ribs down, don't arch your back."],
 ohp_machine:["machine shoulder press form","Set the seat so the handles start at shoulder height.","Press up without shrugging.","Lower slowly back to shoulder height."],
 rev_pec:["reverse pec deck form","Face the pad with handles at shoulder height.","Sweep your arms back with a slight bend in the elbows.","Feel it in the back of your shoulders, not your neck."],
 bench_curl:["incline dumbbell curl form","Keep your elbows still and arms hanging straight.","Curl without swinging, squeeze at the top.","Lower slowly all the way down."],
 pushdown:["tricep pushdown form","Pin your elbows to your sides.","Push down to a full lockout and squeeze.","Let it come up to about 90 degrees, under control."],
 pushdown_back:["cable tricep extension form","Keep your upper arms still.","Straighten your arms fully and squeeze.","Control the weight back."],
 leg_press:["leg press form","Feet shoulder-width, in the middle of the platform.","Lower until your knees reach about 90° without your lower back lifting off the pad.","Press through your whole foot and don't lock your knees hard."],
 rdl:["dumbbell romanian deadlift form","Soft knees, push your hips back.","Slide the dumbbells down your thighs with a flat back until your hamstrings stretch.","Squeeze your glutes to stand up."],
 leg_curl:["leg curl machine form","Pad just above your heels, knees lined up with the pivot.","Curl all the way and pause.","Lower slowly."],
 leg_ext:["leg extension form","Line your knees up with the pivot, pad on your lower shin.","Straighten fully and squeeze your quads.","Lower slowly."],
 calf:["calf raise machine form","Get a full stretch at the bottom and pause for a second.","Rise as high as you can.","No bouncing."],
 hack_squat:["hack squat machine form","Feet shoulder-width, mid-platform; back flat on the pad.","Lower until thighs are at least parallel, knees tracking over toes.","Drive through your whole foot; don't lock out hard."],
 smith_squat:["smith machine squat form","Feet slightly in front of the bar, shoulder-width.","Sit down and back to at least thighs parallel.","Brace your core and drive up."],
 back_ext:["back extension form","Hips on the edge of the pad.","Hinge down with a flat back.","Rise until your body is straight, without over-arching."],
 cable_abduction:["standing cable hip abduction form","Ankle cuff on the outside leg, hold the machine for balance.","Lift the leg out to the side, toes forward, and pause.","Lower slowly without leaning."],abductor:["hip abductor machine form","Sit tall against the pad.","Push your knees out under control and pause.","Return slowly."],
 adductor:["hip adductor machine form","Sit tall against the pad.","Squeeze your legs together and pause.","Return slowly."],
 lateral:["lateral raise machine form","Lead with your elbows.","Raise to shoulder height, no higher.","Lower slowly, no swinging."],
 pec_fly:["pec deck fly form","Keep a slight bend in your elbows.","Bring the handles together in an arc and squeeze your chest.","Open back up slowly to a stretch."],
 preacher:["single arm preacher curl machine form","Armpit snug against the pad.","Curl up and squeeze.","Lower to a full stretch without locking out hard."],
 curl_machine:["bicep curl machine form","Line your elbows up with the pivot.","Curl and squeeze at the top.","Lower slowly."],
 conc_curl:["concentration curl form","Sit with your elbow braced on your inner thigh.","Curl to your shoulder and squeeze.","Lower all the way down."],
 dips:["seated dip machine form","Keep your elbows tucked back, not flared.","Press down to a full lockout.","Come back up under control."],
 hip_thrust:["smith machine hip thrust form","Upper back on the bench edge, bar across your hips with a pad.","Drive through your heels until your hips are level with your shoulders.","Tuck your chin and squeeze your glutes for a second at the top."],
 face_pull:["cable face pull form","Set the rope at upper-chest to face height.","Pull towards your forehead with elbows high and hands apart.","Squeeze the back of your shoulders."],
 assist_pullup:["assisted pull up machine form","More assistance weight makes it easier.","Pull your chest towards the bar, elbows down.","Lower all the way to a full hang."]};
function howtoHTML(id,name){const h=HOWTO[id]; const q=encodeURIComponent(h?h[0]:name+" form");
  return `<div class="howto" data-howto="${esc(id)}" hidden>${h?`<ul>${h.slice(1).map(c=>`<li>${esc(c)}</li>`).join("")}</ul>`:`<p class="mute small" style="margin:0 0 6px">No cues saved for this one yet.</p>`}
   <a class="yt" href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener">▶ Watch form videos on YouTube</a></div>`}
// Rest-day mobility: about 16 minutes of light stretching and yoga. [name, seconds, cue]
// follow-along video for rest days: full body (neck, spine, chest, hips, hamstrings), suits a push/pull/legs lifter
// rest-day videos: mobility first (shoulders, upper back, hips, ankles), then a relaxing full-body stretch
const STRETCH_VIDEOS=[{url:"https://youtu.be/TSIbzfcnv_8",label:"1 · Mobility · Jeremy Ethier"},{url:"https://youtu.be/DCdKTMlatYw",label:"2 · Stretch · Tom Merrick, 20 min"}];
const STRETCH=[["Cat–cow",60,"On hands and knees, arch and round your back slowly with your breath."],
 ["Child's pose",60,"Knees wide, sit back on your heels, arms long. Breathe into your back."],
 ["Downward dog",60,"Hips up and back. Bend your knees as much as you need."],
 ["Low lunge, left",45,"Back knee down, hips forward until the front of your hip stretches."],
 ["Low lunge, right",45,"Same on the other side."],
 ["Pigeon, left",60,"Or lie on your back and cross your ankle over the other knee (figure-4)."],
 ["Pigeon, right",60,"Same on the other side."],
 ["Seated forward fold",60,"Legs long, hinge from the hips. Soft knees are fine."],
 ["Thread the needle, left",45,"From hands and knees, slide one arm under and rest your shoulder down."],
 ["Thread the needle, right",45,"Same on the other side."],
 ["Doorway chest stretch",60,"Forearms on a door frame, step through gently. Great after pressing days."],
 ["Calf stretch",60,"Hands on a wall, one leg back with the heel down, 30 seconds each side."],
 ["Lying twist",60,"On your back, drop both knees to one side, 30 seconds each side."],
 ["Legs up the wall",120,"Lie back with your legs resting up a wall. Slow breaths."]];
// Saturday run progression: 5K in ~10 runs, then build to 10K. It only moves on when a run didn't feel "hard".
// One run a week (Saturday), so each step is small: about 16 weeks to a 5K from scratch, then on to 10K
// NHS Couch to 5K, each distinct session once (one run a week; NHS repeats each week's run 3×), then a 5K, then 10K build. iv = minutes, alternating run, walk, run…
// Every run is wrapped in a 5 min brisk-walk warm-up and a 5 min walk cool-down.
const C25K=[["W1",[1,1.5,1,1.5,1,1.5,1,1.5,1,1.5,1,1.5,1,1.5,1]],["W2",[1.5,2,1.5,2,1.5,2,1.5,2,1.5,2,1.5]],["W3",[1.5,1.5,3,3,1.5,1.5,3]],["W4",[3,1.5,5,2.5,3,1.5,5]]];
const RUN_PLAN=[
 ...C25K.map(([w,iv])=>({wk:`NHS week ${w.slice(1)}`,iv,goal:"5K"})),
 {wk:"NHS week 5 · run 1",iv:[5,3,5,3,5],goal:"5K"},{wk:"NHS week 5 · run 2",iv:[8,5,8],goal:"5K"},{wk:"NHS week 5 · run 3",iv:[20],goal:"5K",d:"Your first non-stop run. Slow is fine."},
 {wk:"NHS week 6 · run 1",iv:[5,3,8,3,5],goal:"5K"},{wk:"NHS week 6 · run 2",iv:[10,3,10],goal:"5K"},{wk:"NHS week 6 · run 3",iv:[25],goal:"5K"},
 ...[7,8,9].map(w=>({wk:`NHS week ${w}`,iv:[w===7?25:w===8?28:30],goal:"5K"})),
 {wk:"Graduation",t:"5K run",d:"Your first 5K. Steady pace, finish strong.",goal:"5K",km:5},
 // At one run a week, a 5K base comes first (the Couch to 5K community's advice before moving up), then the long run grows about
 // half a km a week with a lighter week every fourth, the Bridge to 10K pattern stretched for one run a week. 10K lands in late summer / fall.
 ...[1,2,3,4].map(i=>({wk:"5K base",t:"5 km easy",d:i<4?"Same 5K, a little more relaxed each week. This builds the base for 10K.":"Last base week. Next week the distance starts growing.",goal:"5K",km:5})),
 ...[[5.5],[6],[6.5],[5,1],[7],[7.5],[8],[6,1],[8.5],[9],[7,1],[9.5],[10,0,1]].filter(x=>!x[2]).map(([km,easy])=>({wk:"10K build",t:`${km} km easy${easy?" (lighter week)":""}`,d:easy?"A lighter week to recover.":"Easy, conversational pace.",goal:"10K",km})),
 {t:"10K run",d:"Your first 10K. Start slow, finish strong.",goal:"10K",km:10}];
const half=x=>String(x).replace(".5","½");
function decoRun(st){ if(!st.iv) return st; const runs=st.iv.filter((_,i)=>i%2===0), walks=st.iv.filter((_,i)=>i%2);
  st.t=st.iv.length===1?`${st.iv[0]} min run`:new Set(runs).size===1&&new Set(walks).size===1?`${runs.length} × ${half(runs[0])} min run, ${half(walks[0])} min walk between`:st.iv.map((x,i)=>`${half(x)} ${i%2?"walk":"run"}`).join(" · ");
  st.runMin=runs.reduce((a,b)=>a+b,0); st.min=Math.round(10+st.iv.reduce((a,b)=>a+b,0)); st.d=st.d||(st.iv.length===1?"Non-stop, at a pace you could talk at.":"Run slowly enough to talk."); return st}
RUN_PLAN.forEach(decoRun);
// Gentler version for a newer runner (P().runBridge): bridge steps before the two big jumps and one early on
const RUN_PLAN_B=(()=>{const out=[];
  for(const st of RUN_PLAN){
    if(st.wk==="NHS week 5 · run 2") out.push(decoRun({wk:"Bridge",iv:[6,2,6,2,6],goal:"5K"}));
    if(st.wk==="NHS week 5 · run 3") out.push(decoRun({wk:"Bridge",iv:[12,2,8],goal:"5K"}));
    if(st.wk==="Graduation") out.push({wk:"Bridge",t:"4 km easy",d:"Easy, conversational pace.",goal:"5K",km:4});
    out.push(st)} return out})();
const RP=()=>P()&&P().runBridge?RUN_PLAN_B:RUN_PLAN;
const preStart=(d=AD())=>!!(P().start&&d<P().start);
// On-ramp: the first two weeks of a new plan use one less set on 3-set lifts (going from ~3 to ~10 weekly sets per muscle in one jump is a lot)
const rampEnd=()=>{const st=P().start; if(!st) return null; const d=new Date(st+"T12:00"); d.setDate(d.getDate()+14); return iso(d)};
const inRamp=(d=AD())=>!!(P().start&&d>=P().start&&d<rampEnd());
const rampSets0=n=>inRamp()&&n>=3?n-1:n;
/* ---------- cycle: lighter training on period days ----------
   P().cycle = {starts:["YYYY-MM-DD",...], len:28, per:5}. Days 1-2 of a period: "light" (about 10% lighter, one less set on 3-set lifts, longer rest).
   The rest of the period and the 3 days before the next one: "easy" (about 5% lighter, no weight increases). She can override any day. */
const cyc=()=>{const c=P().cycle; return c&&typeof c==="object"?c:null};
const dDiff=(a,b)=>Math.round((T(a)-T(b))/864e5);
function cycLen(){const c=cyc(); if(!c) return 28; const st=[...(c.starts||[])].sort(); const gaps=st.slice(1).map((d,i)=>dDiff(d,st[i])).filter(g=>g>=21&&g<=40).slice(-4);
  return gaps.length?Math.round(gaps.reduce((a,b)=>a+b,0)/gaps.length):(c.len||28)}
function cycInfo(d=AD()){const c=cyc(); if(!c||!(c.starts||[]).length) return null; const last=[...c.starts].sort().filter(x=>x<=d).pop(); if(!last) return null;
  const day=dDiff(d,last)+1, len=cycLen(), per=c.per||5; if(day>len+10) return {day,len,per,last,late:true,phase:"none"};
  const next=iso(new Date(T(last)+len*864e5)); const phase=day<=per?"period":day>len-3?"pre":"none"; return {day,len,per,last,next,phase}}
function cycMode(d=AD()){if(me&&me.avatar!=="f") return null; const D=db.days[d]; if(D&&D.cyc) return D.cyc==="normal"?null:D.cyc; const i=cycInfo(d); if(!i||i.late) return null;
  return i.phase==="period"&&i.day<=2?"light":i.phase!=="none"?"easy":null}
const rampSets=n=>{let k=rampSets0(n); if((cycMode()==="light"||inDeload())&&k>=3) k--; return k};
/* ---------- deload: one lighter week when strength stalls across the board ----------
   P().deload = {from:"YYYY-MM-DD"}: 7 days at ~90% of your working weights and one less set on 3-set lifts.
   The coach only suggests it when most lifts have stalled or slipped, and at most once every ~10 months
   (rare by design). Deload sessions don't count toward progress or stalls, so the next week picks up where you were. */
const DELOAD_DAYS=7, DELOAD_GAP=300;
const inDeload=(d=AD())=>{const dl=P()&&P().deload; if(!dl||!dl.from) return false; const end=dl.until||iso(new Date(new Date(dl.from+"T12:00").getTime()+DELOAD_DAYS*864e5)); return d>=dl.from&&d<end};
const deloadDay=(d=AD())=>Math.round((new Date(d+"T12:00")-new Date(P().deload.from+"T12:00"))/864e5)+1;
function deloadDue(){const pl=P(); if(inDeload()||inRamp()) return null; const last=pl.deload&&pl.deload.from, since=last?(new Date(today()+"T12:00")-new Date(last+"T12:00"))/864e5:1e9;
  if(since<DELOAD_GAP) return null; const st=sortedDays()[0]; if(!st||(new Date(today()+"T12:00")-new Date(st+"T12:00"))/864e5<56) return null; // 8+ weeks of training first
  let n=0,bad=0; const seen=new Set(); for(const S of (pl.week||[]).filter(Boolean).map(k=>pl.sessions[k]).filter(Boolean)) for(const e of S.ex||[]){if(seen.has(e[0])) continue; seen.add(e[0]); const h=history(e[0]); if(h.length<5) continue; n++;
    const b=x=>best(x.sets), l=h.slice(-5), down=b(l[4])<Math.max(b(l[0]),b(l[1]))*0.97; if(plateau(h)||down) bad++}
  return n>=4&&bad/n>=0.5?{n,bad}:null}
function migrate(d){const pl=d.plan; if(!pl||!pl.sessions) return d;
  // forgot to tap Finish: a past day with ticked sets for a real session counts as done
  {const td=today(); for(const [k,D] of Object.entries(d.days||{})){if(k>=td||!D||D.done||!D.session||!pl.sessions[D.session]||pl.sessions[D.session].kind==="run") continue;
    if(Object.values(D.sets||{}).some(a=>(a||[]).some(x=>x&&x.done))){D.done=true; D.sessionName=D.sessionName||pl.sessions[D.session].name}}}
  if(!pl.runV){ if(!pl.sessions.RUN) pl.sessions.RUN={name:"Run",kind:"run",ex:[]};
    const def=DEFAULT_PLANS[d.profile&&d.profile.id]; if(!pl.t&&def) pl.week=def.week.slice(); else if(!pl.week.includes("RUN")&&!pl.week[6]) pl.week[6]="RUN";
    pl.runV=1 }
  return d}
const LEVELS=["Fresh","Warming up","Getting after it","Regular","Committed","Dialled in","Strong","Seriously strong","Built","Beast"];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
const today=()=>iso(new Date());
const e1rm=(w,r)=>w*(1+(r||0)/30);
// Calves: only the weight is tracked (reps optional). No toggle; every other lift tracks reps.
const FAIL_DEFAULT=new Set(["calf","calf_machine","calf_lp"]);
const baseId=id=>{for(const [b,vs] of Object.entries(BACKUP)) if(vs.some(v=>v[0]===id)) return b; return id};
const isFail=id=>FAIL_DEFAULT.has(id)||FAIL_DEFAULT.has(baseId(id));
const fmt=(n,d=0)=>Number(n).toLocaleString(undefined,{maximumFractionDigits:d,minimumFractionDigits:d});
const fmtD=d=>new Date(d+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"});
const LS={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch(e){return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

let cfg=LS.get("gym.cfg",{}); let me=null; let db=null; let pick=null; let liftSel=null, liftRange="year";
// migrate single-user data from the first version
(()=>{const old=LS.get("gym.v1",null); if(old&&!LS.get("gym.v2.vihaan",null)){LS.set("gym.v2.vihaan",old)}})();
function blank(pid){return {days:{},plan:{...JSON.parse(JSON.stringify(DEFAULT_PLANS[pid])),t:0},names:{},profile:{id:pid}}}
function loadUser(pid){const d=LS.get("gym.v2."+pid,null)||blank(pid); if(!d.plan||!d.plan.sessions) d.plan={...JSON.parse(JSON.stringify(DEFAULT_PLANS[pid])),t:0}; d.names=d.names||{}; d.profile=d.profile||{id:pid}; d.days=d.days||{}; return migrate(d)}
function persist(){LS.set("gym.v2."+me.id,db); scheduleSync()}
const P=()=>db.plan;
let viewDay=null; const AD=()=>viewDay||today();
document.addEventListener("click",e=>{const r=e.target.closest("tr[data-open]"); if(!r) return; const d=r.dataset.open; $('nav button[data-v="today"]').click(); viewDay=d===today()?null:d; pick=null; renderToday(); setTimeout(()=>scrollTo(0,0),30)});
function day(d=AD()){return db.days[d]||(db.days[d]={sets:{}})}
function touch(d){day(d).t=Date.now()}
// iOS 26 bug: after the keyboard closes Safari can leave fixed bars (tab bar, rest timer) at the old keyboard line. Pin them to what's on screen.
(function pinBar(){const vv=window.visualViewport, R=document.documentElement;
  // The bottom bar is position:fixed. On iOS the layout viewport can sit a little off the visible screen, so the bar needs a steady
  // nudge to line up with the real bottom edge. That nudge is measured only when things are at rest (on load, after scrolling stops,
  // after the keyboard closes), never during a scroll, so the bar never moves while you scroll.
  const edit=()=>{const a=document.activeElement; return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
  let last=null, t=0;
  const gap=()=>{if(!vv) return 0; let b=Math.round(vv.offsetTop+vv.height-innerHeight); if(Math.abs(b)<2||Math.abs(b)>420) b=0; return b};
  const apply=()=>{R.classList.toggle("kb",edit()); if(edit()) return; const b=gap(); if(b!==last){last=b; R.style.setProperty("--vvb",b+"px")}};
  const settle=(ms=350)=>{clearTimeout(t); t=setTimeout(apply,ms)};
  addEventListener("scroll",()=>settle(),{passive:true}); if(vv) vv.addEventListener("resize",()=>settle());
  document.addEventListener("focusin",()=>R.classList.toggle("kb",edit()));
  document.addEventListener("focusout",()=>{settle(80); setTimeout(apply,400); setTimeout(apply,900)});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden) settle(200)});
  apply(); setTimeout(apply,500); setTimeout(apply,1500)})();
function watchNudge(){const D=day(); if(D.watchNudged||AD()!==today()) return; D.watchNudged=1; persist();
  setTimeout(()=>{const el=$("#resttimer"); if(!el) return; const tmp=el.hidden; if(tmp) el.hidden=false;
    const done=()=>{el.classList.remove("watch"); el.removeEventListener("click",done,true); if(tmp) setTimeout(()=>{if(!el.classList.contains("watch")&&tmp&&!rtEnd) el.hidden=true},450)};
    el.classList.add("watch"); el.addEventListener("click",done,true); clearTimeout(el._wh); el._wh=setTimeout(done,4200)},60)}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2400)}
// Exercise variants: same movement on different equipment. Each variant logs under its own id, so weights and progress stay separate.
const VARIANTS={conc_curl:[["conc_curl","Dumbbell"],["conc_curl_m","Machine",55]],pushdown:[["pushdown","Both arms"],["pushdown_cuff","Single arm",40,"Tricep pushdown (single-arm cuff)"],["dips","Dips",195,"Tricep dips machine"]],
  // [id, chip label, start weight, full name]. The first entry is the plan's own exercise; its chip says what kind it is
  lateral:[["lateral",""],["lateral_db","Dumbbell",null,"Dumbbell lateral raise"],["lateral_cable","Cable",null,"Cable lateral raise (each arm)"]]};
// the chips for an exercise: the plan's own version is labelled by what it is, and a duplicate of it (a dumbbell option when the plan's is already dumbbells) is left out
const varChips=(base,baseName)=>{const own=/machine/i.test(baseName)?"Machine":/cable/i.test(baseName)?"Cable":/dumbbell|\bdb\b|flies/i.test(baseName)?"Dumbbell":"Usual";
  return VARIANTS[base].map((v,i)=>i===0&&!v[1]?[v[0],own]:v).filter((v,i,a)=>i===0||v[1]!==a[0][1])};
const VAR_OF={}; for(const [base,vs] of Object.entries(VARIANTS)) for(const v of vs) VAR_OF[v[0]]=[base,v];
const varPick=base=>{const D=day(); const chosen=(D.var&&D.var[base])||((db.varPref||{})[base]); return VARIANTS[base].find(v=>v[0]===chosen)||VARIANTS[base][0]};
function asVariant(ex){const vs=VARIANTS[ex[0]]; if(!vs) return ex; const v=varPick(ex[0]); if(v[0]===ex[0]) return ex;
  const e=ex.slice(); e[0]=v[0]; e[1]=v[3]||ex[1].replace(/\s*\(each arm\)/,"")+` (${v[1].toLowerCase()})`; e[2]=v[2]??null; return e}
function nameOf(id){if(VAR_OF[id]&&VAR_OF[id][0]!==id) return VAR_OF[id][1][3]||nameOf(VAR_OF[id][0])+` (${VAR_OF[id][1][1].toLowerCase()})`;for(const s of Object.values(P().sessions)) for(const e of s.ex) if(e[0]===id) return e[1].replace(" (each arm)",""); return swapName(id)||db.names[id]||id}

/* ---------- backups: a different machine or lift when yours is taken ---------- */
// base exercise -> options [id, name, start lb]; the first one not already in today's session is used. Each backup keeps its own history and targets.
const BACKUP={cable_abduction:[["abductor","Abductor machine",null]],abductor:[["cable_abduction","Cable hip abduction (each leg)",null]],
  glute_kickback:[["glute_kick_m","Glute kickback machine",null]],adductor:[["cable_adduction","Cable hip adduction (each leg)",null]],
  wrist_curl:[["db_wrist_curl","DB wrist curl",null]],rev_wrist_curl:[["db_rev_wrist_curl","DB reverse wrist curl",null]],smith_press:[["chest_machine","Chest press machine",85],["db_bench","DB bench press",null]],chest_machine:[["smith_press","Smith chest press",145],["db_bench","DB bench press",null]],
 mts_row:[["seated_row","Seated cable row",90],["cable_row","Cable row",null]],seated_row:[["mts_row","MTS row",100],["cable_row","Cable row",null]],cable_row:[["seated_row","Seated cable row",90]],
 pulldown:[["lat_pulldown","Lat pulldown (cable)",null],["assist_pullup","Assisted pull-up",null]],pulldown_b:[["lat_pulldown","Lat pulldown (cable)",null],["assist_pullup","Assisted pull-up",null]],assist_pullup:[["pulldown","MTS pulldown",110]],
 db_ohp:[["ohp_machine","Shoulder press machine",80]],ohp_machine:[["db_ohp","DB shoulder press",60]],
 bench_curl:[["curl_machine","Bicep curl machine",100]],curl_machine:[["bench_curl","Bicep bench curl",35]],preacher:[["curl_machine","Bicep curl machine",100]],
 pushdown:[["overhead_ext","Overhead cable tricep extension",40],["dips","Tricep dips machine",195]],overhead_ext:[["dips","Tricep dips machine",195],["pushdown","Tricep pushdown",120]],dips:[["pushdown","Tricep pushdown",120]],
 rev_pec:[["face_pull","Face pull",null]],face_pull:[["rev_pec","Reverse pec deck",null]],pec_fly:[["cable_fly","Cable fly",null]],lateral:[["db_lateral","DB lateral raise",null]],
 leg_press:[["smith_squat","Smith squat",null]],smith_squat:[["leg_press","Leg press",260],["hack_squat","Hack squat",null]],rdl:[["back_ext","Back extension",140]],back_ext:[["rdl","DB Romanian deadlift",null]],
 leg_ext:[["split_squat","DB split squat",null]],leg_curl:[["rdl","DB Romanian deadlift",null]],calf:[["calf_machine","Calf machine",null],["calf_lp","Calf press on the leg press",null]],cable_crunch:[["crunch_machine","Ab crunch machine",null]],hip_thrust:[["smith_hip_thrust","Smith machine hip thrust",null],["glute_kickback","Cable glute kickback (each leg)",null]]};
const BK_NAME={}; for(const vs of Object.values(BACKUP)) for(const v of vs) BK_NAME[v[0]]=v[1];
// swaps per exercise: your own list from Settings (plan.swaps[id]) if you've edited it, otherwise the built-in one
const swapsOf=id=>{const own=P()&&P().swaps&&P().swaps[id]; return own||BACKUP[id]||[]};
const swapName=id=>{const sw=P()&&P().swaps; if(sw) for(const vs of Object.values(sw)) for(const v of vs) if(v[0]===id) return v[1]; return BK_NAME[id]};
const BK_HOW={db_bench:["dumbbell bench press form","Dumbbells over mid-chest, shoulder blades back.","Lower to the sides of your chest.","Press up and slightly in."],lat_pulldown:"pulldown",db_lateral:["dumbbell lateral raise form","Slight bend in the elbows, lead with them.","Raise to shoulder height, no higher.","Lower slowly, no swinging."],
 cable_fly:["cable chest fly form","Step forward with a slight forward lean.","Bring the handles together in an arc and squeeze.","Open back to a stretch slowly."],split_squat:["dumbbell split squat form","Long stance, torso upright.","Drop the back knee toward the floor.","Drive up through the front heel."],
 calf_lp:["calf press on leg press form","Balls of your feet on the bottom edge of the platform.","Full stretch, then press as high as you can.","Keep your knees soft but still."],crunch_machine:["ab crunch machine form","Hold the handles, round your spine down.","Squeeze your abs, don't pull with your arms.","Return slowly."]};
for(const [k,v] of Object.entries(BK_HOW)) if(!HOWTO[k]) HOWTO[k]=typeof v==="string"?HOWTO[v]:v;
function bkPick(ex0){const D=day(), ch=D.bk&&D.bk[ex0[0]]; if(!ch) return null; return swapsOf(ex0[0]).find(v=>v[0]===ch)||null}
function bkOptions(ex0,S){const D=day(), used=new Set(S.ex.map(e=>e[0])); for(const [b,v] of Object.entries(D.bk||{})) if(b!==ex0[0]) used.add(v); return swapsOf(ex0[0]).filter(v=>!used.has(v[0]))} // never offer an exercise already on today's list, or already swapped in elsewhere
// the exercise as it'll be done today: a chosen backup first, otherwise the dumbbell/machine variant
function exFor(ex0){const b=bkPick(ex0); if(!b) return asVariant(ex0); const e=ex0.slice(); e[0]=b[0]; e[1]=b[1]; e[2]=b[2]??null; e[6]=null; return e}

/* ---------- history ---------- */
const sortedDays=()=>Object.keys(db.days).sort();
function history(id,before){return sortedDays().filter(d=>(!before||d<before)&&db.days[d].sets&&db.days[d].sets[id]&&!db.days[d].vg).map(d=>({date:d,sets:db.days[d].sets[id].filter(s=>s&&s.done&&s.w>0&&(s.r>0||s.fail))})).filter(h=>h.sets.length)}
const best=sets=>Math.max(...sets.map(s=>e1rm(s.w,s.r))), realBest=(id,sets)=>Math.max(...sets.map(s=>e1rm(realW(id,s.w),s.r)));
// What the stack number means in real load. Double pulley (face pull, single-arm cuff pushdown): the handle carries half.
// Iso-lateral machines (Hammer Strength MTS row/pulldown, the shoulder press machine): one stack per arm, logged per arm, both arms
// pushed together, so the load is double. Logging and weight suggestions stay on the stack number.
// Plate-loaded chest press (Life Fitness): logged as the plates on one side, so the load is both sides plus the arms' own starting
// resistance (15 lb).
const PULLEY={face_pull:.5,pushdown_cuff:.5,ohp_machine:2,chest_machine:2}, SLED={chest_machine:15},
  loadX=id=>PULLEY[id]||(/\bmts\b/i.test(nameOf(id)||"")?2:1), realW=(id,w)=>w>0?w*loadX(id)+(SLED[id]||0):w;
// how much to add when you earn it: dumbbells and light stacks go up 5 lb, heavier machines and the Smith 10 lb
function stepOf(id,w){const n=(nameOf(id)||"").toLowerCase(); if(/\bdb\b|dumbbell|concentration|split squat/.test(n)||/^db_|conc_curl|rdl/.test(id)) return 5; if(/smith/.test(n)) return 10; return 5} // Matrix machines at Planet Fitness have a 5 lb add-on, so machines always go up 5
// reps the last set needs before going up: 8, or the bottom of the range if that's higher (e.g. 10 on a 10–15 calf raise);
// light dumbbells (15 lb and under) need 3 more, since a 5 lb jump there is huge
function upReps(ex,w){const lo=+ex[4]||8, hi=+ex[5]||12; let n=Math.min(hi,Math.max(8,lo)); if(w>0&&w<=15) n=Math.min(n+3,hi+3); return n}
// A lift has plateaued after N sessions in a row that don't beat the one before them: not a heavier top weight,
// and not more reps at that weight (total reps across sets counts). N follows your strength class, because
// beginners should improve every workout and advanced lifters move over weeks.
const STALL_BY_CLASS={Unranked:2,Rookie:2,Novice:3,Intermediate:5,Advanced:6,Elite:7,Legend:7}; // sessions with no progress before a lift counts as stalled; grows with your class
let stallMemo={t:0,who:null,n:3};
function stallN(){if(me&&stallMemo.who===me.id&&Date.now()-stallMemo.t<3000) return stallMemo.n; let n=3; try{n=(P()&&+P().stallN)||STALL_BY_CLASS[strengthClass().name]||3}catch(e){} /* plan.stallN overrides the class default */ stallMemo={t:Date.now(),who:me&&me.id,n}; return n}
function plateau(h){const PLATEAU_N=stallN()+1; if(h.length<PLATEAU_N) return false; const l=h.slice(-PLATEAU_N);
  const top=x=>Math.max(...x.sets.map(s=>s.w||0)), reps=(x,w)=>x.sets.filter(s=>s.w===w).reduce((a,s)=>a+(s.r||0),0);
  let bw=top(l[0]), br=reps(l[0],bw); if(!(bw>0)) return false;
  // a lighter session means you dropped to rebuild (or swapped machines): the count restarts from there
  for(const x of l.slice(1)){const w=top(x), r=reps(x,w); if(w>bw||(w===bw&&r>br)||w<bw) return false}
  return true}
function suggestion(ex,date){const [id,,start,nsets0,,hi]=ex; const nsets=rampSets(nsets0); const h=history(id,date).filter(x=>!(db.days[x.date]&&db.days[x.date].cl)&&!inDeload(x.date)); const last=h[h.length-1];
  const cm=cycMode(date||AD()); if(cm){const base=last?Math.max(...last.sets.map(s=>s.w)):start; if(base>0){const f=cm==="light"?.9:.95; return {w:Math.max(2.5,Math.round(base*f/2.5)*2.5),kind:"cycle",base,last}}}
  if(inDeload(date||AD())){const base=last?Math.max(...last.sets.map(s=>s.w)):start; if(base>0) return {w:Math.max(2.5,Math.round(base*.9/2.5)*2.5),kind:"deload",base,last}}
  if(!last) return {w:start,kind:start?"start":"new"};
  if(isFail(id)){const lw=Math.max(...last.sets.map(s=>s.w)), prev=h[h.length-2], pw=prev?Math.max(...prev.sets.map(s=>s.w)):null, step=lw<=40?2.5:5;
    return last.sets.length>=nsets?{w:lw+step,kind:"failup",last}:{w:lw,kind:"failsame",last}} // a full session to failure at a weight → go up
  const lw=Math.max(...last.sets.map(s=>s.w)); const top=last.sets.filter(s=>s.w===lw);
  const light=lw>0&&lw<=15, need=upReps(ex,lw);
  // go up once the LAST set at that weight reaches the target (sets go to failure, so the last one is the hardest). Once is enough.
  const hit=x=>{const t=x.sets.filter(s=>s.w===lw); return t.length>=2&&t.length===x.sets.length&&t[t.length-1].r>=need};
  const hits=hit(last)?1:0;
  if(hits) return {w:lw+stepOf(id,lw),from:lw,need,kind:"up",last,h};
  // Plateau: stallN sessions in a row with no gain in weight or reps (class default, or plan.stallN) → drop ~10% and build back up
  if(plateau(h)&&lw>0) return {w:Math.max(2.5,Math.round(lw*0.9/2.5)*2.5),kind:"stall",last};
  return {w:lw,kind:"same",last,light,need,hits,h}}
/* Predicted reps for each set. Same weight: last time's reps plus your recent gain per session (1–2), capped at the top of the range.
   New weight (up, deload, cycle, plateau drop): Epley 1-rep max from last session, reps at the new weight,
   and later sets drop by as much as they dropped last time. It's ghost text in the reps box: you type what you actually did. */
function estReps(ex,sg,i){const [id,,,,lo,hi]=ex; if(isFail(id)||!sg||!sg.last||!(sg.w>0)) return null;
  const L=sg.last.sets.filter(x=>x.r>0&&x.w>0); if(!L.length) return null; const lw=Math.max(...L.map(x=>x.w)), at=L.filter(x=>x.w===lw), ri=(at[i]||at[at.length-1]).r;
  if(sg.w===lw){const H=(sg.h||[]).slice(-4).map(x=>{const t=x.sets.filter(y=>y.w===lw&&y.r>0); return t.length?t.reduce((a,y)=>a+y.r,0)/t.length:null}).filter(v=>v!=null);
    const g=H.length>=2?Math.max(1,Math.min(2,Math.round((H[H.length-1]-H[0])/(H.length-1)))):1; return Math.max(1,Math.min(hi,ri+g))}
  const e1=Math.max(...L.map(x=>x.w*(1+x.r/30))), r0=Math.round(30*(e1/sg.w-1)), drop=Math.max(0,at[0].r-ri);
  return Math.max(1,Math.min(hi+(sg.w<lw?0:2),r0-drop))}

/* ---------- runs ---------- */
const runDays=()=>sortedDays().filter(d=>db.days[d].run&&db.days[d].done);
function runStep(before){return Math.min(RP().length-1,sortedDays().filter(d=>(!before||d<before)&&db.days[d].run&&db.days[d].done&&db.days[d].run.feel!=="hard").length)}
/* ---------- cardio fitness: estimated VO2 max from your runs (Daniels' VDOT formula) ----------
   For run/walk days, the walking minutes are taken out first (walking at ~6 km/h), so walk breaks don't drag it down.
   Needs a distance and time on the run. It's an estimate from pace, so it moves with how hard you ran too: watch the trend. */
const vdotOf=(m,minutes)=>{const v=m/minutes; const vo2=-4.6+0.182258*v+0.000104*v*v; const pct=0.8+0.1894393*Math.exp(-0.012778*minutes)+0.2989558*Math.exp(-0.1932605*minutes); return vo2/pct};
function runVO2(D){const r=D&&D.run; if(!r||!(r.km>0)||!(r.min>0)) return null; let km=r.km, min=r.min;
  const st=r.step!=null?RP()[r.step]:null;
  // run-walk days: take off the warm-up, walk breaks and cool-down at their treadmill speeds, which leaves your running speed.
  // New runners work at about 85% of max in run-walk intervals, so VO2 max = the oxygen cost of that speed and incline (ACSM) / 0.85; this keeps predicted 5K times realistic.
  if(st&&st.runMin){const S=runSpeeds(), walkMin=Math.max(0,min-st.runMin), warm=Math.min(5,walkMin), cool=Math.min(5,walkMin-warm), mid=walkMin-warm-cool;
    const runKm=km-(warm*S.warm+mid*S.walk+cool*S.cool)/60; if(runKm<0.3) return null;
    const v=runKm*1000/st.runMin, vo2=(0.2*v+0.9*v*(S.runInc/100)+3.5)/0.85; return vo2>20&&vo2<80?Math.round(vo2*10)/10:null}
  if(km<0.4||min<4) return null; const v=vdotOf(km*1000,min); return v>15&&v<85?Math.round(v*10)/10:null}
// time for a distance at a given VDOT (bisection on the same formula)
function predictMin(vdot,m){let lo=5,hi=240; for(let i=0;i<40;i++){const mid=(lo+hi)/2; if(vdotOf(m,mid)>vdot) lo=mid; else hi=mid} return (lo+hi)/2}
const hms=min=>{const s=Math.round(min*60); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`};
// rough fitness bands for 20–39 year olds (ACSM-style), by sex
const VO2_BANDS={m:[[0,"Building"],[36,"Fair"],[42,"Good"],[48,"Very good"],[54,"Excellent"]],f:[[0,"Building"],[31,"Fair"],[36,"Good"],[41,"Very good"],[47,"Excellent"]]};
const vo2Band=v=>{const B=VO2_BANDS[me&&me.avatar==="f"?"f":"m"]; let i=0; while(i<B.length-1&&v>=B[i+1][0]) i++; return {name:B[i][1],next:B[i+1]?B[i+1]:null}};
function cardioSeries(){return runDays().map(d=>({d,v:runVO2(db.days[d])})).filter(p=>p.v)}
// your current score = the middle of your last 3 runs: one run done at a different pace or interval length can't swing it
function cardioNow(S){const t=S.slice(-3).map(p=>p.v).sort((a,b)=>a-b); return t.length===2?Math.round((t[0]+t[1])/2*10)/10:t[Math.floor(t.length/2)]}
const BAND_C=["#e5482f","#f0a32c","#d4c63a","#3fae7a","#2fb4b0"];
function renderCardio(){const el=$("#cardio"); if(!el) return; const S=cardioSeries(), B=VO2_BANDS[me&&me.avatar==="f"?"f":"m"];
  const head=`<div class="ch"><h3>Cardio</h3><span class="sp"></span><span class="mute small">estimated VO2 max</span></div>`;
  if(!S.length){el.innerHTML=head+`<div class="empty"><svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="var(--steel)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4a2 2 0 1 0 0-.1M7 21l3-6 3 2v5M10 15l1-5 4 3 3-1M6 12l3-3 3 1"/></svg><div>Log a run with its <b style="color:var(--ink)">distance and time</b> and your cardio score shows up here, with predicted 5K and 10K times.</div></div>`; return}
  const last={d:S[S.length-1].d,v:cardioNow(S)}, first=S[0], best=Math.max(...S.map(p=>p.v)); let bi=0; while(bi<B.length-1&&last.v>=B[bi+1][0]) bi++;
  const bc=BAND_C[bi], nxt=B[bi+1], lo0=bi?B[bi][0]:Math.min(B[1][0]-8,Math.floor(last.v)-1), pct=nxt?Math.max(4,Math.min(100,(last.v-lo0)/(nxt[0]-lo0)*100)):100;
  // gauge: a half ring split into the bands, with a marker at your score
  const gmin=B[1][0]-10, gmax=B[B.length-1][0]+8, ang=v=>Math.PI*(1-(Math.max(gmin,Math.min(gmax,v))-gmin)/(gmax-gmin)), R=62, cx=75, cy=80;
  const pt=(v,r=R)=>[cx+r*Math.cos(ang(v)),cy-r*Math.sin(ang(v))];
  const seg=B.map((b,i)=>{const a0=i?b[0]:gmin, a1=B[i+1]?B[i+1][0]:gmax; const [x0,y0]=pt(a0),[x1,y1]=pt(a1); return `<path d="M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}" stroke="${BAND_C[i]}" stroke-width="10" fill="none" opacity="${i===bi?1:.28}"/>`}).join("");
  const [mx,my]=pt(last.v);
  const k5=predictMin(last.v,5000), k10=predictMin(last.v,10000), d=S.length>1?last.v-first.v:null;
  // trend: area chart with the band lines behind it
  const W=340,H=110,pl=4,pr=4,pt0=10,pb=18, vs=S.map(p=>p.v), lo=Math.floor(Math.min(...vs)-2), hi=Math.ceil(Math.max(...vs)+2);
  const X=i=>S.length<2?W/2:pl+i*(W-pl-pr)/(S.length-1), Y=v=>pt0+(1-(v-lo)/(hi-lo))*(H-pt0-pb);
  const line=S.map((p,i)=>`${i?"L":"M"}${X(i).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ");
  const bandLines=B.slice(1).filter(b=>b[0]>lo&&b[0]<hi).map(b=>`<line x1="0" x2="${W}" y1="${Y(b[0])}" y2="${Y(b[0])}" stroke="var(--line)" stroke-dasharray="3 5"/><text x="${W-2}" y="${Y(b[0])-3}" text-anchor="end" font-size="10" fill="var(--mute)">${b[1]}</text>`).join("");
  el.style.setProperty("--bc",bc);
  el.innerHTML=head+`<div class="gz"><div class="gauge"><svg viewBox="0 0 150 92">${seg}<circle cx="${mx}" cy="${my}" r="8" fill="var(--card)" stroke="${bc}" stroke-width="4"/></svg><div class="v">${fmt(last.v,1)}</div><div class="u">ml/kg/min</div></div>
     <div><span class="band"><i></i>${B[bi][1]}</span>${nxt?`<div class="nx">${fmt(nxt[0]-last.v,1)} to <b style="color:var(--ink)">${nxt[1]}</b></div><div class="nb"><i style="width:${pct}%"></i></div>`:`<div class="nx">Top band. Keep it there.</div>`}</div></div>
   <div class="tiles"><div class="tile"><b>${hms(k5)}</b><span>5K predicted</span></div><div class="tile"><b>${hms(k10)}</b><span>10K predicted</span></div><div class="tile"><b style="color:${d==null?"inherit":d>=0?"var(--green,#3fae7a)":"var(--red)"}">${d==null?"—":`${d>=0?"+":""}${fmt(d,1)}`}</b><span>since first run</span></div></div>
   ${S.length>1?`<div class="tr"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bc}" stop-opacity=".35"/><stop offset="1" stop-color="${bc}" stop-opacity="0"/></linearGradient></defs>${bandLines}
     <path d="${line} L${X(S.length-1)},${H-pb} L${X(0)},${H-pb} Z" fill="url(#cg)"/><path d="${line}" fill="none" stroke="${bc}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
     <circle cx="${X(S.length-1)}" cy="${Y(last.v)}" r="4.5" fill="${bc}"/><text x="2" y="${H-4}" font-size="10" fill="var(--mute)">${fmtD(first.d)}</text><text x="${W-2}" y="${H-4}" text-anchor="end" font-size="10" fill="var(--mute)">${fmtD(last.d)}</text></svg></div>`:""}
   <p class="foot">Middle of your last 3 runs · latest ${fmt(S[S.length-1].v,1)} · best ${fmt(best,1)}</p>`}
const pace=(km,min)=>{if(!(km>0&&min>0)) return "—"; const m=SPU()==="mph", s=Math.round(min*60/(m?km/1.609344:km)); return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}/${m?"mi":"km"}`};
const dist=km=>SPU()==="mph"?`${fmt(km/1.609344,2)} mi`:`${fmt(km,1)} km`;
function renderRun(box,D){const step=D.run&&D.done?D.run.step:runStep(AD()); const R0=RP()[step]; const r=D.run||{};
  const segs=runSegs(R0), live=rnI>=0;
  box.innerHTML=`<div class="tip new" style="margin:0 0 10px">${R0.wk?esc(R0.wk)+" · ":""}${(()=>{const ph=RP().filter(x=>x.goal===R0.goal), i=ph.indexOf(R0)+1; return `Run ${i} of ${ph.length} to your ${R0.goal}`})()}</div>
   <h2 style="margin-bottom:2px">${esc(R0.t)}</h2><p class="mute small" style="margin:0 0 8px">${R0.min?`About ${R0.min} min with the walks`:esc(R0.d)}</p>
   <details class="ropts" style="margin:0 0 10px"${rnOpen?" open":""}><summary class="mute small" style="cursor:pointer">Options</summary>
    <div class="row" style="flex-wrap:wrap;gap:6px;margin:8px 0 6px"><span class="chips" style="display:inline-flex;gap:4px">${["kmh","mph"].map(u=>`<button class="chip${SPU()===u?" on":""}" data-spu="${u}" style="min-height:28px;padding:2px 12px;font-size:12px">${u==="kmh"?"km/h":"mph"}</button>`).join("")}</span><span class="chips" style="display:inline-flex;gap:4px">${[["voice","Voice"],["beep","Beeps only"]].map(([u,l])=>`<button class="chip${RVOICE()===u?" on":""}" data-rvoice="${u}" style="min-height:28px;padding:2px 12px;font-size:12px">${l}</button>`).join("")}</span></div>
    <p class="mute small" style="margin:0 0 4px">Tap any step to jump to it. Can't talk in short sentences? Slow down a notch.</p></details>
   <div id="rn-now" class="done-banner" style="position:sticky;top:8px;z-index:2;display:${live?"block":"none"};background:var(--steel2);color:var(--steel);text-align:left"></div>
   <div class="st-list" style="margin-bottom:10px">${segs.map((g,i)=>`<div class="st-row${i===rnI?" on":""}${live&&i<rnI?" past":""}" data-rn="${i}" style="cursor:pointer"><span class="st-n">${g[0]==="Run"?"🏃":"🚶"}</span><div class="sp"><b>${g[2]}</b><span class="mute small">${g[3]}</span></div><span class="st-t">${g[1]?mmss(g[1]):"—"}</span></div>`).join("")}</div>
   ${D.done&&D.run?"":`<button class="${live?"ghost":"primary"}" id="rn-go" style="width:100%;margin:0 0 12px">${live?"Stop guide":"Start guided run"}</button>`}
   <div class="sets" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><span class="lab">Distance (${SPU()==="mph"?"mi":"km"})</span><span class="lab">Time (min)</span>
    <input id="run-km" type="number" inputmode="decimal" step="0.1" value="${(()=>{const k=r.km??R0.km; return k==null?"":SPU()==="mph"?(r.mi??Math.round(k/1.609344*100)/100):k})()}" aria-label="Distance">
    <input id="run-min" type="number" inputmode="decimal" step="0.5" value="${r.min??""}" aria-label="Time in minutes"></div>
   <div class="lab" style="margin-top:12px;font-size:12px;color:var(--mute)">How did it feel?</div>
   <div class="chips" style="margin-top:6px">${["easy","good","hard"].map(f=>`<button class="chip${r.feel===f?" on":""}" data-feel="${f}">${f[0].toUpperCase()+f.slice(1)}</button>`).join("")}</div>
   <p class="mute small" style="margin:8px 0 0">"Hard" repeats this run next time instead of moving on.</p>
   ${D.done&&D.run?`<div class="done-banner"><button class="ghost" id="reopen" style="min-height:32px;float:right;font-size:13px">Edit</button>Run logged. ${r.km?dist(r.km):""}${r.km&&r.min?` · ${pace(r.km,r.min)}`:""}</div>`:`<button class="primary" id="finish-run" style="width:100%;margin-top:14px">Finish run</button>`}`}
function finishRun(){stopRest(); rnStopTimer(); setTimeout(()=>confetti(1),50); const D=day(); const dv=parseFloat($("#run-km").value), mi=SPU()==="mph"&&dv>0?dv:null, km=mi?Math.round(mi*1.609344*100)/100:dv, min=parseFloat($("#run-min").value); const feel=(D.run&&D.run.feel)||null;
  if(!feel){toast("Pick how it felt first");return} const before=growth();
  D.run={km:km>0?km:null,...(mi?{mi}:{}),min:min>0?min:null,feel,step:runStep(AD())}; D.session=curSession().c; D.sessionName="Run"; D.done=true; touch(AD()); persist();
  const after=growth(); renderToday(true); celebrate(); toast(after.level>before.level?`Level up! You're level ${after.level}`:feel==="hard"?"Logged. Same run next time":"Run logged. Next one steps up")}

/* ---------- guided run: warm-up walk, intervals, cool-down walk ---------- */
// Treadmill speed and incline: beginner start (easy = you can still talk), progressed by how past runs felt
function runSpeeds(){const f=me&&me.avatar==="f"; let E=0,H=0,N=0;
  for(const d of sortedDays()){const r=db.days[d].run; if(r&&db.days[d].done){N++; if(r.feel==="easy") E++; if(r.feel==="hard") H++}}
  // "Easy" alternates: odd ones add speed, even ones add incline. "Hard" takes a step off both. Incline caps at 3% and stays the same all workout.
  const r1=x=>Math.round(x*10)/10, sp=Math.max(-1.5,Math.min(2.5,.3*Math.ceil(E/2)-.3*H));
  const g=P()&&P().runBridge; return {run:r1((g?7:f?7.5:8.5)+sp),walk:r1((g?5:f?5.3:5.8)+sp/3),warm:f?5:5.5,cool:f?4.5:5,
    runInc:Math.max(1,Math.min(3,1+.5*Math.floor(E/2)-.5*H)),walkInc:Math.max(1,Math.min(4,2+Math.floor(N/2)-H))}}
const mph=k=>(k/1.609).toFixed(1);
const RVOICE=()=>{try{return localStorage.getItem("gym.rvoice")||"voice"}catch(e){return "voice"}};
const SPU=()=>{try{return localStorage.getItem("gym.spu")||"kmh"}catch(e){return "kmh"}};
const spd=(k,inc)=>`${SPU()==="mph"?mph(k)+" mph":k+" km/h"} · ${inc}% incline`;
// One incline for the whole workout (set it once in the warm-up); only the speed changes between run and walk
function runSegs(st){const S=runSpeeds(), inc=S.runInc, out=[["Walk",300,"Warm-up: brisk walk",spd(S.warm,inc)]];
  if(st.iv) st.iv.forEach((m,i)=>out.push(i%2?["Walk",m*60,"Walk",spd(S.walk,inc)]:["Run",m*60,"Run",spd(S.run,inc)]));
  else out.push(["Run",0,`Run ${st.km?st.km+" km":""} at an easy pace`,spd(S.run,inc)]);
  out.push(["Walk",300,"Cool-down: walk",spd(S.cool,0)]); return out}
let rnOpen=false, rnT=null, rnI=-1, rnEnd=0, rnStart=0, rnLock=null, rnAC=null;
function rnCue(kind,secs,sp){try{if(navigator.audioSession) navigator.audioSession.type="ambient"}catch(e){}  // mix with Netflix etc. instead of pausing it
  try{rnAC=rnAC||new (window.AudioContext||window.webkitAudioContext)(); const t=rnAC.currentTime;
   for(let k=0;k<(kind==="Run"?2:1);k++){const o=rnAC.createOscillator(), g=rnAC.createGain(); o.frequency.value=kind==="Run"?880:520; g.gain.setValueAtTime(.25,t+k*.25); g.gain.exponentialRampToValueAtTime(.001,t+k*.25+.2); o.connect(g).connect(rnAC.destination); o.start(t+k*.25); o.stop(t+k*.25+.22)}}catch(e){}
  if(RVOICE()==="beep") return;
  try{const m=Math.round(secs/60*2)/2; speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance((secs?`${kind} for ${m===1?"1 minute":String(m).replace(".5"," and a half")+" minutes"}`:`${kind}`)+(sp?`. Speed ${sp.split(" · ")[0].replace("km/h","kilometres an hour").replace("mph","miles an hour")}`:"")))}catch(e){}
  try{navigator.vibrate&&navigator.vibrate(kind==="Run"?[150,80,150]:200)}catch(e){}}
/* Run pop-ups: on Start the switch times go to push/<id>.json; a GitHub job sends each one as a notification,
   so the cues show over Netflix etc. even with the app closed. Needs the app on the home screen and notifications allowed. */
const PUSH_KEY="BAVigSfO2Ji1rsaF01n7UvcHkPsW2MIGQjXOyO4sISKMLPoulXIT8Eh2bExf9pPlixZmSFjO0VhhLCLhbWK0ZmU";
const u8=b=>{const s=atob((b+"=".repeat((4-b.length%4)%4)).replace(/-/g,"+").replace(/_/g,"/")); return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function pushWrite(fn,file){if(!cfg||!cfg.token) return; const path=`push/${file||me.id}.json`;
  for(let k=0;k<6;k++){if(k) await new Promise(r=>setTimeout(r,300+Math.random()*900*k)); let sha=null,cur={subs:[]}; try{const r=await fetch(api(path),{headers:HDR(),cache:"no-store"}); if(r.ok){const j=await r.json(); sha=j.sha; cur=JSON.parse(b64d(j.content))}}catch(e){}
    const next=fn(cur); const p=await fetch(api(path),{method:"PUT",headers:HDR(),body:JSON.stringify({message:`${me.id}: run pop-ups`,content:b64e(JSON.stringify({...next,t:Date.now()},null,1)),...(sha?{sha}:{})})});
    if(p.ok) return true; if(p.status!==409&&p.status!==422) return false} return false}
// Standby: opening a run day starts the GitHub job early (it takes a minute or two to spin up), so it's already
// waiting when you tap Start. Start only writes push/<id>-run.json, which the waiting job checks every few seconds.
const SBY=()=>{try{return +localStorage.getItem("gym.sby."+me.id)||0}catch(e){return 0}};
async function pushStandby(sj){if(!sj&&Date.now()-SBY()<45*60e3) return;
  const ok=await pushWrite(cur=>({subs:sj?[sj,...(cur.subs||[]).filter(x=>x.endpoint!==sj.endpoint)].slice(0,4):(cur.subs||[]),standby:Date.now()}));
  if(ok) try{localStorage.setItem("gym.sby."+me.id,Date.now())}catch(e){} return ok}
function pushReady(){try{if(rnI<0&&window.Notification&&Notification.permission==="granted"&&window.PushManager) pushStandby().catch(()=>{})}catch(e){}}
function pushArm(segs,t0){
  if(!("Notification" in window)||!("serviceWorker" in navigator)||!window.PushManager){toast("Pop-ups need the app added to your home screen"); return}
  const ask=Notification.permission==="default"?Notification.requestPermission():Promise.resolve(Notification.permission); // asked inside the Start tap
  ask.then(async perm=>{if(perm!=="granted") return;
    const reg=await navigator.serviceWorker.ready; let sub=await reg.pushManager.getSubscription(), fresh=false;
    if(!sub){sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(PUSH_KEY)}); fresh=true}
    const out=[]; let at=t0;
    for(let i=0;i<segs.length;i++){const g=segs[i]; if(!g[1]) break; /* open-ended run: no more timed switches */ at+=g[1]*1000;
      const n=segs[i+1]; out.push(n?{at,title:`${n[2]}${n[1]?" · "+(n[1]>=60?Math.round(n[1]/30)/2+" min":n[1]+" s"):""}`,body:n[3]}:{at,title:"Done. Great run 🎉",body:"Log the distance and how it felt"})}
    await pushWrite(()=>({run:{id:t0,segs:out}}),me.id+"-run");
    if(fresh||Date.now()-SBY()>45*60e3) await pushStandby(sub.toJSON()) // no job waiting yet: start one now (slower the first time)
  }).catch(()=>{})}
const pushStop=()=>{pushWrite(()=>({run:null}),me.id+"-run").catch(()=>{})};
function rnGo(){watchNudge(); const box=$("#run-body")||document; const st=RP()[runStep(AD())], segs=runSegs(st);
  if(rnI>=0){rnStopTimer(); pushStop(); renderToday(); return}
  rnI=0; rnStart=Date.now(); rnEnd=Date.now()+segs[0][1]*1000; rnCue("Walk",segs[0][1],segs[0][3]); pushArm(segs,rnStart);
  try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>rnLock=l).catch(()=>{})}catch(e){}
  rnT=setInterval(rnTick,500); renderToday(); rnTick()}
function rnStopTimer(){clearInterval(rnT); rnT=null; rnI=-1; try{rnLock&&rnLock.release()}catch(e){} rnLock=null}
function rnTick(){const st=RP()[runStep(AD())], segs=runSegs(st); if(rnI<0) return; let left=Math.round((rnEnd-Date.now())/1000);
  const g=segs[rnI];
  while(segs[rnI][1]&&left<=0&&rnI+1<segs.length&&segs[rnI+1][1]&&rnEnd+segs[rnI+1][1]*1000<=Date.now()){rnEnd+=segs[rnI+1][1]*1000; rnI++; left=Math.round((rnEnd-Date.now())/1000)} // skip what passed while the app was in the background
  if(segs[rnI][1]&&left<=0){rnI++; if(rnI>=segs.length){const mins=Math.round((Date.now()-rnStart)/30000)/2; rnStopTimer(); if(RVOICE()!=="beep") try{speechSynthesis.speak(new SpeechSynthesisUtterance("Done. Great run."))}catch(x){} else rnCue("Walk",0,"");
      renderToday(); const m=$("#run-min"); if(m&&!m.value) m.value=mins; toast("Run done. Add the distance and how it felt"); return}
    const n=segs[rnI]; rnEnd+=n[1]*1000; left=Math.round((rnEnd-Date.now())/1000); if(!document.hidden) rnCue(n[0],n[1],n[3])}
  const el=$("#rn-now"); if(!el) return; const cur=segs[rnI], el2=$$("[data-rn]");
  el.style.display="block"; el.innerHTML=`<div class="small">${rnI+1} of ${segs.length}</div><div style="font-size:24px;font-weight:800;font-variant-numeric:tabular-nums">${esc(cur[2])} · ${cur[1]?mmss(Math.max(0,left)):"until done"}</div><div class="small">${cur[3]}</div>${cur[1]?"":`<button class="ghost" data-rnnext style="margin-top:6px;min-height:32px">Finished running → cool-down</button>`}`;
  el2.forEach(r=>{const i=+r.dataset.rn; r.classList.toggle("on",i===rnI); r.classList.toggle("past",i<rnI)})}
document.addEventListener("click",e=>{if(e.target.closest("#rn-go")) rnGo();
  const jr=e.target.closest("[data-rn]"); if(jr&&!(day().done&&day().run)){const segs=runSegs(RP()[runStep(AD())]), i=+jr.dataset.rn;
    if(rnI<0){rnStart=Date.now(); rnT=setInterval(rnTick,500); try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>rnLock=l).catch(()=>{})}catch(x){}}
    rnI=i; rnEnd=Date.now()+segs[i][1]*1000; rnCue(segs[i][0],segs[i][1],segs[i][3]); pushArm(segs.slice(i),Date.now()); renderToday(); rnTick()} // jumping to an interval re-times the pop-ups from here
  if(e.target.closest("[data-rvoice],[data-spu]")) rnOpen=true;
  const rv=e.target.closest("[data-rvoice]"); if(rv){try{localStorage.setItem("gym.rvoice",rv.dataset.rvoice)}catch(x){} renderToday(); if(rnI>=0) rnTick()}
  const su=e.target.closest("[data-spu]"); if(su){try{localStorage.setItem("gym.spu",su.dataset.spu)}catch(x){} renderToday(); if(rnI>=0) rnTick()}
  if(e.target.closest("[data-rnnext]")){rnI++; const n=runSegs(RP()[runStep(AD())])[rnI]; rnEnd=Date.now()+n[1]*1000; rnCue(n[0],n[1],n[3]); if(window.Notification&&Notification.permission==="granted") pushArm(runSegs(RP()[runStep(AD())]).slice(rnI),Date.now()); rnTick()}});
document.addEventListener("visibilitychange",()=>{if(rnI>=0&&document.visibilityState==="visible"){try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>rnLock=l).catch(()=>{})}catch(e){} rnTick()}});

/* ---------- rest-day stretching ---------- */
const SL=()=>(P().stretch&&P().stretch.length?P().stretch:STRETCH);
let stT=null, stI=-1, stLeft=0, stEnd=0;
const mmss=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
function renderStretch(box,D){const tot=SL().reduce((a,x)=>a+x[1],0); const done=D.stretch;
  box.innerHTML=`<h2 style="margin-bottom:2px">Rest day: stretch &amp; yoga</h2><p class="mute" style="margin:0 0 8px">~${Math.round(tot/60)} min, easy, never into pain</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px">${STRETCH_VIDEOS.map(v=>`<a class="chip" href="${v.url}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none">▶ ${v.label}</a>`).join("")}</div>
   <div id="st-now" class="done-banner" style="position:sticky;top:8px;z-index:2;display:${stI>=0?"block":"none"};background:var(--steel2);color:var(--steel);text-align:left"></div>
   <div class="st-list">${SL().map((x,i)=>`<div class="st-row${i===stI?" on":""}${i<stI||done?" past":""}" data-i="${i}"><span class="st-n">${i+1}</span><div class="sp"><b>${esc(x[0])}</b><span class="mute small">${esc(x[2])}</span></div><span class="st-t">${mmss(x[1])}</span></div>`).join("")}</div>
   ${done?`<div class="done-banner">Stretch logged. Your body thanks you.</div>`:`<div class="row" style="margin-top:12px"><button class="primary sp" id="st-go">${stI>=0?"Pause":"Start guided"}</button><button class="ghost" id="st-done">Mark done</button></div>`}`;
  if(stI>=0) updStretch()}
function updStretch(){const el=$("#st-now"); if(!el) return; const x=SL()[stI]; el.style.display="block";
  el.innerHTML=`<div class="small">Now · ${stI+1} of ${SL().length}</div><div style="font-size:22px;font-family:'Barlow Condensed';font-weight:700">${esc(x[0])} · ${mmss(stLeft)}</div>`;
  $$(".st-row").forEach(r=>{const i=+r.dataset.i; r.classList.toggle("on",i===stI); r.classList.toggle("past",i<stI)})}
function stretchTick(){stLeft=Math.max(0,Math.round((stEnd-Date.now())/1000)); if(stLeft<=0){stI++; if(stI>=SL().length){clearInterval(stT);stT=null;stI=-1;stretchDone();return}
    stLeft=SL()[stI][1]; stEnd=Date.now()+stLeft*1000; try{navigator.vibrate&&navigator.vibrate(120)}catch(e){} toast(`Next: ${SL()[stI][0]}`)} updStretch()}
function stretchDone(){const D=day(); D.stretch=true; touch(AD()); persist(); renderToday(); celebrate(); toast("Stretch logged")}

/* ---------- strength class ---------- */
// Intermediate 1-rep max (lb) from Strength Level's community standards (strengthlevel.com, checked Dec 2026), men / women.
// Those are for the average lifter's bodyweight (about 172 lb men, 145 lb women), so each is scaled to your bodyweight by
// (bw / avg)^0.88, fitted to the site's own bodyweight tables (chest press, men: 59 kg at 50 kg bodyweight vs 189 lb on average -> 0.84;
// tricep pushdown: 79 lb at 110 lb vs 119 lb -> 0.92).
// Dumbbell standards are per dumbbell; unilateral ones are per side.
const STD={chest_press:[194,83],plate_chest_press:[231,99],smith_bench:[207,108],smith_incline:[186,97],chest_fly:[192,89],machine_row:[222,124],cable_row:[187,105],
  pulldown:[180,103],machine_pulldown:[214,123],machine_ohp:[166,72],db_ohp:[71,34],machine_lateral:[126,48],face_pull:[101,73],rev_fly:[141,67],dip_machine:[236,132],
  pushdown:[122,67],overhead_ext:[91,50],machine_curl:[125,63],incline_db_curl:[43,28],db_curl:[52,30],conc_curl:[49,30],preacher_db:[45,26],
  leg_press:[425,258],sled_leg_press:[499,320],hack_squat:[341,205],smith_squat:[265,146],leg_ext:[215,131],leg_curl:[175,106],
  calf:[295,182],hip_thrust:[284,205],adduction:[241,157],abduction:[222,162],db_rdl:[90,57]};
const STD_BW=[172,145], STD_PER_SIDE=new Set(["db_ohp","incline_db_curl","db_curl","conc_curl","preacher_db","db_rdl"]);
// Machines are Planet Fitness ones (selectorized leg press, Hammer Strength MTS row and pulldown, etc.).
// what a lift is, from its name (ids aren't reliable: an exercise can be renamed or swapped). Left out on purpose: ab, forearm and
// single-arm cable work, back extensions, split squats, cable abduction and machine preacher curls - no solid standard, or the
// machine's stack number doesn't match the load.
function stdKey(id,name){const n=(name||"").toLowerCase();
  if(/crunch|wrist|back ext|bulgarian|split squat|single.?arm|cuff|cable (hip )?abduction/.test(n)) return null;
  if(/leg curl/.test(n)) return "leg_curl"; if(/leg ext/.test(n)) return "leg_ext"; if(/hack/.test(n)) return "hack_squat"; if(/leg press/.test(n)) return /sled|45/.test(n)?"sled_leg_press":"leg_press";
  if(/smith/.test(n)&&/squat/.test(n)) return "smith_squat"; if(/smith/.test(n)&&/incline/.test(n)) return "smith_incline"; if(/smith/.test(n)&&/press|bench/.test(n)) return "smith_bench";
  if(/reverse pec|reverse fly|rear delt/.test(n)) return "rev_fly"; if(/pec fly|chest fly|pec deck/.test(n)) return "chest_fly"; if(/chest press/.test(n)) return SLED[id]?"plate_chest_press":"chest_press";
  if(/pulldown/.test(n)) return /mts|machine|iso/.test(n)?"machine_pulldown":"pulldown"; if(/row/.test(n)) return /mts|machine/.test(n)?"machine_row":"cable_row";
  if(/shoulder press|overhead press|\bohp\b/.test(n)) return /db|dumbbell/.test(n)?"db_ohp":"machine_ohp"; if(/face pull/.test(n)) return "face_pull";
  if(/lateral|shoulder fl/.test(n)) return /machine/.test(n)?"machine_lateral":null;
  if(/dip|tricep machine/.test(n)) return "dip_machine"; if(/pushdown/.test(n)) return "pushdown"; if(/overhead.*ext/.test(n)) return /cable/.test(n)?"overhead_ext":null;
  if(/preacher/.test(n)) return /db|dumbbell/.test(n)?"preacher_db":null; if(/curl machine|machine curl/.test(n)) return "machine_curl"; if(/concentration/.test(n)) return /machine/.test(n)?null:"conc_curl";
  if(/bench curl|incline.*curl/.test(n)) return "incline_db_curl"; if(/(db|dumbbell) curl|bicep curl/.test(n)) return "db_curl";
  if(/hip thrust|glute lift|calf/.test(n)) return null; /* machine doesn't match the standard's equipment */ if(/adduct/.test(n)) return "adduction"; if(/abduct/.test(n)) return "abduction";
  if(/\brdl\b|romanian/.test(n)) return /db|dumbbell/.test(n)?"db_rdl":null; return null}
// Strength Level levels are percentiles of lifters who log there: beginner 5%, novice 20%, intermediate 50%, advanced 80%, elite 95%
const PCTL=[[0,0],[.35,5],[.66,20],[1,50],[1.37,80],[1.8,95],[2.3,99]];
const pctOf=r=>{for(let i=1;i<PCTL.length;i++) if(r<=PCTL[i][0]){const [a,pa]=PCTL[i-1],[b,pb]=PCTL[i]; return pa+(r-a)/(b-a)*(pb-pa)} return 99};
const CLASSES=[[0,"Rookie"],[.66,"Novice"],[1,"Intermediate"],[1.37,"Advanced"],[1.8,"Elite"],[2.3,"Legend"]]; // Strength Level's level boundaries relative to its intermediate
function strengthClass(){
  const bws=sortedDays().filter(d=>db.days[d].bw); const bwKg=bws.length?weekAvg(bws[bws.length-1])||db.days[bws[bws.length-1]].bw:(null);
  const fi=me.avatar==="f"?1:0, bwLb=bwKg?bwKg*2.2046:null, best_={}, pl=P(), codes=(pl.week||[]).filter(Boolean);
  for(const c of codes) for(const e of (pl.sessions[c]||{}).ex||[]){const id=e[0], nm=nameOf(id)||e[1], k=stdKey(id,nm); if(!k) continue;
    const h=history(id); let est=h.length?Math.max(...h.slice(-3).map(x=>realBest(id,x.sets))):(e[2]?e1rm(realW(id,e[2]),Math.round((e[4]+e[5])/2)):null); if(!est) continue;
    if(/each (arm|leg)|one.arm|single/i.test(nm)&&!STD_PER_SIDE.has(k)&&loadX(id)<2) est*=2; // one side at a time on a machine whose standard is both sides
    if(est>(best_[k]||0)){best_[k]=est; (strengthClass.nm=strengthClass.nm||{})[k]=nm; (strengthClass.ids=strengthClass.ids||{})[k]=id}}
  const ratios=bwLb?Object.entries(best_).map(([k,est])=>est/(STD[k][fi]*Math.pow(bwLb/STD_BW[fi],0.88))):[];
  if(!ratios.length||!bwKg) return {score:null,name:"Unranked",next:"Novice",pct:0,p:.1,why:bwKg?"Log a session to get your class":"Weigh in and log a session to get your class"};
  ratios.sort((a,b)=>a-b); const cut=ratios.length>4?Math.max(1,Math.round(ratios.length*.1)):0, trim=ratios.slice(cut,ratios.length-cut); const score=trim.reduce((a,b)=>a+b,0)/trim.length;
  let i=0; while(i<CLASSES.length-1&&score>=CLASSES[i+1][0]) i++;
  const lo=CLASSES[i][0], hi=i<CLASSES.length-1?CLASSES[i+1][0]:lo+.5;
  return {score,name:CLASSES[i][1],next:i<CLASSES.length-1?CLASSES[i+1][1]:null,pct:Math.min(100,(score-lo)/(hi-lo)*100),p:Math.max(.05,Math.min(1,(score-.5)/1.5)),i,n:ratios.length,
    lifts:Object.fromEntries(Object.entries(best_).map(([k,est])=>[k,est/(STD[k][fi]*Math.pow(bwLb/STD_BW[fi],0.88))])),
    det:Object.entries(best_).map(([k,est])=>{const tg=STD[k][fi]*Math.pow(bwLb/STD_BW[fi],0.88); return {k,id:strengthClass.ids[k],name:strengthClass.nm[k],est,target:tg,r:est/tg}}).sort((a,b)=>b.r-a.r)};
}

/* ---------- rest timer between sets ---------- */
// Rest between sets: 3:00 for squats, 2:00 for big compounds, 1:45 for mid-size machine work, 1:30 for small isolation
const BIG=new Set(["smith_press","chest_machine","mts_row","mts_pull","seated_row","pulldown","pulldown_b","leg_press","smith_squat","hack_squat","rdl","hip_thrust","db_ohp","ohp_machine","cable_row","assist_pullup","bulgarian","pull_through"]);
const MID=new Set(["leg_curl","leg_ext","pec_fly","back_ext","dips","tricep_machine","overhead_ext","adductor","abductor","rev_pec","face_pull"]);
// Squats (any exercise with "squat" in its id or name, plus Bulgarian split squats): 3:00, they leave you most out of breath
const isSquat=id=>/squat|bulgarian/i.test(id)||/squat/i.test(nameOf(id)||"");
const restSecs=id=>isSquat(id)||BIG.has(id)?150:120;
let rtEnd=0, rtH=null;
function stopRest(){clearInterval(rtH); rtH=null; const el=$("#resttimer"); if(el){el.hidden=true; el.classList.remove("go")}}
// true when every set of today's session is ticked (no rest needed after the very last set)
// a session's exercises for a day: the plan's, plus any you added that day on vacation
// exercises you binned for the day (D.skip) are left out
function sessEx(S,D=day()){const sk=new Set(D.skip||[]); return [...S.ex,...(D.vex||[]).map(v=>[v.id,v.name,null,3,8,12])].filter(e=>!sk.has(e[0]))}
// your own name for an exercise (on vacation the machines differ): this day's, else the trip's
const rnOf=(id,D=day())=>((D.rn||{})[id])||(inVac(AD())&&vac()&&(vac().rn||{})[id])||null;
// sets for an exercise today: the plan (with ramp/deload) unless you changed it with − / + on the card
const setsToday=(ex,D=day())=>(D.nset&&D.nset[ex[0]])||rampSets(ex[3]);
function allSetsDone(){const c=curSession().c; if(!c) return false; const D=day(); return sessEx(P().sessions[c],D).every(ex0=>{const ex=exFor(ex0); const n=setsToday(ex,D); const a=(D.sets[ex[0]]||[]); let k=0; for(let i=0;i<n;i++) if(a[i]&&a[i].done) k++; return k>=n})}
function startRest(id){const secs=restSecs(id)+(cycMode()==="light"?15:0); rtEnd=Date.now()+secs*1000; const el=$("#resttimer"); el.hidden=false; clearInterval(rtH); rtH=setInterval(tickRest,250); tickRest()}
function tickRest(){const left=Math.max(0,Math.round((rtEnd-Date.now())/1000)); const el=$("#resttimer"); if(!el) return;
  el.querySelector("b").textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;
  if(left<=0){clearInterval(rtH); el.classList.add("go"); el.querySelector("span").textContent="Go! Next set"; try{navigator.vibrate&&navigator.vibrate([150,80,150])}catch(e){} setTimeout(()=>{el.hidden=true; el.classList.remove("go"); el.querySelector("span").textContent="Rest"},4000)}}

/* ---------- recovery (Apple Health via Shortcut) ---------- */
function sleepOf(d){const h=HEALTH[d]; return (h&&h.sleep_h)||(db.days[d]&&db.days[d].sleep)||0}
function hAvg(key,n,skip=0){const v=[]; for(let i=skip;i<skip+n;i++){const d=daysAgo(i),h=HEALTH[d]; const x=key==="sleep_h"?sleepOf(d):h&&h[key]; if(x>0) v.push(+x)} return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function factors(){const F=[]; const h={...(HEALTH[today()]||HEALTH[daysAgo(1)]||{})}; if(!h.sleep_h&&sleepOf(today())) h.sleep_h=sleepOf(today());
  if(h.sleep_h>0){const a7=hAvg("sleep_h",7); F.push({k:"sleep",l:"Sleep",w:30,v:Math.round(Math.min(1,h.sleep_h/8)*100),d:`${fmt(h.sleep_h,1)} h last night${a7?` · ${fmt(a7,1)} h avg`:""}`,tip:"7–9 h, same bedtime"})}
  // HRV: last night vs your own normal (log scale, last 30 days); needs 5 nights before it counts
  {const hb=[]; for(let i=1;i<30;i++){const x=(HEALTH[daysAgo(i)]||{}).hrv; if(x>0) hb.push(Math.log(x))}
   if(h.hrv>0&&hb.length>=5){const m=hb.reduce((a,b)=>a+b,0)/hb.length, sd=Math.max(.08,Math.sqrt(hb.reduce((a,b)=>a+(b-m)**2,0)/hb.length)), z=(Math.log(h.hrv)-m)/sd;
     F.push({k:"hrv",l:"HRV",w:25,v:Math.round(Math.max(0,Math.min(100,70+30*z))),d:`${Math.round(h.hrv)} ms · your normal ${Math.round(Math.exp(m))}`,tip:"Below normal? Sleep, eat, go lighter"})}}
  const rb=hAvg("rhr",29,1); if(h.rhr>0&&rb){F.push({k:"heart",l:"Resting heart rate",w:15,v:Math.round(Math.max(0,Math.min(1,1-(h.rhr-rb)/10))*100),d:`${Math.round(h.rhr)} bpm · baseline ${Math.round(rb)}`,tip:"Well above normal? Go lighter"})}
  const st=hAvg("steps",3,1); if(st){F.push({k:"activity",l:"Daily movement",w:10,v:Math.round(Math.min(1,st/8000)*100),d:`${fmt(st)} steps a day (3-day avg)`,tip:"Walks after meals count"})}
  // Recovery is about what's already happened: yesterday's food, not today's half-logged day
  const y=daysAgo(1), ym=mealTot(y), yp=ym&&ym.p>0?ym.p:null, ytp=protT(y);
  // a day with no food logged still had food: assume a basic day, 60% of the way there
  const BASE=0.6, dayV=d=>{const t=mealTot(d); return t&&t.p>0?(t.p>=protT(d)*0.9?1:0):(db.days[d]&&db.days[d].protein)?1:BASE};
  const win=[2,3].map(daysAgo), pro=win.filter(d=>dayV(d)===1).length, wv=win.reduce((a,d)=>a+dayV(d),0)/win.length;
  {const v=Math.round(((yp!=null?Math.min(1,yp/ytp):BASE)*0.6+wv*0.4)*100);
    F.push({k:"nutrition",l:"Nutrition",w:20,v,d:`${yp!=null?`Yesterday ${Math.round(yp)} / ${ytp} g protein`:"Nothing logged yesterday (counted as 60%)"} · hit ${pro} of the 2 days before`,tip:"Protein at every meal"})}
  const trained=d=>d&&(d.done||(d.extra||[]).some(x=>x.int==="hard"&&x.min>=30)); let streak=0; for(let i=1;i<=7;i++){const d=db.days[daysAgo(i)]; if(trained(d)) streak++; else break}
  // Training load = fatigue from what you actually did over the last 4 days, with older days fading (yesterday counts most).
  // Work is measured in "hard sets": each ticked set = 1, a run ≈ 1 per 2.5 min, extra activity by minutes and intensity, a quick vacation workout = 6.
  // One normal session the day before costs ~15 points; a few heavy days stack up; a rest day lets it recover.
  const workOf=ds=>{const D=db.days[ds]; if(!D) return 0; let w=0;
    for(const a of Object.values(D.sets||{})) for(const x of a||[]) if(x&&x.done) w++;
    if(D.run&&D.done) w+=Math.min(30,(D.run.min||runMinutes(D.run.step!=null?RP()[D.run.step]:null)||30)/2.5);
    for(const x of D.extra||[]) w+=(x.min||0)/6*({easy:.4,moderate:.8,hard:1.2}[x.int]||.8);
    if(D.vacDone) w+=6; return w};
  const workAll=ds=>{const w=workOf(ds), ex=(HEALTH[addD(ds,1)]||{}).exercise_min; return w>0?w:ex>=20?ex/6*.8:0};
  const FADE=[1,.6,.35,.2], work=[1,2,3,4].map(i=>workAll(daysAgo(i))), fatigue=work.reduce((a,w,i)=>a+w*FADE[i],0);
  const loadV=Math.round(Math.max(25,Math.min(100,100-Math.max(0,fatigue-4)*1.05-Math.max(0,streak-3)*5)));
  const any=sortedDays().length; if(any){F.push({k:"load",l:"Training load",w:15,v:loadV,
    d:streak?`${streak} training day${streak>1?"s":""} in a row · ${Math.round(work[0])} hard sets yesterday`:"Rested yesterday",
    tip:loadV>=80?"Fresh, push the last set":loadV>=60?"Some fatigue, stop 1 rep short":"Fatigue stacking up, go light or rest"})}
  const mob=[1,2,3,4,5,6,7].map(daysAgo).filter(d=>db.days[d]&&db.days[d].stretch).length, wk=[1,2,3,4,5,6,7].map(daysAgo).reduce((a,d)=>a+(db.days[d]?(db.days[d].walk1?1:0)+(db.days[d].walk2?1:0):0),0);
  if(any){F.push({k:"mobility",l:"Mobility & walks",w:10,v:Math.round(Math.min(1,mob/1)*60+Math.min(1,wk/10)*40),d:`${mob} stretch session${mob===1?"":"s"} · ${wk} walks this week`,tip:"1 stretch session a week + walks"})}
  return F}
function readiness(){const F=factors(); const tw=F.reduce((a,f)=>a+f.w,0); if(!tw) return null; const v=Math.round(F.reduce((a,f)=>a+f.v*f.w,0)/tw);
  return {v,F,label:v>=75?"Good to go":v>=55?"Train, but keep it sensible":"Take it easier today",call:v>=75?"Push today: aim for the top of the rep range":v>=55?"Train normally: stop 1 rep short":"Go lighter today: drop a set, or rest"}}
const tone=v=>v>=75?["var(--ok2)","var(--ok)"]:v>=55?["var(--steel2)","var(--steel)"]:["var(--red2)","var(--red)"];
function renderRecoveryTab(){const R0=readiness(); const el=$("#rec-body"); const hasH=Object.keys(HEALTH).length;
  if(!R0){el.innerHTML=`<div class="card"><p class="mute">Log a few days, and set up the Apple Health shortcut, to see your recovery.</p></div>`+shortcutCard();return}
  const [bg,fg]=tone(R0.v); const low=R0.F.slice().sort((a,b)=>a.v-b.v)[0];
  const nights=[6,5,4,3,2,1,0].map(i=>({d:daysAgo(i),h:sleepOf(daysAgo(i))}));
  el.innerHTML=`<div class="card" style="text-align:center">
     <div class="ring" style="--p:${R0.v};--c:${fg}"><div><b class="num">${R0.v}</b><span>readiness</span></div></div>
     <h2 style="margin:10px 0 2px">${esc(R0.label)}</h2><p class="mute small" style="margin:0">Biggest lever right now: <b style="color:${tone(low.v)[1]}">${esc(low.l.toLowerCase())}</b>. ${esc(low.tip)}</p></div>
   <div class="card"><h3 style="margin-bottom:6px">What's feeding it</h3>${R0.F.map(f=>{const [b2,f2]=tone(f.v);return `<div class="factor"><div class="row"><b>${esc(f.l)}</b><span class="sp"></span><span class="num" style="color:${f2};font-size:20px">${f.v}</span></div>
      <div class="bar" style="margin:6px 0 4px"><i style="width:${f.v}%;background:${f2}"></i></div><div class="mute small">${esc(f.d)}</div></div>`}).join("")}</div>
   ${nights.some(n=>n.h)?`<div class="card"><div class="row"><h3>Sleep, last 7 nights</h3><span class="sp"></span><span class="mute small">target 7–9 h</span></div>
     <div class="sleepbars">${nights.map(n=>`<div><div class="sb"><i style="height:${Math.min(100,n.h/10*100)}%;background:${n.h>=7?"var(--ok)":n.h>=6?"var(--steel)":n.h?"var(--red)":"var(--line)"}"></i></div><span>${n.h?fmt(n.h,1):"–"}</span><span class="mute">${DAYS[new Date(n.d+"T12:00").getDay()]}</span></div>`).join("")}</div></div>`:""}
   `}
function shortcutCard(){return `<div class="card"><h3>Connect Apple Health</h3><p class="mute small">An iPhone Shortcut sends last night's sleep, your steps, resting heart rate and weight here every morning. The setup steps are in Settings → Apple Health.</p></div>`}
function renderRecovery(){const el=$("#recovery"); if(!el) return; const R0=readiness(); const sl=sleepOf(today());
  const ask=!sl&&AD()===today()?`<div class="card"><div class="row"><h3>How did you sleep?</h3><span class="sp"></span><span class="mute small">one tap</span></div>
    <div class="row" style="gap:6px;margin-top:8px">${[[5,"5 h or less"],[6,"6 h"],[7,"7 h"],[8,"8 h"],[9,"9 h+"]].map(([v,l])=>`<button class="ghost" data-sleep="${v}" style="flex:1;min-height:40px;padding:0 4px;font-size:13px">${l}</button>`).join("")}</div></div>`:"";
  if(!R0){el.innerHTML=ask;return}
  const [bg,fg]=tone(R0.v); const h={sleep_h:sl}, hv=HEALTH[today()]||{};
  el.innerHTML=ask+`<button class="card recmini" data-v2="recovery"><div class="ring sm" style="--p:${R0.v};--c:${fg}"><div><b class="num">${R0.v}</b></div></div>
   <div class="sp" style="text-align:left"><div class="mute small">Recovery</div><b>${esc(R0.call)}</b><div class="mute small">${[h.sleep_h?`${fmt(h.sleep_h,1)} h sleep`:"",hv.hrv?`HRV ${Math.round(hv.hrv)} ms`:"",hv.rhr?`${Math.round(hv.rhr)} bpm`:""].filter(Boolean).join(" · ")||`${R0.F.length} factors`}</div></div><span class="mute">›</span></button>`}
const SLOTS=[["breakfast","Breakfast"],["lunch","Lunch"],["pregym","Pre-gym"],["postgym","Post-gym"],["dinner","Dinner"]];
/* meals from the cookbook, including food logged under "Other food" (day._x) */
function mealTot(ds){const d=MEALS&&MEALS.days&&MEALS.days[ds]; if(!d) return null; let k=0,p=0,n=0;
  for(const [id] of SLOTS){const it=d[id]; if(it&&!it.auto){k+=it.kcal||0;p+=it.p||0;n++}} /* planner suggestions don't count until confirmed */ for(const x of d._x||[]){k+=x.kcal||0;p+=x.p||0;n++}
  return n?{kcal:k,p,custom:(d._x||[]).some(x=>x.s==="custom")}:null}
const protT=ds=>(MEALS&&MEALS.byDay&&MEALS.byDay[ds]&&MEALS.byDay[ds].p)||(MEALS&&MEALS.targets&&MEALS.targets.p)||150;
// protein comes from the food in the cookbook for that day (meals + anything logged); ~90% of the target counts as hit
const proteinHit=ds=>{const t=mealTot(ds); return t&&t.p>0?t.p>=protT(ds)*0.9:!!(db.days[ds]&&db.days[ds].protein)}; // logged food decides; old manual ticks count only for days with nothing logged
let MEALS_OPEN=false;
document.addEventListener("toggle",e=>{if(e.target&&e.target.id==="meals-dd"){MEALS_OPEN=e.target.open; const m=e.target.querySelector("summary .mute"); if(m) m.textContent=MEALS_OPEN?"▾":"▸"}},true);
function renderMeals(){const el=$("#meals"); if(!el) return; const day0=MEALS&&MEALS.days&&MEALS.days[AD()];
  if(!day0){el.innerHTML=MEALS?`<div class="card"><div class="row"><h3>Nutrition</h3><span class="sp"></span><a class="mute small" href="https://vivic04.github.io/recipes/#/plan" target="_blank" rel="noopener">Nothing planned · cookbook ›</a></div></div>`:"";return}
  let k=0,p=0; const rows=SLOTS.map(([id,l])=>{const it=day0[id]; if(!it||it.auto) return ""; k+=it.kcal||0; p+=it.p||0;
    const link=it.recipe?`https://vivic04.github.io/recipes/#/r/${encodeURIComponent(it.recipe)}`:null;
    return `<tr><td class="mute small" style="width:76px">${l}</td><td>${link?`<a href="${link}" target="_blank" rel="noopener" style="color:inherit">${esc(it.title)}</a>`:esc(it.title)}</td><td class="n">${it.p?Math.round(it.p)+" g":""}</td></tr>`}).join("");
  const xs=day0._x||[]; for(const x of xs){k+=x.kcal||0;p+=x.p||0}
  const xrows=xs.map(x=>`<tr><td class="mute small" style="width:76px">${x.s==="custom"?"Other":((SLOTS.find(z=>z[0]===x.s)||[,"Add-on"])[1])}</td><td>${esc(x.t)}</td><td class="n">${x.p?Math.round(x.p)+" g":""}</td></tr>`).join(""), logged=xs.some(x=>x.s==="custom");
  const DT=(MEALS.byDay&&MEALS.byDay[AD()])||null; const tp=(DT&&DT.p)||(MEALS.targets&&MEALS.targets.p)||150;
  // collapsed by default: one line with protein, tap to see the meals
  el.innerHTML=`<details class="card" id="meals-dd"${MEALS_OPEN?" open":""}><summary class="row" style="cursor:pointer;list-style:none"><h3>Nutrition</h3><span class="sp"></span><span class="pill" style="background:${p>=tp*0.95?"var(--ok2)":"var(--steel2)"};color:${p>=tp*0.95?"var(--ok)":"var(--steel)"}">${Math.round(p)} / ${tp} g protein</span><span class="mute" style="margin-left:6px">${MEALS_OPEN?"▾":"▸"}</span></summary>
   <table style="margin-top:6px"><tbody>${rows}${xrows}</tbody></table><p class="mute small" style="margin:6px 0 0">${fmt(k)} kcal ${logged?"logged":"planned"}${DT?` of ${fmt(DT.kcal)}`:""}${DT&&DT.why&&DT.why.length?`<br>${DT.why.map(esc).join(" · ")}`:""} · <a href="https://vivic04.github.io/recipes/#/plan" target="_blank" rel="noopener" style="color:var(--steel)">Edit in cookbook ›</a></p></details>`}

/* ---------- XP ---------- */
function growth(){
  let xp=0,sessions=0,prs=0; const bs={};
  for(const d of sortedDays()){const D=db.days[d];
    if(D.done){xp+=40;sessions++} if(D.bw) xp+=5; if(D.stretch) xp+=10; if(proteinHit(d)) xp+=5; if(D.walk1) xp+=3; if(D.walk2) xp+=3;
    for(const [id,sets] of Object.entries(D.sets||{})){const ok=(sets||[]).filter(s=>s&&s.done&&s.w>0&&s.r>0); if(!ok.length) continue;
      const b=best(ok); if(bs[id]!=null&&b>bs[id]+0.01){xp+=15;prs++} bs[id]=Math.max(bs[id]||0,b)}}
  const gains=[]; for(const id of Object.keys(bs)){const h=history(id); if(h.length>=2) gains.push(best(h[h.length-1].sets)/best(h[0].sets)-1)}
  const gain=gains.length?gains.reduce((a,b)=>a+b,0)/gains.length:0;
  const need=n=>200*(n-1)**2; let level=1; while(level<10&&xp>=need(level+1)) level++;
  const lo=need(level),hi=need(level+1);
  const p=Math.min(1,0.65*Math.min(1,sessions/450)+0.35*Math.min(Math.max(gain,0),0.5)/0.5); // ~2 years of steady training to max out
  return {xp,sessions,prs,gain,level,p,pct:level>=10?100:(xp-lo)/(hi-lo)*100,toNext:hi-xp};
}

/* ---------- avatars ---------- */
let av=null, avFor=null, lastP=null;
function renderHero(animate){const g=growth(); const C=strengthClass(); g.p=C.p;
  if(!av||avFor!==me.id){if(av&&av.destroy) av.destroy(); av=Avatar.mount($("#lifter"),me.avatar,g.p); avFor=me.id; lastP=g.p}
  else if(Math.abs(g.p-lastP)>0.0005){av.set(g.p,!!animate); lastP=g.p}
  $("#lvl").textContent=C.name; $("#lvl-name").textContent=C.score?`Beats ~${fmt(pctOf(C.score),0)}% of lifters`:""; $("#xpbar").style.width=C.pct+"%";
  $("#xp-note").textContent=C.score==null?C.why:(C.next?`${fmt(C.pct)}% to ${C.next}`:"Top class")+` · ${g.prs} PRs`; g.cls=C; return g}
function celebrate(){const w=$("#figwrap"); if(av) av.flex();
  for(let i=0;i<10;i++){const s=document.createElement("span"); s.className="spark"; s.textContent=["✦","★","•"][i%3];
    s.style.left=(50+Math.random()*20-10)+"%"; s.style.top="45%"; s.style.color=i%2?"var(--red)":"var(--steel)";
    s.style.setProperty("--dx",(Math.random()*120-60)+"px"); s.style.setProperty("--dy",(-30-Math.random()*60)+"px"); w.appendChild(s); setTimeout(()=>s.remove(),1300)}}

/* full-screen confetti when you finish a workout; a bigger burst (and a banner) when you hit a PR */
function confetti(power=1){if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv=document.createElement("canvas"), dpr=Math.min(2,devicePixelRatio||1), W=innerWidth, H=innerHeight; cv.width=W*dpr; cv.height=H*dpr;
  cv.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:90"; document.body.appendChild(cv); const x=cv.getContext("2d"); x.scale(dpr,dpr);
  const C=["#e0442b","#f3b45a","#7fb1d1","#3fae7a","#ffffff","#c86bd6"], n=Math.round(110*power), P=[];
  for(let i=0;i<n;i++){const side=i%2?1:-1, burst=i<n*.55;   // half pops up from the bottom corners, half drifts down from the top
    P.push(burst?{x:side<0?W*.08:W*.92,y:H*.92,vx:-side*(2+Math.random()*5),vy:-(11+Math.random()*7)*Math.min(1.25,.85+power*.2),
      w:6+Math.random()*6,h:9+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.35,c:C[i%C.length],sh:i%4}
      :{x:Math.random()*W,y:-20-Math.random()*H*.5,vx:(Math.random()-.5)*1.5,vy:2+Math.random()*2.5,w:6+Math.random()*6,h:9+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:C[i%C.length],sh:i%4})}
  const t0=performance.now(), dur=2600+power*700;
  (function f(t){const k=(t-t0)/dur; x.clearRect(0,0,W,H);
    for(const p of P){p.vy+=.22; p.vx*=.992; p.vy=Math.min(p.vy,4.2+Math.sin(p.r)*.8); p.x+=p.vx+Math.sin(t/300+p.r)*.6; p.y+=p.vy; p.r+=p.vr;
      x.save(); x.globalAlpha=Math.max(0,Math.min(1,(1-k)*2.2)); x.translate(p.x,p.y); x.rotate(p.r); x.fillStyle=p.c;
      if(p.sh===0){x.beginPath(); x.arc(0,0,p.w*.45,0,7); x.fill()} else x.fillRect(-p.w/2,-p.h/2*Math.abs(Math.cos(p.r*2)),p.w,p.h*Math.abs(Math.cos(p.r*2))+1); x.restore()}
    if(k<1) requestAnimationFrame(f); else cv.remove()})(t0)}
function prBanner(txt){const b=document.createElement("div"); b.className="pr-banner"; b.innerHTML=`<span>🏆</span>${esc(txt)}`; document.body.appendChild(b); setTimeout(()=>b.classList.add("out"),2400); setTimeout(()=>b.remove(),3000)}

/* ---------- today ---------- */
// D.session only counts if you picked it (D.pick), finished it, or logged sets or a run for it. Otherwise the schedule wins,
// so a session that got stored while the plan was different doesn't stick after the plan is fixed.
const sessionKept=D=>!!D&&!!D.session&&(D.done||D.pick||D.session==="REST"||!!D.run||Object.values(D.sets||{}).some(a=>(a||[]).some(x=>x&&x.done)));
function curSession(){const D=day(), pre=preStart(); const sched=inVac()?null:pre?((P().preDays||{})[AD()]||null):schedFor(AD()); let c=pick||(sessionKept(D)?D.session:null)||sched;
  if(c&&c!=="REST"&&P().sessions[c]&&!D.done&&c!==pick&&!inVac()&&!!P().sessions[c].bro!==pre) c=sched; // a session from the other plan, picked by mistake
  // a day you already logged sets on opens to the session those sets belong to, even if a chip was tapped later
  // only when no session was saved for the day: a swap (DB shoulder press on Accessory Day) can look like another session's exercises
  if(!pick&&!(D.session&&P().sessions[D.session])){const ids=Object.keys(D.sets||{}).filter(k=>(D.sets[k]||[]).some(x=>x&&x.done)); if(ids.length){
    const hit=k=>{const S=P().sessions[k]; return S&&S.ex?S.ex.filter(e=>ids.includes(e[0])||Object.values(VARIANTS[e[0]]||[]).some(v=>ids.includes(v[0]))).length:0};
    const cur=c&&c!=="REST"?hit(c):0; if(!cur){let best=null,bn=0; for(const k in P().sessions){const n=hit(k); if(n>bn){bn=n; best=k}} if(best&&bn>=2) c=best}}}
  if(c==="REST"||(c&&!P().sessions[c])) c=null; return {c,sched,pre}}
/* ---------- extra activity (sports etc.) → feeds meal targets and recovery ---------- */
const ACTS=[["Basketball","🏀",8],["Soccer","⚽",8],["Badminton","🏸",5.5],["Tennis","🎾",7],["Cycling","🚴",7],["Swimming","🏊",7],["Hike","🥾",6],["Long walk","🚶",3.5],["Other","✨",5]];
const INTS=[["easy","Easy",.7],["moderate","Moderate",1],["hard","Hard",1.3]];
function bwNow(){const b=sortedDays().filter(d=>db.days[d].bw); return b.length?db.days[b[b.length-1]].bw:(me.avatar==="f"?50:65)}
// calories above resting: (MET × intensity − 1) × kg × hours
const actKcal=(type,min,int)=>{const m=(ACTS.find(a=>a[0]===type)||ACTS[ACTS.length-1])[2], f=(INTS.find(i=>i[0]===int)||INTS[1])[2]; return Math.max(0,Math.round(((m*f-1)*bwNow()*min/60)/10)*10)};
let actForm=null; document.addEventListener("input",e=>{if(actForm&&e.target.id==="act-min"){actForm.min=+e.target.value||0; const k=document.querySelector("#extra b"); const t=[...document.querySelectorAll("#extra .mute b")].pop(); if(t) t.textContent=actKcal(actForm.type,actForm.min,actForm.int)+" kcal"} if(actForm&&e.target.id==="act-label") actForm.label=e.target.value});
function renderExtra(){const el=$("#extra"); if(!el) return; const D=day(), xs=D.extra||[];
  const list=xs.map((x,i)=>`<div class="row" style="margin-top:6px"><span>${(ACTS.find(a=>a[0]===x.type)||ACTS[8])[1]} <b>${esc(x.label||x.type)}</b> · ${x.min} min · ${x.int}</span><span class="sp"></span><span class="mute small">+${x.kcal} kcal</span><button class="ghost" data-act-del="${i}" style="min-height:30px;padding:0 10px;margin-left:6px" aria-label="Remove">✕</button></div>`).join("");
  if(!actForm){el.innerHTML=`<div class="row"><h3>Extra activity</h3><span class="sp"></span><button class="ghost" id="act-add" style="min-height:34px;padding:0 12px">+ Log</button></div>${list||`<p class="mute small" style="margin:6px 0 0">Played a sport or went for a hike? Log it and today's meal targets go up to match.</p>`}`;return}
  const f=actForm; el.innerHTML=`<div class="row"><h3>Log an activity</h3><span class="sp"></span><button class="ghost" id="act-cancel" style="min-height:34px;padding:0 12px">Cancel</button></div>
   <div class="chips" style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">${ACTS.map(a=>`<button class="chip${f.type===a[0]?" on":""}" data-act-type="${a[0]}">${a[1]} ${a[0]}</button>`).join("")}</div>
   ${f.type==="Other"?`<input id="act-label" placeholder="What did you do?" value="${esc(f.label||"")}" style="margin-top:8px;width:100%">`:""}
   <div class="row" style="margin-top:10px;gap:8px"><label class="mute small">Minutes</label><input id="act-min" type="number" inputmode="numeric" value="${f.min}" style="width:80px">
    ${INTS.map(i=>`<button class="chip${f.int===i[0]?" on":""}" data-act-int="${i[0]}">${i[1]}</button>`).join("")}</div>
   <div class="row" style="margin-top:10px"><span class="mute small">About <b>${actKcal(f.type,f.min,f.int)} kcal</b> extra today</span><span class="sp"></span><button id="act-save" style="min-height:38px;padding:0 16px">Save</button></div>`}
/* ---------- vacation: plan pauses, quick anywhere workouts, rest-day meal targets ---------- */
const vac=()=>P().vacation||null;
const inVac=(d=AD())=>{const v=vac(); return !!(v&&v.from&&v.to&&d>=v.from&&d<=v.to)};
/* Schedule. With plan.rot (a start date) the week is a rotation, not weekdays: a workout stays up next
   until you train, rest days pass on their own, vacation days are skipped. Without it, week[] is Sun..Sat. */
const addD=(d,n)=>iso(new Date(new Date(d+"T12:00").getTime()+n*864e5));
const trained=D=>!!D&&(!!D.done||Object.values(D.sets||{}).some(a=>(a||[]).some(x=>x&&x.done)));
function schedFor(d){fixRot(); const pl=P(), wk=pl.week||[]; if(!pl.rot||d<pl.rot) return wk[new Date(d+"T12:00").getDay()]||null;
  // Out of order: training a different session than the one up (say the run on Accessory Day) checks that one off
  // for this lap of the cycle. The skipped one stays up next, and the one you did early is skipped when its turn comes.
  // Rest works the same way: a day off taken early (a training day you skipped) uses up this lap's rest day, so the rest
  // still to come is skipped and training carries on. More days off than the lap has rest days just wait, like a missed session.
  const n=wk.length||7, td=today(); let pos=0, restAhead=0; const ahead=[], nextLap=[];
  const adv=()=>{pos++; if(pos%n===0){restAhead=0; if(nextLap.length){for(const x of nextLap) if(!ahead.includes(x)) ahead.push(x); nextLap.length=0}}};
  const next=()=>{adv(); for(let g=0;g<n;g++){const c=wk[pos%n]; if(c&&ahead.includes(c)){ahead.splice(ahead.indexOf(c),1); adv()} else if(!c&&restAhead>0){restAhead--; adv()} else break}};
  const restsLeft=()=>{let r=0; for(let i=pos%n+1;i<n;i++) if(!wk[i]) r++; return r};
  for(let k=pl.rot;k<d;k=addD(k,1)){if(inVac(k)) continue; const cur=wk[pos%n], D=db.days[k];
    if(k>=td){next(); continue}
    if(!trained(D)){if(!cur||(pl.sessions[cur]||{}).opt) next(); else if(restAhead<restsLeft()) restAhead++; continue} // an optional day passes like a rest day when skipped; any other skipped day is this lap's rest taken early
    const did=D.session&&D.session!=="REST"&&wk.includes(D.session)?D.session:cur;
    const early=x=>{if(!x) return; if(wk.indexOf(x)>pos%n){if(!ahead.includes(x)) ahead.push(x)} else if(!nextLap.includes(x)) nextLap.push(x)};
    if(!cur){early(did); next()} // trained on a rest day: counts toward what you did, rest passes
    else if(did===cur) next();
    else early(did)} // did a different one: checked off (later this lap, or already done this lap so it counts for the next lap); the scheduled one waits
  return wk[pos%n]||null}
const fixRot=()=>{const pl=P(); if(pl&&typeof pl.cycle==="string"){if(!pl.rot) pl.rot=pl.cycle; pl.cycle=null}};
const dayLbl=i=>P().rot?"D"+(i+1):DAYS[i];
const VAC=[
  {t:"10-min full body",n:"Go round 3 times, 30 s rest between rounds. Hotel room friendly.",items:["Push-ups 8–15 (knees are fine)","Bodyweight squats 15–20","Reverse lunges 10 each leg","Plank 30–45 s"]},
  {t:"10-min legs & glutes",n:"3 rounds. Slow on the way down.",items:["Split squats 10 each leg","Glute bridges 15 (squeeze 2 s at the top)","Wall sit 30–45 s","Calf raises on a step 15"]},
  {t:"10-min upper & core",n:"3 rounds. Use a backpack or a towel around a door handle for rows.",items:["Pike push-ups 6–10","Backpack or towel rows 12","Chair or bench dips 10","Dead bugs 10 each side"]},
  {t:"Recovery day",n:"No workout needed. Just move.",items:["Walk 20–30 min (sightseeing counts)","The guided stretches below (stop at 10 min if you like)"]}];
function renderVacation(box,D){const n=Math.round((T(AD())-T(vac().from))/864e5), wi=D.vacAlt!=null?D.vacAlt:((n%VAC.length)+VAC.length)%VAC.length, w=VAC[wi];
  const gyms=Object.entries(P().sessions).filter(([k,x])=>x.kind!=="run"&&x.ex&&x.ex.length).sort((a,b)=>!!a[1].bro-!!b[1].bro);
  box.innerHTML=`<div class="tip new" style="margin:0 0 12px">Vacation until ${new Date(vac().to+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})} · everything here is optional</div>
   <label class="fcol">Quick workout<select id="vac-pick">${VAC.map((x,i)=>`<option value="${i}"${i===wi?" selected":""}>${esc(x.t)}</option>`).join("")}</select></label>
   <p class="mute small" style="margin:8px 0 4px">${esc(w.n)}</p>
   <ul style="margin:0 0 10px;padding-left:18px">${w.items.map(i=>`<li style="margin:3px 0">${esc(i)}</li>`).join("")}</ul>
   <button id="vac-done" style="width:100%" class="${D.vacDone?"ghost":""}">${D.vacDone?"✓ Done today":"Mark done"}</button>
   <label class="fcol" style="margin-top:16px">At the gym<select id="vac-gym"><option value="">Pick a workout to log…</option>${gyms.map(([k,x])=>`<option value="${esc(k)}">${esc(x.name)}</option>`).join("")}</select></label>
   <p class="mute small" style="margin:6px 0 0">Opens the full workout. Rename exercises to the machines there and add your own.</p>${w.t==="Recovery day"?`<div id="vac-st" style="margin-top:18px;padding-top:14px;border-top:1px solid var(--line)"></div>`:""}`;
  const st=$("#vac-st"); if(st) renderStretch(st,D)}
function cycBanner(){if(!me||me.avatar!=="f") return ""; const i=cycInfo(), D=day(), m=cycMode(); if(!i||i.late) return "";
  if(!m&&!(D.cyc==="normal")) return "";
  const txt=m==="light"?"Period day "+i.day+": about 10% lighter, one less set on the big lifts, and a bit more rest. Stop 2–3 reps short of failure."
    :m==="easy"?(i.phase==="period"?"Period day "+i.day:"Period due in a few days")+": about 5% lighter and no weight increases today. Go by feel."
    :"Training normally today.";
  return `<div class="card" style="margin:0 0 10px;padding:12px 14px"><div class="row" style="gap:8px;align-items:center"><b style="flex:1">🌙 ${txt}</b></div>
   <div class="row" style="gap:6px;margin-top:8px">${[["light","Lighter"],["easy","A bit easier"],["normal","Normal"]].map(([k,l])=>`<button class="chip${(m||"normal")===k?" on":""}" data-cyc="${k}" style="min-height:30px;padding:0 12px">${l}</button>`).join("")}</div></div>`}
function renderCycSettings(){const card=$("#cyc-card"); if(!card||!me) return; card.hidden=me.avatar!=="f"; if(card.hidden) return; const c=cyc()||{}, i=cycInfo(today()), t=today();
  const st=[...(c.starts||[])].sort().reverse();
  $("#cyc-body").innerHTML=`${i&&!i.late?`<p style="margin:0 0 8px"><b>Day ${i.day} of ~${i.len}.</b> ${i.phase==="period"?"On your period.":`Next period around ${new Date(i.next+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})}.`}</p>`:i&&i.late?`<p style="margin:0 0 8px">Last period started ${i.last}. Tap below when the next one starts.</p>`:""}
   <button id="cyc-today" class="fbtn" style="margin-top:4px">Period started today</button>
   <div class="frow"><label class="fcol">Or pick a start date<input type="date" id="cyc-date" max="${t}"></label><button class="ghost" id="cyc-add">Add</button></div>
   <div class="fgrid"><label>Usual cycle<div class="unit"><input type="number" inputmode="numeric" id="cyc-len" min="21" max="40" value="${c.len||28}"><span>days</span></div></label><label>Period lasts<div class="unit"><input type="number" inputmode="numeric" id="cyc-per" min="2" max="9" value="${c.per||5}"><span>days</span></div></label></div>
   ${st.length?`<p class="mute small" style="margin:10px 0 4px">Logged starts</p>${st.slice(0,4).map(d=>`<span class="chip" style="min-height:30px;margin:0 6px 6px 0">${new Date(d+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})} <button class="ghost" data-cycdel="${d}" aria-label="Remove" style="min-height:24px;padding:0 6px;margin-left:4px">✕</button></span>`).join("")}`:""}`}
// renaming an exercise on vacation: saved for today and for the rest of the trip
function saveRename(el){const id=el.dataset.rnin, nm=el.value.trim(), D=day(); D.rn=D.rn||{}; const v=vac(); if(nm===(rnOf(id,D)||nameOf(id)||"")){renderToday(); return}
  if(nm){D.rn[id]=nm; if(v){v.rn=v.rn||{}; v.rn[id]=nm; P().t=Date.now()}} else {delete D.rn[id]; if(v&&v.rn) delete v.rn[id]}
  const ve=(D.vex||[]).find(x=>x.id===id); if(ve&&nm) ve.name=nm; D.vg=1; touch(AD()); persist(); renderToday()}
// leave the name box (tap away, return, or no change at all) and it turns back into the title
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.rnin&&!e.target.dataset.done){e.target.dataset.done=1; saveRename(e.target)}});
document.addEventListener("focusout",e=>{const t=e.target; if(t.dataset&&t.dataset.rnin&&!t.dataset.done){t.dataset.done=1; setTimeout(()=>saveRename(t),0)}});
document.addEventListener("change",e=>{const t=e.target; if(t.id==="vac-pick"){const D=day(); D.vacAlt=+t.value; if(D.vacDone) D.vacW=VAC[D.vacAlt].t; touch(AD()); persist(); renderToday()}
  if(t.id==="vac-gym"&&t.value){const D=day(); D.session=t.value; D.vg=1; pick=null; touch(AD()); persist(); renderToday()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset&&e.target.dataset.rnin) e.target.blur(); if(e.key==="Enter"&&e.target.id==="vex-name") $("#vex-add").click()});
document.addEventListener("change",e=>{if(e.target.id!=="cyc-len"&&e.target.id!=="cyc-per") return; const c=P().cycle=cyc()||{starts:[],len:28,per:5};
  c.len=Math.min(40,Math.max(21,+$("#cyc-len").value||28)); c.per=Math.min(9,Math.max(2,+$("#cyc-per").value||5)); P().t=Date.now(); persist(); renderCycSettings(); renderToday()});
function renderVacSettings(){const el=$("#vac-body"); if(!el||!me) return; const v=vac(), t=today(), on=inVac(t)||(v&&v.from>t);
  el.innerHTML=`<div class="fgrid" style="margin-top:0"><label>From<input type="date" id="vac-from" value="${v?v.from:t}"></label><label>To<input type="date" id="vac-to" min="${v?v.from:t}" value="${v?v.to:""}"></label></div>
   <div class="row" style="gap:8px;margin-top:12px"><button id="vac-save" style="flex:1">${on?"Update dates":"Start vacation"}</button>${v?`<button class="ghost" id="vac-end" style="flex:1">${inVac(t)?"End vacation now":"Cancel"}</button>`:""}</div>
   ${v&&on?`<p class="mute small" style="margin:8px 0 0">${inVac(t)?"On vacation now":"Scheduled"}: ${v.from} to ${v.to}</p>`:""}`}
let shownSession=null, pendingRender=false;
// typing in a set box: hold redraws until the box is left, so the page doesn't jump or switch under your fingers
const typing=()=>{const a=document.activeElement; return !!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT")&&a.closest&&a.closest("#v-today"))};
// Safari has no scroll anchoring: when Today is redrawn, keep the set row you were looking at in the same place on screen
let lastTap=null; document.addEventListener("pointerdown",e=>{const c=e.target.closest&&e.target.closest("#session .ex"); lastTap=c?{i:[...document.querySelectorAll("#session .ex")].indexOf(c),at:Date.now()}:null},true);
function scrollAnchor(){if(!$("#v-today").classList.contains("on")||scrollY<=0) return null; const vh=innerHeight, f=document.activeElement; let best=null,bd=1e9;
  if(f&&f!==document.body&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) return {kb:1};
  if(lastTap&&Date.now()-lastTap.at<1500&&lastTap.i>=0){const c=document.querySelectorAll("#session .ex")[lastTap.i]; if(c) return {card:lastTap.i,top:c.getBoundingClientRect().top}}
  for(const el of document.querySelectorAll("#session input[data-f]")){const r=el.getBoundingClientRect(); if(!r.height||r.bottom<0||r.top>vh) continue; const d=Math.abs(r.top-vh*0.35); if(d<bd){bd=d; best=el}}
  if(!best) return null; const k=`#session input[data-id="${best.dataset.id}"][data-i="${best.dataset.i}"][data-f="${best.dataset.f}"]`;
  return {k,top:best.getBoundingClientRect().top}}
function keepAnchor(a){if(!a||a.kb) return; const el=a.card!=null?document.querySelectorAll("#session .ex")[a.card]:document.querySelector(a.k); if(!el) return; const d=el.getBoundingClientRect().top-a.top; if(Math.abs(d)>1) window.scrollBy(0,d)}
const anchored=fn=>{const a=scrollAnchor(); try{fn()}finally{keepAnchor(a)}};
document.addEventListener("focusout",()=>setTimeout(()=>{if(pendingRender&&!typing()){pendingRender=false; renderToday()}},150));
function renderToday(animate){if(typing()){pendingRender=true; return} const anc=$("#v-today").classList.contains("on")?scrollAnchor():null; try{renderTodayIn(animate)}finally{keepAnchor(anc)}}
function renderTodayIn(animate){
  const D=day(); const {c:cur,sched,pre}=curSession();
  const ad=new Date(AD()+"T12:00"), back=Math.round((T(today())-T(AD()))/864e5);
  $("#today-date").innerHTML=`${esc(me.name)} · <button class="daynav" data-day="-1" aria-label="Previous day">‹</button> ${ad.toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"})}${back?` <span class="pill" style="font-size:11px;padding:1px 8px">logging a past day</span>`:""} <button class="daynav" data-day="1" aria-label="Next day" ${back?"":"disabled"}>›</button>`;
  $("#today-title").textContent=cur?P().sessions[cur].name+(P().sessions[cur].opt&&cur===sched&&!trained(D)?" (optional)":""):inVac()?"Vacation mode":pre&&!D.session&&!P().preDays?"Pick today's session":"Rest day";
  // every session you have: this plan's days in week order (Run included), then the old bro-split days
  const wk=(P().week||[]).filter(Boolean), order=k=>{const i=wk.indexOf(k); return i>=0?i:P().sessions[k].bro?100:50};
  $("#session-chips").innerHTML=Object.entries(P().sessions).filter(([k,s])=>s.kind==="run"||(s.ex&&s.ex.length)).sort((a,b)=>order(a[0])-order(b[0])).map(([k,s])=>`<button class="chip${k===cur?" on":""}" data-s="${esc(k)}">${esc(s.name)}${k===sched?" · today":""}</button>`).join("")+`<button class="chip${!cur?" on":""}" data-s="REST">${inVac()?"Vacation · quick workouts":"Rest + stretch"}${!sched&&!inVac()&&(!pre||P().preDays)?" · today":""}</button>`;
  $("#bw").value=D.bw||""; $$(".habit").forEach(b=>b.classList.toggle("on",!!D[b.dataset.h]));
  const avg=weekAvg(today()); $("#bw-avg").textContent=avg?`7-day avg ${fmt(avg,1)} kg`:"";
  renderHero(animate); renderCoach(); renderRecovery(); renderMeals(); renderExtra();
  const box=$("#session");
  if(!cur&&pre&&!D.session&&!P().preDays){box.innerHTML=`<div class="card"><h3>What are you training today?</h3><p class="mute small" style="margin:6px 0 0">This week you're on your current split. Tap the session you're doing above. Your new plan starts Monday ${new Date(P().start+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})} with a rest day.</p></div>`;return}
  if(!cur&&inVac()){renderVacation(box,D);return}
  if(!cur){renderStretch(box,D);return}
  const S=P().sessions[cur]; shownSession=cur;
  if(S.kind==="run"){renderRun(box,D); if(!D.done) pushReady(); if(cycMode()) box.insertAdjacentHTML("afterbegin",`<div class="card" style="margin:0 0 10px;padding:12px 14px"><b>🌙 ${cycInfo().phase==="period"?"Period day":"Period due soon"}: run it easy.</b> Walk breaks are fine, and it's OK to stop at the shorter end. It still counts.</div>`); return}
  box.innerHTML=`<div class="row" style="justify-content:flex-end;gap:6px;margin:0 0 8px"><span class="mute small">Weights in</span>${["lb","kg"].map(u=>`<button class="chip${WU()===u?" on":""}" data-wu="${u}" style="min-height:30px;padding:0 14px">${u}</button>`).join("")}</div>`+cycBanner()+(inRamp()?`<p class="mute small" style="margin:0 0 8px">On-ramp weeks: one less set on the big lifts until ${new Date(rampEnd()+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric"})}. Stop 1–2 reps short of failure; take only the last set of machine and isolation work to failure.</p>`:"")+(inVac(AD())?`<p class="tip new" style="margin:0 0 10px">Vacation workout. Tap ✎ to rename an exercise to the machine you're on. These weights stay out of your home progress.</p>`:"")+sessEx(S,D).map(ex0=>{const ex=exFor(ex0), base=ex0[0], bk=bkPick(ex0), bkOpt=bk||inVac(AD())||VARIANTS[base]?[]:bkOptions(ex0,S); let [id,name,,nsets,lo,hi]=ex; nsets=setsToday(ex,D); const vacDay=inVac(AD()); const sg=vacDay?{w:null,kind:"vac"}:suggestion(ex,AD()); name=rnOf(id,D)||name; const logged=D.sets[id]||[];
    let tip=""; if(sg.kind==="up") tip=`<span class="tip up">Earned it: last set hit ${sg.need}. Try ${wTxt(sg.w)} today (up from ${wTxt(sg.from)})</span>`;
    else if(sg.kind==="stall") tip=`<span class="tip new">No progress in ${stallN()} session${stallN()>1?"s":""}. Drop to ${wTxt(sg.w)} and build back up</span>`;
    else if(sg.kind==="same") tip=`<span class="tip mute" style="padding-left:0">Last: ${sg.last.sets.map(s=>`${fmt(toU(s.w),toU(s.w)%1?1:0)}×${s.r}`).join(", ")} ${WU()}${sg.need?` · last set needs ${sg.need} to go up`:""}</span>`;
    else if(sg.kind==="failup") tip=`<span class="tip up">Full session at ${wTxt(sg.last?Math.max(...sg.last.sets.map(s=>s.w)):sg.w)}. Try ${wTxt(sg.w)}</span>`;
    else if(sg.kind==="failsame") tip=`<span class="tip mute" style="padding-left:0">Same weight, reps don't matter</span>`;
    else if(sg.kind==="deload") tip=`<span class="tip mute" style="padding-left:0">Deload: ${wTxt(sg.w)} instead of ${wTxt(sg.base)}, leave 2–3 reps in the tank</span>`;
    else if(sg.kind==="cycle") tip=`<span class="tip mute" style="padding-left:0">Lighter today: ${wTxt(sg.w)} instead of ${wTxt(sg.base)}</span>`;
    else if(sg.kind==="new") tip=`<span class="tip new">New lift. Find a weight where the last reps are hard</span>`;
    tip+=lastNotes(id); const est=i=>estReps(ex,sg,i);
    const rows=[...Array(+nsets||1)].map((_,i)=>{const s=logged[i]||{}; const w=s.w!=null?(WU()==="kg"&&s.kg!=null?s.kg:toU(s.w)):(sg.w!=null?toU(sg.w):""); const nt=s.n||"", ed=noteEd&&noteEd.id===id&&noteEd.i===i; return `<button class="setn${nt?" has":""}" data-note="${esc(id)}" data-i="${i}" aria-label="Note for set ${i+1}">${i+1}</button>
      <input type="number" inputmode="decimal" step="${WU()==="kg"?1:2.5}" value="${w===""||w==null?"":+w}" data-id="${esc(id)}" data-i="${i}" data-f="w" aria-label="${esc(name)} set ${i+1} weight">
      <input type="number" inputmode="decimal" value="${s.r??""}" placeholder="${isFail(id)?"opt.":est(i)??`${lo}–${hi}`}" data-id="${esc(id)}" data-i="${i}" data-f="r" aria-label="${esc(name)} set ${i+1} reps">
      <button class="tick${s.done?" on":""}" data-id="${esc(id)}" data-i="${i}" aria-label="Mark set ${i+1} done">✓</button>`+(ed?`<div class="snote-ed"><input id="note-in" maxlength="80" value="${esc(nt)}" placeholder="Note for set ${i+1}" enterkeyhint="done"><button class="ghost" data-notedone="1">Done</button><div class="nchips">${NOTE_CHIPS.map(c=>`<button class="chip" data-nchip="${esc(c)}">${c}</button>`).join("")}</div></div>`:nt?`<button class="snote" data-note="${esc(id)}" data-i="${i}">${esc(nt)}</button>`:"")}).join("");
    const vt=VARIANTS[base]?`<div class="seg" style="display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px">${varChips(base,ex0[1]).map(v=>`<button class="chip${v[0]===id?" on":""}" data-var="${esc(base)}" data-varid="${esc(v[0])}" style="min-height:30px;padding:0 12px">${v[1]}</button>`).join("")}</div>`:"";
    return `<div class="ex"><div class="ex-h"><h3>${esc(name)}${vacDay?` <button class="ghost" data-rn="${esc(id)}" aria-label="Rename" style="min-height:28px;padding:0 8px;font-size:14px">✎</button>`:""}</h3><span style="display:flex;align-items:center;gap:8px;flex:none"><span class="mute small" style="white-space:nowrap;display:inline-flex;align-items:center;gap:2px"><button class="ghost" data-nset="${esc(id)}" data-d="-1" aria-label="One less set" style="min-height:26px;padding:0 7px">−</button><b style="min-width:14px;text-align:center">${nsets}</b><button class="ghost" data-nset="${esc(id)}" data-d="1" aria-label="One more set" style="min-height:26px;padding:0 7px">+</button></span><button class="ghost bin" data-skip="${esc(base)}" aria-label="Skip ${esc(name)} today" title="Skip today" style="min-height:32px;width:32px;min-width:32px;padding:0;line-height:0"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="lid"><path d="M4 7h16"/><path d="M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7"/></g><path d="M6 7l.9 11.6c.1 1 .9 1.9 2 1.9h6.2c1 0 1.9-.8 2-1.9L18 7"/><path class="ln" d="M10 11v5.5M14 11v5.5"/></svg></button></span></div>${bk?"":vt}${bk?`<button class="chip" data-bk="${esc(base)}" data-bkid="" style="min-height:30px;padding:0 12px;margin:2px 0 6px">↩ Back to ${esc(ex0[1].replace(" (each arm)",""))}</button>`:bkOpt.length?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px">${bkOpt.map(o=>`<button class="chip" data-bk="${esc(base)}" data-bkid="${esc(o[0])}" style="min-height:30px;padding:0 12px">⇄ ${esc(o[1])}</button>`).join("")}</div>`:""}
      <button class="howbtn" data-how="${esc(id)}">How to</button>${howtoHTML(id,name)}${tip}
      
       <div class="sets"><span></span><span class="lab">${WU()}</span><span class="lab">${isFail(id)?"reps (opt.)":"reps"}</span><span></span>${rows}</div></div>`}).join("")
   +((D.skip||[]).length?`<p class="mute small" style="margin:12px 0 0">Skipped today: ${(D.skip||[]).map(id=>`${esc(rnOf(id,D)||((D.vex||[]).find(v=>v.id===id)||{}).name||nameOf(id)||id)} <button class="ghost" data-unskip="${esc(id)}" style="min-height:26px;padding:0 8px;font-size:13px">Restore</button>`).join(" · ")}</p>`:"")
   +(inVac(AD())?`<div class="row" style="gap:8px;margin-top:12px"><input id="vex-name" placeholder="Add an exercise, e.g. Hotel cable row" style="flex:1;min-width:0"><button class="ghost" id="vex-add">Add</button></div><button class="ghost" id="vac-quick" style="width:100%;margin-top:8px">Back to quick workouts</button>`:"")
   +(noteHint()||"")+(D.done&&D.session===cur?`<div class="done-banner">Session logged. Nice work. <button class="ghost" id="reopen" style="min-height:32px;margin-left:6px;font-size:13px">Edit</button></div>`:`<button class="primary" id="finish" style="width:100%;margin-top:14px">Finish session</button>`);
}
document.addEventListener("change",e=>{if(e.target.id==="note-in") saveNote()});
document.addEventListener("keydown",e=>{if(e.target.id==="note-in"&&e.key==="Enter"){e.preventDefault(); saveNote(); noteEd=null; e.target.blur(); anchored(()=>renderToday())}});
function noteHint(){if(LS.get("gym.notehint",0)) return; setTimeout(()=>{if(LS.get("gym.notehint",0)||!document.querySelector("#session button.setn")) return; LS.set("gym.notehint",1); toast("New: tap a set's number to add a note")},1200)}
let noteEd=null; const NOTE_CHIPS=["Long rest","Form broke down","Felt easy","Spotted","Pain"];
function lastNotes(id){const t=AD(); const k=Object.keys(db.days).filter(d=>d<t&&(db.days[d].sets||{})[id]&&db.days[d].sets[id].some(x=>x&&x.done)).sort().pop(); if(!k) return "";
  const ns=db.days[k].sets[id].map((x,i)=>x&&x.n?`Set ${i+1}: ${esc(x.n)}`:"").filter(Boolean); return ns.length?`<span class="tip lastnote">${ns.join(" · ")}</span>`:""}
function saveNote(){if(!noteEd) return; const el=document.getElementById("note-in"); if(!el) return; const v=el.value.trim(), D=day(), arr=D.sets[noteEd.id]||(D.sets[noteEd.id]=[]); const S=arr[noteEd.i]=arr[noteEd.i]||{};
  if(v) S.n=v; else delete S.n; S.t=Date.now(); touch(AD()); persist()}
const GOAL=()=>(typeof MEALS!=="undefined"&&MEALS&&MEALS.goal)||"maintain";
const WU=()=>(P()&&P().wu)||"lb", KG=2.20462;
const toU=lb=>lb==null||lb===""?lb:WU()==="kg"?Math.round(lb/KG*2)/2:+lb;   // stored lb -> shown value
const wTxt=lb=>{const v=toU(lb); return `${fmt(v,v%1?1:0)} ${WU()}`};
function setVal(id,i,f,v){const D=day(); const arr=D.sets[id]||(D.sets[id]=[]); arr[i]=arr[i]||{}; const typed=v;
  if(f==="w"&&WU()==="kg"&&v!==""){arr[i].kg=Number(v); v=Math.round(Number(v)*KG*10)/10} else if(f==="w"){delete arr[i].kg}
  arr[i][f]=v===""?undefined:Number(v);
  // a new weight on one set carries to the sets after it that aren't ticked yet
  if(f==="w"&&v!==""){for(const el of document.querySelectorAll(`input[data-f="w"]`)){if(el.dataset.id!==id) continue; const j=+el.dataset.i; if(j<=i||(arr[j]&&arr[j].done)) continue;
    arr[j]=arr[j]||{}; arr[j].w=Number(v); if(WU()==="kg") arr[j].kg=Number(typed); else delete arr[j].kg; el.value=typed}}
  { const c=curSession().c, S=c&&P().sessions[c]; const ex=S&&sessEx(S).map(exFor).find(e=>e[0]===id);
    if(ex&&f==="r"&&i===setsToday(ex)-1){const n=setsToday(ex), xs=arr.slice(0,n).filter(x=>x&&x.r!=null&&x.w>0), lw=xs.length?Math.max(...xs.map(x=>x.w)):0, need=upReps(ex,lw), lastS=arr[n-1];
      D.upNote=D.upNote||{}; if(xs.length>=n&&xs.every(x=>x.w===lw)&&lastS&&lastS.r>=need&&!D.upNote[id]){D.upNote[id]=1;
        toast(`Last set hit ${lastS.r}. Next time try ${fmt(lw+stepOf(id,lw))} lb`)} } } // once is enough to move up (matches suggestion())
  if(!D.session) D.session=curSession().c; db.names[id]=nameOf(id); touch(AD()); persist(); clearTimeout(heroT); heroT=setTimeout(()=>{if(typing()){pendingRender=true; return} anchored(()=>renderHero(false))},400)}
let heroT=null;
function finish(){stopRest(); const D=day(); {const cm=cycMode(); if(cm) D.cl=cm; else delete D.cl} const cur=curSession().c; const before=growth();
  if(!Object.values(D.sets).some(a=>(a||[]).some(s=>s&&s.done))){toast("Tick off at least one set first");return}
  D.session=cur; D.sessionName=P().sessions[cur].name; D.done=true;
  { let ch=false; if(!D.vg&&!inVac(AD())) for(const S of Object.values(P().sessions)) for(const e of S.ex){const xs=(D.sets[e[0]]||[]).filter(x=>x&&x.done&&x.w>0); if(!xs.length) continue; const top=Math.max(...xs.map(x=>x.w)); if(e[2]!==top){e[2]=top; ch=true}}
    // start weights follow your logs, so they don't bump the plan's clock: an old copy of the plan on another phone
    // must never win a sync (and replace the real plan) just because a workout was finished there
    for(const [vid,[base,v]] of Object.entries(VAR_OF)){ if(vid===base) continue; const xs=(D.sets[vid]||[]).filter(x=>x&&x.done&&x.w>0); if(xs.length) v[2]=Math.max(...xs.map(x=>x.w)); } }
  touch(AD()); persist();
  const c0=strengthClass(); const after=growth(); renderToday(true); celebrate(); const n=after.prs-before.prs; const c1=strengthClass();
  confetti(n>0||after.level>before.level?1.8:1); if(n>0) setTimeout(()=>prBanner(`${n} new PR${n>1?"s":""}!`),250);
  if(c1.i!=null&&c0.i!=null&&c1.i>c0.i){setTimeout(()=>toast(`Class up! You're now ${c1.name}`),300);return}
  toast(after.level>before.level?`Level up! You're level ${after.level}`:n>0?`${n} new PR${n>1?"s":""}`:"Session logged")}

/* ---------- progress ---------- */
function weekAvg(d){const end=new Date(d+"T12:00"); const v=[]; for(let i=0;i<7;i++){const k=iso(new Date(end-i*864e5)); if(db.days[k]&&db.days[k].bw) v.push(db.days[k].bw)} return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function renderProgress(){const g=growth(); const bw=sortedDays().filter(d=>db.days[d].bw); const first=bw[0],last=bw[bw.length-1];
  const change=first&&last&&first!==last?weekAvg(last)-db.days[first].bw:null;
  const weeks=Math.max(1,(Date.now()-new Date((sortedDays()[0]||today())+"T12:00"))/6048e5);
  $("#stats").innerHTML=[[g.sessions,"sessions"],[(g.gain>=0?"+":"")+fmt(g.gain*100,0)+"%","strength"],[change==null?"—":(change>=0?"+":"")+fmt(change,1)+" kg","bodyweight"]]
    .map(([n,l])=>`<div class="stat"><div class="num">${n}</div><div class="mute small">${l}</div></div>`).join("");
  drawBW(); renderLiftChips(); drawLift(); renderCardio(); renderWrapBtn();
  const runs=runDays().reverse(); const rc=$("#run-card"); rc.hidden=!runs.length;
  if(runs.length){const longest=Math.max(0,...runs.map(d=>db.days[d].run.km||0)); const step=runStep();
    $("#run-stats").innerHTML=[[runs.length,"runs"],[longest?fmt(longest,1)+" km":"—","longest"],[`${step+1}/${RP().length}`,"plan"]].map(([n,l])=>`<div class="stat"><div class="num">${n}</div><div class="mute small">${l}</div></div>`).join("");
    $("#run-list").innerHTML=runs.slice(0,6).map(d=>{const r=db.days[d].run;return `<tr><td>${fmtD(d)}</td><td class="n">${r.km?dist(r.km):"—"}</td><td class="n">${pace(r.km,r.min)}</td><td class="n">${esc(r.feel||"")}</td></tr>`}).join("")}
  const rows=sortedDays().filter(d=>db.days[d].done).reverse().slice(0,8);
  $("#recent").innerHTML=rows.length?rows.map(d=>{const D=db.days[d]; const n=Object.values(D.sets||{}).reduce((a,s)=>a+(s||[]).filter(x=>x&&x.done).length,0);
    const nm=D.sessionName||(P().sessions[D.session]||{}).name||"", r=D.run, dist=r&&(r.km>0||r.mi>0)?(SPU()==="mph"?`${fmt(r.mi??r.km/1.609,1)} mi`:`${fmt(r.km??r.mi*1.609,1)} km`):"", open=T(d)>=T(today())-14*864e5;
      return `<tr${open?` class="rlink" data-open="${d}"`:""}><td>${new Date(d+"T12:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})}</td><td>${esc(nm)}</td><td class="n">${dist||(n?`${n} sets`:"")}${open?' <span class="mute">›</span>':""}</td></tr>`}).join("")
    :`<tr><td class="mute">No sessions yet. Your first one shows up here.</td></tr>`;
  $("#bw-note").textContent=bw.length<2?"Weigh in each morning to see your trend.":(GOAL()==="bulk"?"Target: +0.25–0.5 kg a month (shaded). ":GOAL()==="cut"?"Target: −0.25 to −0.5 kg a week. ":"")+`Averaging ${fmt(g.sessions/weeks,1)} sessions a week.`}
function axes(W,H,pad,lo,hi,t){let s=""; for(const v of t){const y=pad.t+(1-(v-lo)/(hi-lo))*(H-pad.t-pad.b);
  s+=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${pad.l-6}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--mute)">${fmt(v,t.dec||0)}</text>`} return s}
function ticks(a,b,n=4,dec=0){const st=(b-a)/n; const t=[]; for(let i=0;i<=n;i++) t.push(+(a+st*i).toFixed(dec)); t.dec=dec; return t}
const T=d=>new Date(d+"T12:00").getTime();
function drawBW(){const svg=$("#bw-fig svg"); const W=svg.clientWidth||320,H=svg.clientHeight||220,pad={l:38,r:10,t:10,b:22};
  const pts=sortedDays().filter(d=>db.days[d].bw).map(d=>({d,v:db.days[d].bw,a:weekAvg(d)}));
  if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mute)" font-size="14">${pts.length?"One weigh-in so far. Keep going.":"No weigh-ins yet"}</text>`;return}
  const t0=T(pts[0].d),t1=Math.max(T(pts[pts.length-1].d),t0+14*864e5); const base=pts[0].v, mo=(t1-t0)/(30.4*864e5); const tgt=GOAL()==="bulk";
  const lo=Math.min(...pts.map(p=>p.v),base)-0.5, hi=Math.max(...pts.map(p=>p.v),tgt?base+0.5*mo:base)+0.5;
  const X=t=>pad.l+(t-t0)/(t1-t0)*(W-pad.l-pad.r), Y=v=>pad.t+(1-(v-lo)/(hi-lo))*(H-pad.t-pad.b);
  const band=tgt?`<path d="M${X(t0)},${Y(base)} L${X(t1)},${Y(base+0.5*mo)} L${X(t1)},${Y(base+0.25*mo)} Z" fill="var(--ok)" opacity=".14"/>`:"";
  svg.innerHTML=axes(W,H,pad,lo,hi,ticks(lo,hi,4,1))+band+pts.map(p=>`<circle cx="${X(T(p.d))}" cy="${Y(p.v)}" r="2.5" fill="var(--mute)" opacity=".55"/>`).join("")
   +`<path d="${pts.map((p,i)=>`${i?"L":"M"}${X(T(p.d))},${Y(p.a)}`).join(" ")}" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linejoin="round"/>`
   +`<text x="${pad.l}" y="${H-6}" font-size="11" fill="var(--mute)">${fmtD(pts[0].d)}</text><text x="${W-pad.r}" y="${H-6}" text-anchor="end" font-size="11" fill="var(--mute)">${fmtD(pts[pts.length-1].d)}</text>`}
function liftIds(){const s=new Set(); for(const d of sortedDays()) for(const id of Object.keys(db.days[d].sets||{})) if(history(id).length) s.add(LIFT_ALIAS[id]&&history(LIFT_ALIAS[id]).length?LIFT_ALIAS[id]:id); return [...s]}
/* Strength index: every lift's estimated 1-rep max relative to its own first session (100 = where it started), averaged across lifts.
   A lift added later joins at 100, so new exercises don't drag it around. Lighter cycle days are skipped. With 5+ lifts the single best and worst are dropped. */
const LIFT_ALIAS={pulldown_b:"pulldown",ex_mx4k9rrb:"overhead_ext"}, aliasesOf=id=>[id,...Object.keys(LIFT_ALIAS).filter(k=>LIFT_ALIAS[k]===id)];
function liftHist(id){const ids=aliasesOf(id); return ids.length<2?history(id):ids.flatMap(x=>history(x)).sort((a,b)=>a.date<b.date?-1:1)}
function liftSeries(id){return smoothLift(liftHist(id).filter(x=>!(db.days[x.date]&&db.days[x.date].cl)&&!inDeload(x.date)).map(x=>({d:x.date,v:realBest(id,x.sets)})).filter(p=>p.v>0))}
// Strength can't jump 15% in a week: a step above ~5% plus 1% a week (new machine, first tries, a typo) counts as a normal week's gain,
// a sudden drop over 12% counts as no change. Built back from your latest session so the current number stays real.
// One side vs both sides: a session that's about double or half its neighbours (median of up to 2 on each side) was logged
// per side instead of total, or the other way round, so it's scaled back before smoothing. The log itself isn't changed.
function fixSides(h){if(h.length<3) return h; return h.map((p,i)=>{const nb=[...h.slice(Math.max(0,i-2),i),...h.slice(i+1,i+3)].map(x=>x.v).sort((a,b)=>a-b), m=nb.length%2?nb[(nb.length-1)/2]:(nb[nb.length/2-1]+nb[nb.length/2])/2, r=p.v/m;
  return r>1.7&&r<2.35?{...p,v:p.v/2,side:1}:r>0.42&&r<0.6?{...p,v:p.v*2,side:1}:p})}
function smoothLift(h){h=fixSides(h); if(h.length<2) return h; const o=h.map(p=>({...p,raw:p.v}));
  for(let i=o.length-1;i>0;i--){const wk=Math.max(1,(T(h[i].d)-T(h[i-1].d))/(7*864e5)), r=h[i].v/h[i-1].v, cap=1.05+0.01*wk;
    const step=r>cap?1+0.01*Math.min(wk,4):r<0.88?1:r; o[i-1].v=o[i].v/step; o[i-1].sm=o[i-1].sm||Math.abs(step-r)>1e-9} return o}
function strengthIndex(from,only){const S={}; for(const id of only||liftIds()){const h=liftSeries(id); if(!h.length) continue; const pre=from?h.filter(p=>p.d<from).pop():null, inr=from?h.filter(p=>p.d>=from):h; if(!inr.length&&!pre) continue; S[id]={base:(pre||inr[0]).v,pre,h:inr}}
  const dates=[...new Set(Object.values(S).flatMap(x=>x.h.map(p=>p.d)))].sort(); const out=[];
  if(from&&Object.values(S).some(x=>x.pre)&&(!dates.length||dates[0]>from)) out.push({d:from,v:100,n:Object.values(S).filter(x=>x.pre).length});
  for(const d of dates){const r=[]; for(const x of Object.values(S)){if(!x.pre&&x.h[0].d>d) continue; let cur=x.pre||x.h[0]; for(const p of x.h){if(p.d<=d) cur=p; else break} r.push(cur.v/x.base)}
    r.sort((a,b)=>a-b); const t=r.length>4?r.slice(1,-1):r; out.push({d,v:100*t.reduce((a,b)=>a+b,0)/t.length,n:r.length})}
  return out}
const liftChange=(id,from)=>{let h=liftSeries(id); if(from){const pre=h.filter(p=>p.d<from).pop(); h=[...(pre?[pre]:[]),...h.filter(p=>p.d>=from)]} return h.length>1?(h[h.length-1].v/h[0].v-1)*100:null};
function renderLiftChips(){liftSel="all"; renderMuscles(); return; const ids=liftIds();
  const ch=Object.fromEntries(ids.map(id=>[id,liftChange(id,liftRange==="year"?addD(today(),-91):null)])); const order=[...ids].sort((a,b)=>(ch[b]??-1e9)-(ch[a]??-1e9));
  $("#lift-chips").innerHTML=(ids.length?`<button class="chip${liftSel==="all"?" on":""}" data-lift="all">Overall</button>`:"")+order.map(id=>`<button class="chip${id===liftSel?" on":""}" data-lift="${esc(id)}">${esc(nameOf(id))}${ch[id]!=null?` <span style="opacity:.7;font-weight:500">${ch[id]>=0?"+":""}${fmt(ch[id],0)}%</span>`:""}</button>`).join("")}
function drawLift(){const svg=$("#lift-fig svg"); const W=svg.clientWidth||320,H=svg.clientHeight||220,pad={l:38,r:10,t:10,b:22};
  const all=liftSel==="all"; $("#lift-unit").textContent="";
  const from=liftRange==="year"?addD(today(),-91):null;
  $("#lift-range").innerHTML=[["year","3 months"],["all","All time"]].map(([k,l])=>`<button class="chip${liftRange===k?" on":""}" data-lr="${k}" style="min-height:28px;padding:0 12px;font-size:13px">${l}</button>`).join("");
  if(all){const ov=strengthIndex(from), grp=musSel&&musSel!=="All"?(groupLifts().find(g=>g.m===musSel)||{}).ids:null, si=grp?strengthIndex(from,grp):ov; if(!si.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mute)" font-size="14">Log a session to see your strength index</text>`; $("#si-head").innerHTML=""; $("#lift-note").textContent=""; return}
    const last=si[si.length-1], m30=si.filter(p=>T(p.d)<=T(last.d)-30*864e5).pop();
    const chg=last.v-si[0].v; $("#si-head").innerHTML=`<div class="si-big ${pctCls(chg)}">${pctTxt(chg)}</div><div class="si-sub">${grp?esc(musSel):"Overall"} · ${from?"last 3 months":"since you started"}${m30?` · ${last.v-m30.v>=0?"+":""}${fmt(last.v-m30.v,1)} in 30 days`:""}</div>`;
    const vs=[...si,...(grp?ov:[])].map(p=>p.v), lo=Math.floor(Math.min(98,...vs)/2)*2, hi=Math.max(lo+8,Math.ceil(Math.max(102,...vs)/2)*2);
    const t0=Math.min(T(si[0].d),grp&&ov.length?T(ov[0].d):Infinity),t1=Math.max(T(last.d),grp&&ov.length?T(ov[ov.length-1].d):0,t0+14*864e5); const X=t=>pad.l+(t-t0)/(t1-t0)*(W-pad.l-pad.r), Y=v=>pad.t+(1-(v-lo)/((hi-lo)||1))*(H-pad.t-pad.b);
    const line=si.map((p,i)=>`${i?"L":"M"}${X(T(p.d))},${Y(p.v)}`).join(" ");
    svg.innerHTML=axes(W,H,pad,lo,hi,ticks(lo,hi,4,0))+`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--mute)" stroke-dasharray="3 4" opacity=".6"/>`
      +(grp&&ov.length>1?`<path d="${ov.map((p,i)=>`${i?"L":"M"}${X(T(p.d))},${Y(p.v)}`).join(" ")}" fill="none" stroke="var(--mute)" stroke-width="1.5" opacity=".55"/>`:"")
      +`<path d="${line} L${X(T(last.d))},${H-pad.b} L${X(T(si[0].d))},${H-pad.b} Z" fill="var(--red)" opacity=".10"/><path d="${line}" fill="none" stroke="var(--red)" stroke-width="2.5"/>`
      +`<circle cx="${X(T(last.d))}" cy="${Y(last.v)}" r="4.5" fill="var(--red)"/>`
      +`<text x="${pad.l}" y="${H-6}" font-size="11" fill="var(--mute)">${fmtD(si[0].d)}</text><text x="${W-pad.r}" y="${H-6}" text-anchor="end" font-size="11" fill="var(--mute)">${fmtD(last.d)}</text>`;
    $("#lift-note").innerHTML=grp?`<span class="lg red"></span>${esc(musSel)} <span class="lg grey"></span>Overall`:`Average of ${last.n} lifts · each starts at 100`; return}
  $("#si-head").innerHTML="";
  if(!liftSel){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mute)" font-size="14">Log a session to see your lifts</text>`;$("#lift-note").textContent="";return}
  let h=history(liftSel).map(x=>({d:x.date,v:best(x.sets)})); if(from){const pre=h.filter(p=>p.d<from).pop(), inr=h.filter(p=>p.d>=from); h=inr.length?(pre?[{d:from,v:pre.v},...inr]:inr):(pre?[pre]:h)}
  const lo=Math.floor(Math.min(...h.map(p=>p.v))*0.92), hi=Math.ceil(Math.max(...h.map(p=>p.v))*1.05);
  const t0=T(h[0].d),t1=Math.max(T(h[h.length-1].d),t0+14*864e5);
  const X=t=>pad.l+(t-t0)/(t1-t0)*(W-pad.l-pad.r), Y=v=>pad.t+(1-(v-lo)/((hi-lo)||1))*(H-pad.t-pad.b);
  svg.innerHTML=axes(W,H,pad,lo,hi,ticks(lo,hi,4,0))+`<path d="${h.map((p,i)=>`${i?"L":"M"}${X(T(p.d))},${Y(p.v)}`).join(" ")}" fill="none" stroke="var(--steel)" stroke-width="2.5"/>`
   +h.map(p=>`<circle cx="${X(T(p.d))}" cy="${Y(p.v)}" r="3.5" fill="var(--steel)"/>`).join("")
   +`<text x="${pad.l}" y="${H-6}" font-size="11" fill="var(--mute)">${fmtD(h[0].d)}</text><text x="${W-pad.r}" y="${H-6}" text-anchor="end" font-size="11" fill="var(--mute)">${fmtD(h[h.length-1].d)}</text>`;
  const ch=h.length>1?(h[h.length-1].v/h[0].v-1)*100:0;
  $("#lift-note").textContent=h.length>1?`${ch>=0?"+":""}${fmt(ch,0)}% since ${fmtD(h[0].d)} across ${h.length} sessions.`:"One session so far."}
$("#lift-range")&&$("#lift-range").addEventListener("click",e=>{const b=e.target.closest("[data-lr]"); if(!b) return; liftRange=b.dataset.lr; renderLiftChips(); drawLift()});
const MUS=[["Chest",/chest|pec_fly|pec fly|bench press|smith_press|dips|fly/i],["Back",/row|pulldown|pull-up|pullup|lat |back_ext|back ext|straight.arm|pushdown_back/i],["Shoulders",/ohp|shoulder|lateral|rev_pec|reverse pec|face.pull|rear delt|cuff/i],
  ["Arms",/curl(?!.*leg)|preacher|pushdown|tricep|overhead_ext|extension.*(tri|over)|wrist/i],["Legs",/squat|leg_|leg |press_leg|hack|calf|adductor|lunge/i],["Glutes",/hip_thrust|hip thrust|glute|abductor|kickback/i],["Core",/crunch|plank|core|ab /i]];
function muscleOf(id){const key=id+" "+nameOf(id); if(/leg_curl|leg curl/i.test(key)) return "Legs"; if(/tricep|bicep|curl|overhead.?ext|preacher/i.test(key)) return "Arms"; for(const [m,re] of MUS) if(re.test(key)) return m; return "Other"}
let musSel=null, musOpen=null;
function groupLifts(){const g={}; for(const id of liftIds()){const m=muscleOf(id); (g[m]=g[m]||[]).push(id)} return [...MUS.map(x=>x[0]),"Other"].filter(m=>g[m]).map(m=>({m,ids:g[m]}))}
function plot(svg,pts,col,{base,unit}={}){const W=svg.clientWidth||320,H=svg.clientHeight||160,pad={l:34,r:8,t:8,b:20}; if(pts.length<2){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mute)" font-size="13">One session so far</text>`; return}
  const vs=pts.map(p=>p.v); let lo=Math.min(...vs,base??Infinity), hi=Math.max(...vs,base??-Infinity); const raw=((hi-lo)||lo*.05||2)/3, mag=10**Math.floor(Math.log10(raw)), stp=[1,2,2.5,5,10].map(k=>k*mag).find(k=>k>=raw); lo=Math.floor(lo/stp)*stp; hi=Math.ceil(hi/stp)*stp; if(hi===lo) hi=lo+stp;
  const t0=T(pts[0].d),t1=Math.max(T(pts[pts.length-1].d),t0+14*864e5), X=t=>pad.l+(t-t0)/(t1-t0)*(W-pad.l-pad.r), Y=v=>pad.t+(1-(v-lo)/((hi-lo)||1))*(H-pad.t-pad.b), L=pts[pts.length-1];
  const line=pts.map((p,i)=>`${i?"L":"M"}${X(T(p.d)).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ");
  svg.innerHTML=axes(W,H,pad,lo,hi,ticks(lo,hi,Math.round((hi-lo)/stp),stp<1?1:0))+(base!=null?`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(base)}" y2="${Y(base)}" stroke="var(--mute)" stroke-dasharray="3 4" opacity=".5"/>`:"")
    +`<path d="${line} L${X(T(L.d))},${H-pad.b} L${X(t0)},${H-pad.b} Z" fill="${col}" opacity=".10"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`+(pts.length<25?pts.map(p=>`<circle cx="${X(T(p.d))}" cy="${Y(p.v)}" r="3" fill="${col}"/>`).join(""):`<circle cx="${X(T(L.d))}" cy="${Y(L.v)}" r="4" fill="${col}"/>`)
    +`<text x="${pad.l}" y="${H-5}" font-size="11" fill="var(--mute)">${fmtD(pts[0].d)}</text><text x="${W-pad.r}" y="${H-5}" text-anchor="end" font-size="11" fill="var(--mute)">${fmtD(L.d)}</text>`}
function spark(pts,col){if(pts.length<2) return `<svg class="spk"></svg>`; const vs=pts.map(p=>p.v), lo=Math.min(...vs), hi=Math.max(...vs), t0=T(pts[0].d), t1=T(pts[pts.length-1].d)||t0+1;
  return `<svg class="spk" viewBox="0 0 64 24"><path d="${pts.map((p,i)=>`${i?"L":"M"}${(2+(T(p.d)-t0)/((t1-t0)||1)*60).toFixed(1)},${(21-(p.v-lo)/((hi-lo)||1)*18).toFixed(1)}`).join("")}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`}
const pctTxt=v=>v==null?"–":`${v>=0?"+":""}${fmt(v,v!==0&&Math.abs(v)<10?1:0)}%`, pctCls=v=>v==null?"":v>0.5?"up":v<-0.5?"dn":"";
function liftPts(id,from){let h=liftSeries(id); if(from){const pre=h.filter(p=>p.d<from).pop(); h=[...(pre?[{d:from,v:pre.v}]:[]),...h.filter(p=>p.d>=from)]} return h}
function renderMuscles(){const box=$("#mus-card"); if(!box) return; const G=groupLifts(); box.hidden=!G.length; if(!G.length) return;
  const from=liftRange==="year"?addD(today(),-91):null, gi=Object.fromEntries(G.map(g=>[g.m,strengthIndex(from,g.ids)]));
  const gch=m=>{const x=gi[m]; return x&&x.length>1?x[x.length-1].v-x[0].v:null};
  if(!musSel||(musSel!=="All"&&!G.some(g=>g.m===musSel))) musSel="All"; const ov=strengthIndex(from), och=ov.length>1?ov[ov.length-1].v-ov[0].v:null;
  $("#mus-tabs").innerHTML=`<button class="mtab${musSel==="All"?" on":""}" data-mus="All"><b>All</b><span class="${pctCls(och)}">${pctTxt(och)}</span></button>`+G.map(x=>`<button class="mtab${x.m===musSel?" on":""}" data-mus="${esc(x.m)}"><b>${x.m}</b><span class="${pctCls(gch(x.m))}">${pctTxt(gch(x.m))}</span></button>`).join("");
  if(musSel==="All"){$("#mus-body").innerHTML=`<div class="mlist">${G.map(x=>`<button class="mrow" data-mus="${esc(x.m)}"><span class="mname">${x.m}<small>${x.ids.length} lift${x.ids.length>1?"s":""}</small></span>${spark(gi[x.m]||[],"var(--red)")}<span class="mpct ${pctCls(gch(x.m))}">${pctTxt(gch(x.m))}</span><span class="mchev">›</span></button>`).join("")}</div>`; return}
  const g=G.find(x=>x.m===musSel); const rows=g.ids.map(id=>({id,pts:liftPts(id,from),ch:liftChange(id,from)})).sort((a,b)=>(b.ch??-1e9)-(a.ch??-1e9));
  $("#mus-body").innerHTML=`<div class="mlist">${rows.map(r=>{const last=r.pts[r.pts.length-1]; return `<button class="mrow${musOpen===r.id?" open":""}" data-mrow="${esc(r.id)}"><span class="mname">${esc(nameOf(r.id))}<small>${last?`${fmt(toU(last.v),0)} ${WU()} est. max`:""}</small></span>${spark(r.pts,"var(--steel)")}<span class="mpct ${pctCls(r.ch)}">${pctTxt(r.ch)}</span><span class="mchev">›</span></button>${musOpen===r.id?`<div class="mdetail"><div class="fig"><svg id="mrow-fig"></svg></div><div class="mute small">${r.pts.length>1?`${pctTxt(r.ch)} since ${fmtD(r.pts[0].d)} · ${r.pts.length} sessions · est. max, ${WU()}`:"One session so far."}</div></div>`:""}`}).join("")}</div>`;
  requestAnimationFrame(()=>{const o=$("#mrow-fig"); if(o&&musOpen) plot(o,liftPts(musOpen,from).map(p=>({d:p.d,v:toU(p.v)})),"var(--steel)")})}
$("#mus-card")&&$("#mus-card").addEventListener("click",e=>{const t=e.target.closest("[data-mus]"); if(t){musSel=t.dataset.mus; musOpen=null; renderMuscles(); drawLift(); const tb=$(`#mus-tabs [data-mus="${musSel}"]`); if(tb) tb.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}); return}
  const r=e.target.closest("[data-mrow]"); if(r){musOpen=musOpen===r.dataset.mrow?null:r.dataset.mrow; renderMuscles()}});
$("#lift-chips").addEventListener("click",e=>{const b=e.target.closest("[data-lift]"); if(!b) return; liftSel=b.dataset.lift; renderLiftChips(); drawLift()});
new ResizeObserver(()=>{if(me&&$("#v-progress").classList.contains("on")){drawBW();drawLift()}}).observe($("#bw-fig"));


/* ---------- coach ---------- */
const daysAgo=n=>iso(new Date(Date.now()-n*864e5));
function nudges(){const out=[]; const all=sortedDays(); if(!all.length&&!db.started){db.started=today()} const start=all[0]||today();
  const used=n=>daysAgo(n)>=start; const isV=GOAL()==="bulk";
  // weigh-in at least weekly
  const bws=all.filter(d=>db.days[d].bw); const lastBw=bws[bws.length-1];
  const since=lastBw?Math.round((T(today())-T(lastBw))/864e5):null;
  if(since===null||since>=7) out.push({id:"weigh",k:"weigh",big:since===null?"—":since+"d",title:since===null?"Start with a weigh-in":"Weigh-in due",
    body:since===null?"Weigh in tomorrow morning, before breakfast":`Last one ${since} days ago. Weigh in tomorrow morning`,act:"Log weight",go:"bw"});
  // recent window (last 7 full days the app was in use)
  const win=[1,2,3,4,5,6,7].filter(used).map(daysAgo);
  if(win.length>=4){
    // only days you actually tracked count: food logged, or the old manual protein tick. Needs 3+ such days.
    const pw=win.filter(d=>{const t=mealTot(d); return (t&&t.p>0)||!!(db.days[d]&&db.days[d].protein)});
    const hits=pw.filter(proteinHit).length;
    if(pw.length>=3&&hits/pw.length<0.6) out.push({id:"protein",k:"protein",dots:pw.slice().reverse().map(d=>proteinHit(d)?1:0),title:"Protein is slipping",
      body:`Hit on ${hits} of ${pw.length} days. Add a shake or Greek yogurt`});
    // walks count from the first day you ever ticked one, and need 3+ days since then
    const wf=Object.keys(db.days).filter(d=>db.days[d].walk1||db.days[d].walk2).sort()[0]; const ww=wf?win.filter(d=>d>=wf):[];
    const walks=ww.reduce((a,d)=>a+(db.days[d]?(db.days[d].walk1?1:0)+(db.days[d].walk2?1:0):0),0);
    if(ww.length>=3&&walks/(ww.length*2)<0.4) out.push({id:"walks",k:"walks",dots:ww.slice().reverse().map(d=>db.days[d]?((db.days[d].walk1?1:0)+(db.days[d].walk2?1:0))/2:0),title:"Walk after meals",
      body:`${walks} of ${ww.length*2} done. 10 min after lunch and dinner`});
  }
  // food quality, estimated in the background from what you logged (sodium, saturated fat, added sugar). Only speaks up when it runs high.
  const EST=(MEALS&&MEALS.est)||{}; const ew=[1,2,3,4,5,6,7].map(daysAgo).filter(d=>EST[d]);
  if(ew.length){const yd=daysAgo(1), Y=EST[yd];
    const INFO={na:{t:"Sodium",u:" mg",hi:"Sodium is running high",fix:"Home-cook the next meal, easy on sauces, extra water"},
      sf:{t:"Saturated fat",u:" g",hi:"Heavy on saturated fat",fix:"Swap one rich or fried dish for grilled"},
      sg:{t:"Added sugar",u:" g",hi:"Added sugar is high",fix:"Swap sweets for fruit or yogurt"}};
    for(const k of ["na","sf","sg"]){const over=d=>(EST[d].flags||[]).some(f=>f.k===k); const n=ew.filter(over).length;
      const spike=Y&&over(yd)&&Y[k]>=Y.lim[k]*1.5;
      if(n>=3||spike){const ref=spike?Y:EST[ew.find(over)]; const top=((ref.flags||[]).find(f=>f.k===k)||{}).top; const I=INFO[k];
        out.push({id:"food-"+k,k:"food",big:`~${fmt(ref[k])}${I.u}`,title:I.hi,dots:ew.slice().reverse().map(d=>over(d)?0:1),
          body:`${spike?"Yesterday":`${n} of ${ew.length} days`}, aim under ${fmt(ref.lim[k])}${I.u}${top?`. Mostly ${top}`:""}`, more:I.fix});
        break}}}
  // macro patterns from the food log: fiber low, carbs or fat well over, calories consistently off. Needs 4+ days logged out of the last 7.
  {const tot=ds=>{const d=MEALS&&MEALS.days&&MEALS.days[ds]; if(!d) return null; const t={kcal:0,p:0,c:0,f:0,fib:0};
      for(const [id] of SLOTS){const it=d[id]; if(it&&!it.auto) for(const k in t) t[k]+=it[k]||0} for(const x of d._x||[]) for(const k in t) t[k]+=x[k]||0; return t.kcal>0?t:null};
    const tg=ds=>{const T=(MEALS&&MEALS.targets)||{}, kc=(MEALS.byDay&&MEALS.byDay[ds]&&MEALS.byDay[ds].kcal)||T.kcal||2500, r=kc/(T.kcal||kc);
      return {kcal:kc,c:(T.c||kc*.45/4)*r,f:(T.f||kc*.3/9)*r,fib:kc*14/1000}};
    const lw=[1,2,3,4,5,6,7].map(daysAgo).filter(d=>tot(d)&&!inVac(d));
    if(lw.length>=4){const cnt=fn=>lw.filter(d=>fn(tot(d),tg(d))).length, dots=fn=>lw.slice().reverse().map(d=>fn(tot(d),tg(d))?0:1), avg=k=>Math.round(lw.reduce((a,d)=>a+tot(d)[k],0)/lw.length);
      const R=[
        ["fiber",(t,g)=>t.fib<g.fib*.7,4,"Fiber is low",()=>`${avg("fib")} g vs ${Math.round(tg(lw[0]).fib)} g a day. Add fruit, beans or veg`],
        ["carbs",(t,g)=>t.c>g.c*1.25,3,"Carbs are running high",()=>`${avg("c")} g vs ${Math.round(tg(lw[0]).c)} g a day. Trim rice or bread away from the gym`],
        ["fat",(t,g)=>t.f>g.f*1.3,3,"Fat is running high",()=>`${avg("f")} g vs ${Math.round(tg(lw[0]).f)} g a day. Swap one fried item for grilled`],
        ["kcal-hi",(t,g)=>t.kcal>g.kcal*1.15,4,"Eating well over target",()=>`${fmt(avg("kcal"))} vs ${fmt(tg(lw[0]).kcal)} kcal a day. Trim a snack or side`],
        ["kcal-lo",(t,g)=>t.kcal<g.kcal*.8,4,isV?"Under-eating for a bulk":"Eating under target",()=>`${fmt(avg("kcal"))} vs ${fmt(tg(lw[0]).kcal)} kcal a day. Add a shake or PB toast`]];
      for(const [id,fn,need,title,body] of R){const n=cnt(fn); if(n>=need&&out.filter(o=>o.k==="food").length<2) out.push({id:"pat-"+id,k:"food",big:`${n}/${lw.length} days`,title,body:body(),dots:dots(fn)})}}}
  // sessions behind this week (Mon start)
  const now=new Date(); const dow=(now.getDay()+6)%7; let planned=0, done=0;
  for(let i=dow;i>=1;i--){const d=new Date(Date.now()-i*864e5); const k=iso(d); if(k<start||preStart(k)||inVac(k)) continue; if(schedFor(k)) planned++; if(db.days[k]&&db.days[k].done) done++}
  if(planned-done>=2) out.push({id:"behind",k:"behind",big:`${done}/${planned}`,title:"Behind this week",body:`${done} of ${planned} done. Get today's in, even a short one`});
  // bodyweight trend (Vihaan's lean bulk)
  {const g=GOAL(), a=weekAvg(today()), b=weekAvg(daysAgo(14)); if(a&&b&&bws.filter(d=>d<=daysAgo(14)).length&&bws.filter(d=>d>daysAgo(7)).length>=3){const rate=(a-b)/2;
    if(g==="cut"){ if(rate>-0.1) out.push({id:"cutflat",k:"trend",big:`${rate>=0?"+":""}${fmt(rate,2)} kg/wk`,title:"Weight isn't dropping",body:"Flat this week. Trim ~200 kcal a day"});
      else if(rate<-0.6) out.push({id:"cutfast",k:"trend",big:`${fmt(rate,2)} kg/wk`,title:"Losing a bit fast",body:"Over 0.5 kg a week. Add ~150 kcal a day"}) }
    else if(g==="maintain"){ if(Math.abs(rate)>0.2) out.push({id:"drift",k:"trend",big:`${rate>=0?"+":""}${fmt(rate,2)} kg/wk`,title:rate>0?"Weight creeping up":"Weight drifting down",body:`${fmt(Math.abs(rate),2)} kg a week. ${rate>0?"Trim":"Add"} ~150 kcal a day`}) }
    else if(rate<0.03) out.push({id:"flat",k:"trend",big:`${rate>=0?"+":""}${fmt(rate*2,1)} kg`,title:"Weight is flat",body:`${rate>=0?"+":""}${fmt(rate*2,1)} kg in 2 weeks. Add ~200 kcal a day`});
    else if(rate>0.15) out.push({id:"fast",k:"trend",big:`+${fmt(rate,2)} kg/wk`,title:"Gaining a bit fast",body:`${fmt(rate,2)} kg a week. Trim ~150 kcal a day`})}}
  // recovery from Apple Health
  const hN=HEALTH[today()]||HEALTH[daysAgo(1)];
  if(hN&&hN.sleep_h>0&&hN.sleep_h<6) out.push({id:"sleep",k:"behind",big:`${fmt(hN.sleep_h,1)} h`,title:"Short night",body:"Under 6 h. Train lighter, bed 30 min earlier"});
  else {const s3=hAvg("sleep_h",3); if(s3&&s3<6.5) out.push({id:"sleep3",k:"behind",big:`${fmt(s3,1)} h`,title:"Sleep is running low",body:"Aim for 7–9 h a night"})}
  const rb=hAvg("rhr",7,1); if(hN&&hN.rhr>0&&rb&&hN.rhr>=rb+6) out.push({id:"rhr",k:"stall",big:`+${Math.round(hN.rhr-rb)} bpm`,title:"Resting heart rate is up",body:"Go lighter today or rest"});
  const st7=hAvg("steps",7); if(st7&&st7<5000&&Object.keys(HEALTH).length>=5) out.push({id:"steps",k:"walks",big:fmt(st7),title:"Low daily steps",body:"Under 5,000 a day. Walk after meals"});
  // deload: whole-body stall, rare by design
  if(inDeload()) out.unshift({id:"deload-on-"+P().deload.from,k:"stall",big:`Day ${deloadDay()}/7`,title:"Deload week",body:"~10% lighter, one less set, 2–3 reps in reserve",act:"End deload early",go:"deload-end"});
  else {const dd=deloadDue(); if(dd) out.unshift({id:"deload-due",k:"stall",big:`${dd.bad}/${dd.n} lifts`,title:"Time for a deload week",body:"Most lifts stalled. One lighter week to bounce back",act:"Start deload week",go:"deload"}); }
  // stalled lift
  // one stall card at most, and none while a deload is on or due (that card covers it)
  if(!out.some(o=>o.id.startsWith("deload"))) stallLoop: for(const S of Object.values(P().sessions)) for(const e of S.ex){const h=history(e[0]); if(!plateau(h)) continue; const tw=[Math.max(...h[h.length-1].sets.map(s=>s.w))];
    {out.push({id:"stall-"+e[0],k:"stall",big:wTxt(tw[0]),title:`${e[1].replace(" (each arm)","")} has stalled`,
      body:`No gain in ${stallN()} sessions. Push the last set closer to failure`}); break stallLoop}
    if(out.some(o=>o.id.startsWith("stall-"))) break stallLoop}
  const dd=new Date().getDate(); if(dd<=3&&all.length>=14) out.unshift({id:"monthly-"+today().slice(0,7),k:"trend",big:new Date().toLocaleDateString(undefined,{month:"short"}),title:"Monthly check-in",
    body:"Message Claude \"monthly check-in\""});
  out.push(...insights());
  // no repeats: a card shown on an earlier day rests for a few days (dismissed ones too), so other advice gets a turn.
  // Deload and today's sleep/heart-rate cards always show.
  const dis=LS.get("gym.dismiss."+me.id,{}), seen=LS.get("gym.seen."+me.id,{}), seenK=new Set();
  return out.filter(n=>{const ck=coolKey(n); if(seenK.has(ck)) return false; seenK.add(ck); if(dis[n.id]===today()) return false;
    const last=seen[ck]; if(!last||last===today()||ALWAYS.test(ck)) return true; return (T(today())-T(last))/864e5>=coolDays(ck)})}
const ALWAYS=/^(deload|sleep$|rhr$|monthly)/;
const coolKey=n=>String(n.id).replace(/-\d{4}-\d{2}(-\d{2})?$/,"");
const coolDays=ck=>/^ins-/.test(ck)?7:/^stall/.test(ck)?5:/^weigh/.test(ck)?2:3;
function markSeen(ns){const k="gym.seen."+me.id, seen=LS.get(k,{}); let ch=false; for(const n of ns){const ck=coolKey(n); if(seen[ck]!==today()){seen[ck]=today(); ch=true}} if(ch) LS.set(k,seen)}

/* ---------- insights: patterns in your own logs, one line each, only when there's enough data ---------- */
function insights(){const out=[], all=sortedDays(); if(all.length<10) return out; const pct=x=>Math.round(x*100);
  const mealsOn=ds=>MEALS&&MEALS.days&&MEALS.days[ds];
  const kT=ds=>(MEALS&&MEALS.byDay&&MEALS.byDay[ds]&&MEALS.byDay[ds].kcal)||(MEALS&&MEALS.targets&&MEALS.targets.kcal)||0;
  const last=n=>[...Array(n)].map((_,i)=>daysAgo(i+1));
  // 1. breakfast protein
  const bp=last(10).map(ds=>{const d=mealsOn(ds); if(!d) return null; let p=0,any=false; const sl=d.breakfast; if(sl&&!sl.auto){p+=sl.p||0; any=true}
    for(const x of d._x||[]) if(x.s==="breakfast"){p+=x.p||0; any=true} return any?p:null}).filter(v=>v!=null);
  if(bp.length>=4){const a=bp.reduce((x,y)=>x+y,0)/bp.length; if(a<20) out.push({id:"ins-breakfast",k:"protein",big:Math.round(a)+" g",title:"Light protein at breakfast",body:"Aim for 25–30 g: eggs, Greek yogurt or a shake"})}
  // 2. fuel on gym days vs rest days
  const fd=last(14).map(ds=>{const t=mealTot(ds), k=kT(ds); return t&&t.kcal>0&&k?{gym:trained(db.days[ds]),r:t.kcal/k}:null}).filter(Boolean);
  const g=fd.filter(x=>x.gym), r=fd.filter(x=>!x.gym), av=a=>a.reduce((x,y)=>x+y.r,0)/a.length;
  if(g.length>=3&&r.length>=2&&av(g)<0.85&&av(r)-av(g)>=0.1) out.push({id:"ins-fuel",k:"food",big:pct(av(g))+"%",title:"Under-fuelled on gym days",body:`${pct(av(g))}% of target vs ${pct(av(r))}% on rest days. Eat more around training`});
  // 3. weekend drift
  const wk=last(28).map(ds=>{const t=mealTot(ds); return t&&t.kcal>0?{we:[0,6].includes(new Date(ds+"T12:00").getDay()),k:t.kcal}:null}).filter(Boolean);
  const we=wk.filter(x=>x.we), wd=wk.filter(x=>!x.we), ak=a=>a.reduce((x,y)=>x+y.k,0)/a.length;
  if(we.length>=3&&wd.length>=6&&ak(we)-ak(wd)>=400) out.push({id:"ins-weekend",k:"food",big:"+"+fmt(Math.round(ak(we)-ak(wd))),title:"Weekends run high",body:`~${fmt(Math.round(ak(we)-ak(wd)))} kcal more than weekdays. Plan one weekend meal ahead`});
  // 4. most-skipped session (past 4 weeks of the rotation)
  if(P().rot){const miss={}; for(const ds of last(28)){if(ds<P().rot||inVac(ds)) continue; const c=schedFor(ds); if(c&&c!=="RUN"&&!trained(db.days[ds])) miss[c]=(miss[c]||0)+1}
    const top=Object.entries(miss).sort((a,b)=>b[1]-a[1])[0]; if(top&&top[1]>=3) out.push({id:"ins-skip-"+top[0],k:"trend",big:top[1]+"×",title:`${(P().sessions[top[0]]||{}).name||top[0]} keeps getting pushed`,body:"It waits for you each time. Try it earlier in the week"})}
  // 5. best and slowest lift over the last 6 weeks (this week's lifts only)
  const ids=[...new Set((P().week||[]).filter(Boolean).flatMap(k=>((P().sessions[k]||{}).ex||[]).map(e=>e[0])))], from=daysAgo(42), ch=[];
  for(const id of ids){const h=liftSeries(id).filter(p=>p.d>=from); if(h.length<4) continue; ch.push({id,c:h[h.length-1].v/h[0].v-1})}
  if(ch.length>=4){ch.sort((a,b)=>b.c-a.c); const nm=id=>{for(const S of Object.values(P().sessions)) for(const e of S.ex||[]) if(e[0]===id) return e[1]; return id};
    const top=ch[0], low=ch[ch.length-1];
    if(top.c>=0.08) out.push({id:"ins-win-"+top.id,k:"trend",big:"+"+pct(top.c)+"%",title:`${nm(top.id)} is your best mover`,body:"Up the most in 6 weeks. Keep the same approach"});
    if(low.c<=0.01) out.push({id:"ins-lag-"+low.id,k:"stall",big:(low.c>=0?"+":"")+pct(low.c)+"%",title:`${nm(low.id)} is lagging`,body:"Flat for 6 weeks. Try a rep range or variation swap"})}
  // 6. sleep vs PRs
  const bestSoFar={}, rows=[]; for(const ds of all){const D=db.days[ds]; if(!D.sets) continue; let pr=false;
    for(const [id,ss] of Object.entries(D.sets)){const v=best((ss||[]).filter(x=>x&&x.done&&x.w)); if(!(v>0)) continue; if(bestSoFar[id]&&v>bestSoFar[id]*1.005) pr=true; bestSoFar[id]=Math.max(bestSoFar[id]||0,v)}
    const sl=sleepOf(ds); if(sl>0&&ds>=daysAgo(90)) rows.push({good:sl>=7,pr})}
  const gs=rows.filter(r=>r.good), bs=rows.filter(r=>!r.good), rate=a=>a.filter(r=>r.pr).length/a.length;
  if(gs.length>=5&&bs.length>=5&&rate(gs)-rate(bs)>=0.2) out.push({id:"ins-sleep-pr",k:"sleep",big:pct(rate(gs))+"%",title:"You PR more after 7 h+ sleep",body:`${pct(rate(gs))}% of sessions vs ${pct(rate(bs))}% on short nights`});
  return out}
const ICONS={weigh:'<path d="M5 8h14l-1.6 11.2a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8z"/><path d="M9 12.5a3 3 0 0 1 6 0M12 12.5l1.5-1.5"/>',
 protein:'<path d="M12 3c3.6 0 6.2 5.2 6.2 9.4A6.2 6.2 0 0 1 5.8 12.4C5.8 8.2 8.4 3 12 3z"/><path d="M9.5 13.5a2.6 2.6 0 0 0 2.5 2.4"/>',
 walks:'<path d="M8.2 13.5c-1.6 0-2.4-2-2.4-4.2S6.8 5 8.4 5s2.6 2.1 2.6 4.3-1.2 4.2-2.8 4.2zM7 16.2l3.2-.4.4 2.2a1.6 1.6 0 0 1-3.2.4zM15.8 10.5c1.6 0 2.4 2 2.4 4.2s-1 4.3-2.6 4.3-2.6-2.1-2.6-4.3 1.2-4.2 2.8-4.2z"/>',
 behind:'<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M9 3.5v4M15 3.5v4M9.5 15h5"/>',
 trend:'<path d="M4 17l5-5 3.5 3L20 7.5"/><path d="M15 7.5h5v5"/>',
 food:'<path d="M9 3.5h6l-.6 3H9.6z"/><path d="M9.6 6.5 7.5 10v8.5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V10l-2.1-3.5"/><path d="M10.5 13.5h.01M13.5 13.5h.01M12 16h.01"/>',
 stall:'<path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/>'};
const LABEL={weigh:"Weight",protein:"Protein",walks:"Walks",behind:"This week",trend:"Trend",stall:"Lifts",food:"Food"};
// compact card: title + key number, one-line summary (first sentence) with small dots; tap to read the rest
function nudgeHTML(n,inSheet){const first=n.body||"", rest=n.more||""; // one line on the card; extra detail (if any) only when tapped
  const dots=n.dots?`<span class="dots" aria-label="Last ${n.dots.length} days">${n.dots.map(v=>`<i style="--v:${v}"></i>`).join("")}</span>`:"";
  return `<div class="nudge k-${n.k}${inSheet?" open":""}" data-nid="${esc(n.id)}" aria-expanded="${inSheet?"true":"false"}"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n.k]}</svg></div>
   <div class="sp"><div class="nh"><b>${esc(n.title)}</b>${n.big?`<span class="big">${esc(n.big)}</span>`:""}</div><div class="nl"><p class="sum">${esc(first)}</p>${dots}</div>
   ${rest?`<p class="more">${esc(rest)}</p>`:""}${n.act&&!inSheet?`<button class="act" data-go="${n.go}">${esc(n.act)}</button>`:""}</div>${inSheet?"":`<button class="x" data-dismiss="${esc(n.id)}" aria-label="Hide for today">✕</button>`}</div>`}
function onTrack(){const st=sortedDays()[0]||today(); const win=[1,2,3,4,5,6,7].map(daysAgo).filter(d=>d>=st);
  const pro=win.filter(proteinHit).length, wk=win.reduce((a,d)=>a+(db.days[d]?(db.days[d].walk1?1:0)+(db.days[d].walk2?1:0):0),0);
  const dow=(new Date().getDay()+6)%7; let done=0; for(let i=dow;i>=0;i--){const k=daysAgo(i); if(db.days[k]&&db.days[k].done) done++}
  return `<div class="card coach ok"><div class="coach-h"><span class="ok-ic">✓</span><div><h3>All on track</h3><p class="mute small" style="margin:0">Nothing to fix right now. Keep stacking days.</p></div></div>
   <div class="mini"><div><b>${done}</b><span>sessions this week</span></div><div><b>${pro}/${win.length}</b><span>protein days</span></div><div><b>${wk}</b><span>walks this week</span></div></div></div>`}
function renderCoach(){const ns=nudges(); const has=sortedDays().length>2; markSeen(ns.slice(0,3));
  $("#coach").innerHTML=ns.length?`<div class="card coach"><div class="coach-h"><h3>Coach</h3><span class="sp"></span><span class="pill">${ns.length} to look at</span></div>${ns.slice(0,3).map(n=>nudgeHTML(n,false)).join("")}${ns.length>3?`<p class="mute small" style="margin:8px 2px 0">${ns.length-3} more after these.</p>`:""}</div>`:(has?onTrack():"")}
function maybePopup(){const ns=nudges(); const k="gym.popped."+me.id; if(!ns.length||LS.get(k,null)===today()) return;
  $("#sheet-date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}); $("#sheet-list").innerHTML=ns.slice(0,3).map(n=>nudgeHTML(n,true)).join(""); markSeen(ns.slice(0,3)); $("#sheet").classList.add("on"); $("#sheet").setAttribute("aria-hidden","false"); LS.set(k,today())}
function closeSheet(){$("#sheet").classList.remove("on"); $("#sheet").setAttribute("aria-hidden","true")}
$("#sheet").addEventListener("click",e=>{if(e.target.id==="sheet"||e.target.id==="sheet-ok") closeSheet()});
$("#coach").addEventListener("click",e=>{const b=e.target.closest("button"); if(!b){const c=e.target.closest(".nudge"); if(c){c.classList.toggle("open"); c.setAttribute("aria-expanded",c.classList.contains("open"))} return}
  if(b.dataset.dismiss){const d=LS.get("gym.dismiss."+me.id,{}); d[b.dataset.dismiss]=today(); LS.set("gym.dismiss."+me.id,d); renderCoach(); return}
  if(b.dataset.go==="bw"){$("#bw").scrollIntoView({behavior:"smooth",block:"center"}); setTimeout(()=>$("#bw").focus(),350)}
  if(b.dataset.go==="deload"){P().deload={from:today()}; planChanged(); renderCoach(); renderToday(); toast("Deload week started. Weights are ~10% lighter for 7 days")}
  if(b.dataset.go==="deload-end"){if(b.dataset.sure!=="1"){b.dataset.sure="1"; b.textContent="Tap again to end it"; return} P().deload={from:P().deload.from,until:today()}; planChanged(); renderCoach(); renderToday(); toast("Deload ended. Back to your usual weights")}});

/* ---------- plan editor ---------- */
function planChanged(){P().t=Date.now(); persist()}
document.addEventListener("click",e=>{const b=e.target.closest("#dl-start"); if(!b) return; if(b.dataset.sure!=="1"){b.dataset.sure="1"; b.textContent="Tap again to start it"; return}
  P().deload={from:today()}; planChanged(); renderEditor(); renderCoach(); renderToday(); toast("Deload week started. Weights are ~10% lighter for 7 days")});
function stretchEditor(){const L=SL();
  return `<details class="sess" data-k="__stretch"><summary>Rest day: stretch &amp; yoga<span class="sp"></span><span class="mute small">${L.length} moves</span></summary>
   ${L.map((x,j)=>`<div class="exrow" data-j="${j}"><input data-st="name" value="${esc(x[0])}" aria-label="Stretch name">
     <div class="nums" style="grid-template-columns:minmax(0,1fr) minmax(0,3fr) 44px"><div><label>Seconds</label><input data-st="sec" type="number" inputmode="numeric" value="${x[1]}"></div>
     <div><label>Cue</label><input data-st="cue" value="${esc(x[2])}"></div><button class="x" data-st="del" aria-label="Remove">✕</button></div></div>`).join("")}
   <div class="row" style="margin-top:8px"><button data-st="add">Add stretch</button><span class="sp"></span><button class="ghost" data-st="reset">Reset to default</button></div></details>`}
function ensureStretch(){if(!P().stretch||!P().stretch.length) P().stretch=JSON.parse(JSON.stringify(STRETCH)); return P().stretch}
function renderEditor(){const pl=P();
  const dl=pl.deload, fmtDl=d=>new Date(d+"T12:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
  $("#editor").innerHTML=`<div class="card" style="margin-bottom:10px"><div class="row"><b>Deload week</b><span class="sp"></span><span class="mute small">${inDeload()?`On now, day ${deloadDay()} of 7`:dl&&dl.from?`Last: ${fmtDl(dl.from)}`:"Never"}</span></div>
    <p class="mute small" style="margin:6px 0 8px">~90% weight, one less set, 7 days. Suggested at most once a year.</p>
    ${inDeload()?"":`<button class="chip" id="dl-start">Start a deload week today</button>`}</div>`+stretchEditor()+Object.entries(pl.sessions).map(([k,s])=>`<details class="sess" data-k="${esc(k)}"><summary>${esc(s.name)}<span class="sp"></span><span class="mute small">${pl.week.map((w,i)=>w===k?dayLbl(i):"").filter(Boolean).join(" ")||`<b style="color:var(--bad,#c0392b)">⚠ no day, won't come up</b>`}</span></summary>
    <label class="small mute">Session name</label><input data-e="sname" value="${esc(s.name)}">
    <div class="days7"${pl.rot&&pl.week.length!==7?` style="grid-template-columns:repeat(${pl.week.length},1fr)"`:""}>${(pl.rot?pl.week:DAYS).map((d,i)=>`<button data-e="day" data-d="${i}" class="${pl.week[i]===k?"on":""}">${dayLbl(i)}</button>`).join("")}</div>${pl.rot?`<p class="mute small" style="margin:4px 0 0">Rotation, not weekdays: the days repeat in order, and a missed workout waits for you.</p>`:""}
    ${s.kind==="run"?`<p class="mute small">Follows the built-in plan: run/walk up to 5K over about 10 runs, then build to 10K.</p>`:""}${s.kind==="run"?"":s.ex.map((e,j)=>`<div class="exrow" data-j="${j}"><input data-e="name" value="${esc(e[1])}" aria-label="Exercise name">
      <div class="nums"><div><label>Start lb</label><input data-e="start" type="number" inputmode="decimal" value="${e[2]??""}" placeholder="—"></div>
      <div><label>Sets</label><input data-e="sets" type="number" inputmode="numeric" value="${e[3]}"></div>
      <div><label>Min reps</label><input data-e="lo" type="number" inputmode="numeric" value="${e[4]}"></div>
      <div><label>Max reps</label><input data-e="hi" type="number" inputmode="numeric" value="${e[5]}"></div>
      <button class="x" data-e="del" aria-label="Remove exercise">✕</button></div>
      <div class="swaps" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px"><span class="mute small">Swaps</span>${swapsOf(e[0]).map((v,q)=>`<span class="chip" style="min-height:28px;padding:0 4px 0 10px;gap:4px;display:inline-flex;align-items:center">${esc(v[1])}<button class="ghost" data-e="swdel" data-q="${q}" aria-label="Remove swap" style="min-height:24px;padding:0 6px">✕</button></span>`).join("")}
        <input data-sw="new" placeholder="Add a swap" style="flex:1;min-width:110px;max-width:180px;min-height:28px"><button class="ghost" data-e="swadd" style="min-height:28px;padding:0 10px">Add</button></div></div>`).join("")}
    <div class="row" style="margin-top:8px">${s.kind==="run"?"":`<button data-e="addex">Add exercise</button>`}<span class="sp"></span><button class="ghost" data-e="delsess">Remove session</button></div></details>`).join("")}
$("#editor").addEventListener("input",e=>{const t=e.target; if(t.dataset.sw) return; const sd=t.closest(".sess"); if(!sd) return;
  if(t.dataset.st){const L=ensureStretch(); const x=L[+t.closest(".exrow").dataset.j]; if(!x) return; if(t.dataset.st==="name") x[0]=t.value; else if(t.dataset.st==="sec") x[1]=Math.max(10,Math.min(600,+t.value||30)); else if(t.dataset.st==="cue") x[2]=t.value; planChanged(); return} const S=P().sessions[sd.dataset.k]; const f=t.dataset.e;
  if(f==="sname"){S.name=t.value; sd.querySelector("summary").firstChild.textContent=t.value}
  else {const row=t.closest(".exrow"); const ex=S.ex[+row.dataset.j]; if(!ex) return;
    if(f==="name"){ex[1]=t.value} else if(f==="start"){ex[2]=t.value===""?null:+t.value; clearTimeout(heroT); heroT=setTimeout(()=>renderHero(false),400)} else if(f==="sets"){ex[3]=Math.max(1,Math.min(8,+t.value||1))} else if(f==="lo"){ex[4]=+t.value||1} else if(f==="hi"){ex[5]=+t.value||1}}
  planChanged()});
$("#editor").addEventListener("click",e=>{const sb=e.target.closest("button[data-st]");
  if(sb){const L=ensureStretch(); const f=sb.dataset.st;
    if(f==="del") L.splice(+sb.closest(".exrow").dataset.j,1); else if(f==="add") L.push(["New stretch",60,"Describe the move"]); else if(f==="reset") P().stretch=JSON.parse(JSON.stringify(STRETCH));
    planChanged(); renderEditor(); const d=$('#editor details[data-k="__stretch"]'); if(d) d.open=true; return}
  const b=e.target.closest("button[data-e]"); if(!b) return; const sd=b.closest(".sess"); const k=sd.dataset.k; const pl=P(); const S=pl.sessions[k]; const f=b.dataset.e;
  if(f==="swdel"||f==="swadd"){const row=b.closest(".exrow"), ex=S.ex[+row.dataset.j]; if(!ex) return; pl.swaps=pl.swaps||{}; const L=(pl.swaps[ex[0]]=swapsOf(ex[0]).map(v=>v.slice()));
    if(f==="swdel") L.splice(+b.dataset.q,1);
    else {const inp=row.querySelector('input[data-sw="new"]'), nm=(inp.value||"").trim(); if(!nm){toast("Type the exercise name first"); return}
      const id="sw_"+nm.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"").slice(0,24); if(L.some(v=>v[0]===id||v[1].toLowerCase()===nm.toLowerCase())){toast("Already a swap"); return} L.push([id,nm,null]); toast(`${nm} added as a swap for ${ex[1]}`)}
    planChanged(); renderEditor(); const d2=document.querySelector(`#editor details.sess[data-k="${k}"]`); if(d2) d2.open=true; return}
  if(f==="day"){const i=+b.dataset.d, was=pl.week[i]; pl.week[i]=was===k?null:k; const nm=s=>(pl.sessions[s]||{}).name||s;
    if(was===k&&!pl.week.includes(k)) toast(`${nm(k)} has no day now, so it won't come up. Tap ${dayLbl(i)} again to put it back`);
    else if(was&&was!==k&&!pl.week.includes(was)) toast(`${dayLbl(i)} was ${nm(was)}. That session has no day now`)}
  else if(f==="del"){S.ex.splice(+b.closest(".exrow").dataset.j,1)}
  else if(f==="addex"){if(S.ex.length>=7){toast("7 exercises max per session. Remove one first"); return} S.ex.push(["ex_"+Date.now().toString(36),"New exercise",null,3,8,12])}
  else if(f==="delsess"){if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Tap again to remove";return} delete pl.sessions[k]; pl.dead={...(pl.dead||{}),[k]:Date.now()}; pl.week=pl.week.map(w=>w===k?null:w)}
  planChanged(); const open=[...$$("#editor details[open]")].map(d=>d.dataset.k); renderEditor(); open.forEach(o=>{const d=$(`#editor details[data-k="${CSS.escape(o)}"]`); if(d) d.open=true})});

/* ---------- nav + actions ---------- */
document.addEventListener("input",e=>{const t=e.target; if(t.id==="run-km"||t.id==="run-min"){const D=day(); D.run=D.run||{}; D.run[t.id==="run-km"?"km":"min"]=t.value===""?null:+t.value; if(!D.session) D.session=curSession().c; touch(AD()); persist(); return} if(t.dataset&&t.dataset.f&&t.closest("#session")) setVal(t.dataset.id,+t.dataset.i,t.dataset.f,t.value)});
document.addEventListener("click",e=>{const b=e.target.closest("button"); if(!b||!me) return;
  if(b.dataset.v2){$(`nav button[data-v="${b.dataset.v2}"]`).click(); return}
  if(b.dataset.v){$$("nav button").forEach(x=>x.classList.toggle("on",x.dataset.v===b.dataset.v&&!x.classList.contains("who"))); $$(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+b.dataset.v)); window.scrollTo(0,0);
    if(b.dataset.v==="progress") renderProgress(); if(b.dataset.v==="recovery") renderRecoveryTab(); if(b.dataset.v==="settings"){renderHealthGuide(); renderVacSettings(); renderCycSettings()} if(b.dataset.v==="today"){pick=null;viewDay=null;renderToday()} if(b.dataset.v==="settings") renderEditor(); return}
  if(b.dataset.day){const n=+b.dataset.day; const cur=T(AD())+n*864e5; if(cur>T(today())||cur<T(today())-14*864e5) return; viewDay=iso(new Date(cur)); if(viewDay===today()) viewDay=null; pick=null; renderToday(); return}
  if(b.dataset.s){pick=b.dataset.s; const D=day(); if(!D.done){D.session=pick==="REST"?"REST":pick; D.pick=1; touch(AD()); persist()} renderToday(); return}
  if(b.dataset&&b.dataset.nset){const id=b.dataset.nset, D=day(), c=curSession().c, S=c&&P().sessions[c], ex=S&&sessEx(S,D).map(exFor).find(e=>e[0]===id); if(!ex) return;
    const n=Math.max(1,Math.min(8,setsToday(ex,D)+(+b.dataset.d))); D.nset=D.nset||{}; if(n===rampSets(ex[3])) delete D.nset[id]; else D.nset[id]=n;
    if(D.sets[id]&&D.sets[id].length>n&&!D.sets[id].slice(n).some(x=>x&&x.done)) D.sets[id].length=n; touch(AD()); persist(); renderToday(); return}
  if(b.dataset.note&&b.closest("#session")){saveNote(); const id=b.dataset.note,i=+b.dataset.i; noteEd=noteEd&&noteEd.id===id&&noteEd.i===i?null:{id,i}; anchored(()=>renderToday()); if(noteEd) setTimeout(()=>{const el=document.getElementById("note-in"); if(el) el.focus()},30); return}
  if(b.dataset.nchip){const el=document.getElementById("note-in"); if(el){el.value=el.value&&!el.value.includes(b.dataset.nchip)?el.value+", "+b.dataset.nchip.toLowerCase():el.value||b.dataset.nchip; el.focus()} return}
  if(b.dataset.notedone){saveNote(); noteEd=null; anchored(()=>renderToday()); return}
  if(b.classList.contains("tick")&&b.closest("#session")){const id=b.dataset.id,i=+b.dataset.i,sets=b.parentElement;
    const q=f=>sets.querySelector(`input[data-id="${CSS.escape(id)}"][data-i="${i}"][data-f="${f}"]`); const w=q("w").value,r=q("r").value;
    const fl=isFail(id), was=!!((day().sets[id]||[])[i]||{}).done; if(!was&&!r&&!fl){toast("Enter your reps first");return} if(!was&&!(+w>0)&&fl){toast("Enter the weight first");return}
    setVal(id,i,"w",w); if(shownSession&&!inVac()) day().session=shownSession; const S=day().sets[id][i]; if(r) S.r=Number(r); else delete S.r; if(fl) S.fail=1; else delete S.fail; S.done=!was; S.t=Date.now(); touch(AD()); persist(); if(S.done) watchNudge(); b.classList.toggle("on",S.done); if(S.done&&!viewDay){ if(allSetsDone()){stopRest(); toast("Last set done. Tap Finish workout")} else startRest(id) } else if(!S.done) stopRest(); return}
  if(b.dataset.h){const D=day(); D[b.dataset.h]=!D[b.dataset.h]; touch(AD()); persist(); b.classList.toggle("on",D[b.dataset.h]); renderHero(); renderCoach(); return}
  if(b.dataset.how){const el=document.querySelector(`.howto[data-howto="${CSS.escape(b.dataset.how)}"]`); if(el){el.hidden=!el.hidden; b.classList.toggle("on",!el.hidden)} return}
  if(b.id==="rt-skip"){stopRest(); return}
  if(b.id==="rt-add"){rtEnd+=30000; tickRest(); return}
  if(b.id==="reopen"){const D=day(); D.done=false; touch(AD()); persist(); renderToday(); toast("Session reopened"); return}
  if(b.id==="finish") return finish();
  if(b.id==="finish-run") return finishRun();
  if(b.id==="st-go"){ if(stT){clearInterval(stT);stT=null;b.textContent="Resume";return} if(stI<0){stI=0;stLeft=SL()[0][1]} stEnd=Date.now()+stLeft*1000; stT=setInterval(stretchTick,500); b.textContent="Pause"; updStretch(); return}
  if(b.id==="st-done"){ if(stT){clearInterval(stT);stT=null} stI=-1; return stretchDone()}
  if(b.dataset.feel){const D=day(); D.run=D.run||{}; D.run.feel=b.dataset.feel; if(!D.session) D.session=curSession().c; touch(AD()); persist(); $$("[data-feel]").forEach(x=>x.classList.toggle("on",x===b)); return}
  if(b.id==="bw-save"){const v=parseFloat($("#bw").value); if(!(v>30&&v<200)){toast("Enter your weight in kg");return} day().bw=v; touch(AD()); persist(); renderToday(); toast(`Saved ${fmt(v,1)} kg`); return}
  if(b.id==="tok-save"){saveTok(); sync(true); return}
  if(b.id==="sync-now") return sync(true);
  if(b.id==="add-sess"){const k="S"+Date.now().toString(36); P().sessions[k]={name:"New session",ex:[]}; planChanged(); renderEditor(); const d=$(`#editor details[data-k="${k}"]`); if(d) d.open=true; return}
  if(b.dataset&&b.dataset.sleep){const D=day(today()); D.sleep=+b.dataset.sleep; touch(today()); persist(); renderRecovery(); renderCoach&&renderCoach(); toast(`Saved ${b.dataset.sleep} h. Recovery updated`); return}
  if(b.id==="app-update"){b.textContent="Updating…"; (async()=>{try{await sync(false)}catch(e){} try{for(const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); for(const k of await caches.keys()) await caches.delete(k)}catch(e){} location.replace(location.pathname+"?v="+Date.now())})(); return}
  if(b.dataset&&b.dataset.bk!==undefined){const D=day(); D.bk=D.bk||{}; if(b.dataset.bkid) D.bk[b.dataset.bk]=b.dataset.bkid; else delete D.bk[b.dataset.bk]; touch(AD()); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.var){const D=day(); const has=Object.values(D.sets||{}).length; (D.var=D.var||{})[b.dataset.var]=b.dataset.varid; (db.varPref=db.varPref||{})[b.dataset.var]=b.dataset.varid; touch(AD()); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.cyc){const D=day(); const m=cycMode(); D.cyc=b.dataset.cyc; touch(AD()); persist(); renderToday(); toast(b.dataset.cyc==="normal"?"Normal session":"Lighter session"); return}
  if(b.id==="cyc-today"||b.id==="cyc-add"){const d=b.id==="cyc-today"?today():$("#cyc-date").value; if(!d){toast("Pick a date");return} const c=P().cycle=cyc()||{starts:[],len:28,per:5};
    c.len=+$("#cyc-len").value||c.len; c.per=+$("#cyc-per").value||c.per; c.starts=[...(c.starts||[]).filter(x=>Math.abs(dDiff(x,d))>=10),d].sort(); // a start within 10 days replaces the old one (a correction)
    P().t=Date.now(); persist(); renderCycSettings(); renderToday(); toast("Saved. Workouts adjust automatically"); return}
  if(b.dataset&&b.dataset.cycdel){const c=cyc(); if(c){c.starts=c.starts.filter(x=>x!==b.dataset.cycdel); P().t=Date.now(); persist(); renderCycSettings(); renderToday()} return}
  if(b.id==="vac-save"){const f=$("#vac-from").value, t=$("#vac-to").value; if(!f||!t||t<f){toast("Pick a start and end date");return} P().vacation={...(P().vacation||{}),from:f,to:t}; P().t=Date.now(); persist(); renderVacSettings(); renderCycSettings(); renderToday(); toast("Vacation set. Enjoy it"); return}
  if(b.id==="vac-end"){const v=vac(), t=today(); if(v&&v.from<=t&&v.to>=t){P().vacation={...v,from:v.from,to:daysAgo(1)}; if(P().vacation.to<v.from) P().vacation=null} else P().vacation=null; P().t=Date.now(); persist(); renderVacSettings(); renderToday(); toast("Welcome back. Plan's back on"); return}
  if(b.id==="vac-done"){const D=day(); D.vacDone=!D.vacDone; const n=Math.round((T(AD())-T(vac().from))/864e5); D.vacW=D.vacDone?VAC[D.vacAlt!=null?D.vacAlt:((n%VAC.length)+VAC.length)%VAC.length].t:undefined; if(!D.vacW) delete D.vacW; touch(AD()); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.skip&&!b.classList.contains("go")){b.classList.add("go"); const ex=b.closest(".ex"); if(ex){ex.style.height=ex.offsetHeight+"px"; requestAnimationFrame(()=>ex.classList.add("binning"))} setTimeout(()=>b.click(),380); return}
  if(b.dataset&&b.dataset.skip){const D=day(), id=b.dataset.skip; D.skip=[...new Set([...(D.skip||[]),id])];
    // drop anything typed but not ticked for it; sets you already ticked stay in your log
    for(const k of Object.keys(D.sets||{})) if(k===id||VAR_OF[k]&&VAR_OF[k][0]===id||swapsOf(id).some(v=>v[0]===k)){const kept=(D.sets[k]||[]).filter(x=>x&&x.done); if(kept.length) D.sets[k]=kept; else delete D.sets[k]}
    touch(AD()); persist(); renderToday(); toast("Skipped for today"); return}
  if(b.dataset&&b.dataset.unskip){const D=day(); D.skip=(D.skip||[]).filter(x=>x!==b.dataset.unskip); /* an empty list, never deleted, so the restore wins every sync */ touch(AD()); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.wu){P().wu=b.dataset.wu; P().t=Date.now(); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.vgym){const D=day(); D.session=b.dataset.vgym; D.vg=1; pick=null; touch(AD()); persist(); renderToday(); return}
  if(b.id==="vac-quick"){const D=day(); delete D.session; pick=null; touch(AD()); persist(); renderToday(); return}
  if(b.id==="vex-add"){const nm=($("#vex-name").value||"").trim(); if(!nm){$("#vex-name").focus(); return} const D=day(); D.vex=[...(D.vex||[]),{id:"vx_"+Date.now().toString(36),name:nm}]; D.vg=1; touch(AD()); persist(); renderToday(); return}
  if(b.dataset&&b.dataset.rn){const id=b.dataset.rn, h=b.closest("h3"); h.innerHTML=`<input data-rnin="${esc(id)}" value="${esc(rnOf(id)||nameOf(id)||"")}" style="width:100%;font:inherit">`; const i=h.querySelector("input"); i.focus(); i.select(); return}
  if(b.dataset&&b.dataset.vacalt!=null){const D=day(); D.vacAlt=+b.dataset.vacalt; if(D.vacDone) D.vacW=VAC[D.vacAlt].t; touch(AD()); persist(); renderToday(); return}
  if(b.id==="act-add"){actForm={type:"Basketball",min:60,int:"moderate"}; renderExtra(); return}
  if(b.id==="act-cancel"){actForm=null; renderExtra(); return}
  if(b.dataset&&b.dataset.actType){actForm.type=b.dataset.actType; renderExtra(); return}
  if(b.dataset&&b.dataset.actInt){actForm.int=b.dataset.actInt; renderExtra(); return}
  if(b.id==="act-save"){const f=actForm; const min=Math.round(+($("#act-min").value||0)); if(!(min>0&&min<=600)){toast("Enter the minutes");return}
    const label=f.type==="Other"?(($("#act-label")||{}).value||"").trim()||"Activity":f.type; const D=day(); (D.extra=D.extra||[]).push({type:f.type,label,min,int:f.int,kcal:actKcal(f.type,min,f.int)});
    touch(AD()); persist(); actForm=null; renderExtra(); renderRecovery(); toast(`Logged ${label}. Meal targets will update`); return}
  if(b.dataset&&b.dataset.actDel!=null){const D=day(); (D.extra||[]).splice(+b.dataset.actDel,1); touch(AD()); persist(); renderExtra(); renderRecovery(); return}
  if(b.id==="tok-copy"){if(!cfg.token){toast("Save your token first");return} navigator.clipboard.writeText(cfg.token).then(()=>toast("Copied. In the cookbook, open Settings and tap Paste"),()=>toast("Couldn't copy"));return}
  if(b.id==="logout"){clearTimeout(syncT); const go=()=>{LS.set("gym.who",null); me=null; db=null; showLogin()}; if(cfg.token){b.textContent="Saving…"; sync(false).finally(()=>{b.textContent="Switch profile"; go()})} else go(); return}
  if(b.id==="copy"){navigator.clipboard.writeText(JSON.stringify(db)).then(()=>toast("Copied"),()=>toast("Couldn't copy")); return}
  if(b.id==="import-btn"){const ta=$("#import"); if(ta.hidden){ta.hidden=false;ta.focus();return}
    try{db=merge(db,JSON.parse(ta.value)); persist(); ta.value=""; ta.hidden=true; toast("Imported"); renderToday()}catch(err){toast("That doesn't look like exported data")} return}
});
function renderHealthGuide(){const el=$("#health-guide"); if(!el||!me) return;
  el.innerHTML=`<p class="mute small">The <b>Gym Health</b> shortcut sends last night's sleep, HRV, resting heart rate, steps and exercise minutes here once a day. Needs an Apple Watch.</p>
  <ol class="guide">
   <li>Add the <b>Gym Health</b> shortcut file (signed on the Mac, AirDropped). Paste your GitHub token when it asks.</li>
   <li>Tap it once and allow Health access.</li>
   <li><b>Shortcuts → Automation → + → Time of Day</b>: 9:00 AM, Daily, <b>Run Immediately</b> → <b>Gym Health</b>.</li></ol>
  <p class="mute small">Health is only readable while the phone is unlocked; if 9 AM misses, iOS notifies you and one tap runs it.</p>`}
function saveTok(){cfg.token=$("#tok").value.trim(); cfg.repo=$("#repo").value.trim()||"vivic04/gym-data"; LS.set("gym.cfg",cfg)}

/* ---------- GitHub sync ---------- */
// one day from two devices: the newer copy wins for everything else, but logged sets are combined set by set:
// each tick/untick stamps the set (t), so the later tap wins either way (an untick sticks); unstamped sets keep the ticked one,
// so a phone that only touched the day can't wipe a workout logged on the other
function mergeSets(a,b){if(!Array.isArray(b)) return a; if(!Array.isArray(a)) return b; let n=a.length; for(let j=a.length;j<b.length;j++) if(b[j]&&b[j].done) n=j+1;
  const out=[]; for(let i=0;i<n;i++){const x=a[i],y=b[i]; const tx=(x&&x.t)||0, ty=(y&&y.t)||0; out[i]=!y?x:!x?y:tx!==ty?(tx>ty?x:y):(y.done&&!x.done&&!tx?y:x)} return out}
function mergeDay(x,y){if(!x) return y; if(!y) return x; const nw=(y.t||0)>(x.t||0), N=nw?y:x, O=nw?x:y;
  const cnt=a=>(a||[]).filter(s=>s&&s.done).length, sets={...(O.sets||{})};
  for(const [id,arr] of Object.entries(N.sets||{})) sets[id]=mergeSets(arr,sets[id]);
  // The newer copy is the truth for everything except sets (merged set by set above), so anything it removed stays
  // removed: a restored exercise, a cleared session, a dropped variation. Only flags that are never removed carry over.
  const out={...N,sets}; for(const k of ["watchNudged"]) if(O[k]&&!(k in N)) out[k]=O[k];
  if(O.done&&!N.done&&Object.values(O.sets||{}).some(a=>cnt(a))) {out.done=O.done; if(O.session) out.session=O.session; if(O.sessionName) out.sessionName=O.sessionName}
  return out}
// quarterly reviews: merge each quarter field by field, and once "seen" flags are set they stay set on every device
function mergeWraps(A,B){A=A||{}; B=B||{}; const o={};
  for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const x=A[k]||{}, y=B[k]||{}, nx=(x.at||"")>=(y.at||"");
    o[k]={...(nx?y:x),...(nx?x:y)}; for(const f of ["seen","seenDone","final"]) if(x[f]||y[f]) o[k][f]=true} return o}
function merge(a,b){if(!b) return a; const out={...a,wraps:mergeWraps(a.wraps,b&&b.wraps),varPref:{...((b&&b.varPref)||{}),...(a.varPref||{})},days:{...a.days},names:{...(a.names||{}),...(b.names||{})}};
  for(const [d,v] of Object.entries(b.days||{})) out.days[d]=mergeDay(out.days[d],v);
  // plan: the newer one wins field by field, but anything the newer device simply doesn't have yet (a session, the vacation,
  // a setting) is kept from the other side, so an out-of-date phone or iPad can't wipe the real plan. Deleted sessions are remembered in plan.dead.
  if(b.plan&&b.plan.sessions&&a.plan&&a.plan.sessions){const nb=(b.plan.t||0)>(a.plan.t||0), N=nb?b.plan:a.plan, O=nb?a.plan:b.plan;
    const dead={...(O.dead||{}),...(N.dead||{})}, sessions={...O.sessions,...N.sessions}; for(const k in dead) delete sessions[k];
    out.plan={...O,...N,sessions,...(Object.keys(dead).length?{dead}:{})}}
  else if(b.plan&&b.plan.sessions&&!(a.plan&&a.plan.sessions)) out.plan=b.plan;
  if(b.profile&&((b.profile.t||0)>((a.profile&&a.profile.t)||0))) out.profile=b.profile; return out}
const b64e=s=>btoa(unescape(encodeURIComponent(s))), b64d=s=>decodeURIComponent(escape(atob(s.replace(/\n/g,""))));
const api=p=>`https://api.github.com/repos/${cfg.repo||"vivic04/gym-data"}/contents/${p}`;
const HDR=()=>({Authorization:`Bearer ${cfg.token}`,Accept:"application/vnd.github+json"});
async function getFile(pid){const r=await fetch(api(`logs/${pid}.json`),{headers:HDR(),cache:"no-store"});
  if(r.status===404) return {sha:null,data:null}; if(!r.ok) throw new Error(r.status===401?"Token rejected":r.status===403?"Token can't access that repo":`GitHub error ${r.status}`);
  const j=await r.json(); return {sha:j.sha,data:JSON.parse(b64d(j.content))}}
let HEALTH={}, MEALS=null;
async function getJSON(path){try{const r=await fetch(api(path),{headers:HDR(),cache:"no-store"}); if(!r.ok) return null; const j=await r.json(); return JSON.parse(b64d(j.content))}catch(e){return null}}
async function pullExtras(){ if(!cfg.token||!me) return; const pid=me.id; const gone=()=>!me||me.id!==pid;
  const ds=[...Array(30)].map((_,i)=>daysAgo(i)), cache=LS.get("gym.hraw."+pid,{})||{};
  // 0 = no file that day (cached), undefined = network trouble (not cached, retried next time)
  const getH=async p=>{try{const r=await fetch(api(p),{headers:HDR(),cache:"no-store"}); if(r.status===404) return 0; if(!r.ok) return undefined; const j=await r.json(); return JSON.parse(b64d(j.content))}catch(e){return undefined}};
  const got=await Promise.all(ds.map((d,i)=>i>=2&&d in cache?Promise.resolve(cache[d]):getH(`health/${pid}/${d}.json`).then(h=>{if(i>=2&&h!==undefined) cache[d]=h; return h})));
  LS.set("gym.hraw."+pid,Object.fromEntries(Object.entries(cache).filter(([d])=>d>=daysAgo(40))));
  const num=v=>{const t=String(Array.isArray(v)?v[0]:v??"").trim(), hm=t.match(/^(\d+):(\d{2})(?::(\d{2}))?$/); if(hm) return (+hm[1])+(+hm[2])/60+(+(hm[3]||0))/3600; const n=parseFloat(t.replace(/,/g,"")); return isFinite(n)?n:null};
  if(gone()) return; HEALTH={}; got.forEach((h,i)=>{if(h){const o={}; for(const k of ["sleep_h","steps","rhr","weight_kg","active_kcal","hrv","exercise_min"]){let n=num(h[k]); if(k==="sleep_h"&&n>24) n=n>1440?n/3600:n/60; if(n!=null&&n>0) o[k]=k==="sleep_h"?Math.round(n*10)/10:Math.round(n*10)/10} HEALTH[ds[i]]=o}}); LS.set("gym.health."+pid,HEALTH);
  // weight from a smart scale fills in a missing weigh-in
  let changed=false; for(const [d,h] of Object.entries(HEALTH)){ if(h.weight_kg>30&&h.weight_kg<200&&!(db.days[d]&&db.days[d].bw)){ day(d).bw=+(+h.weight_kg).toFixed(1); day(d).t=Date.now(); changed=true } }
  if(changed) persist();
  const mj=await getJSON(`meals/${pid}.json`); if(gone()) return; MEALS=mj; LS.set("gym.meals."+pid,MEALS); pushSignals();
  if($("#v-today").classList.contains("on")) {if(typing()) pendingRender=true; else anchored(()=>{renderRecovery(); renderMeals(); renderCoach()})} if($("#v-recovery").classList.contains("on")) renderRecoveryTab()}
/* ---------- signals for the cookbook: what you're training, how recovered you are, weight trend ---------- */
function runMinutes(st){if(!st) return 30; if(st.min) return st.min; const k=st.t.match(/([\d.]+)\s*(?:km|K)\b/); return k?Math.round(+k[1]*7):30}
function kindOf(c){if(!c||c==="REST") return "rest"; if(c==="RUN") return "run"; const n=((P().sessions[c]||{}).name||c); return /lower|leg/i.test(n)||/^L/.test(c)?"lower":"upper"}
function signals(){const R0=readiness(); const h={...(HEALTH[today()]||HEALTH[daysAgo(1)]||{})}; if(!h.sleep_h&&sleepOf(today())) h.sleep_h=sleepOf(today());
  const week=P().week.map(c=>({code:c||null,name:c?((P().sessions[c]||{}).name||c):"Rest",kind:kindOf(c)}));
  const td=day(today()); const pre=preStart(today()); const ok=sessionKept(td); // a session you picked or started today counts right away, not only once finished const preDays=P().preDays&&P().start&&today()<P().start?Object.fromEntries(Object.entries(P().preDays).map(([k,c])=>[k,{code:c,name:(P().sessions[c]||{}).name||c,kind:kindOf(c)}])):null;
  const todayKind=ok?kindOf(td.session):pre?(preDays?(preDays[today()]||{kind:"rest"}).kind:null):kindOf(schedFor(today()));
  const sched=P().rot?Object.fromEntries([...Array(14)].map((_,i)=>{const ds=addD(today(),i), c=schedFor(ds); return [ds,{code:c||null,name:c?((P().sessions[c]||{}).name||c):"Rest",kind:kindOf(c)}]})):null;
  // what each of the last 14 days actually was, so the cookbook fuels the real day (a skipped day is a rest day, a swapped one is what you did)
  const done=Object.fromEntries([...Array(14)].map((_,i)=>{const ds=daysAgo(i+1), D=db.days[ds]; const c=D&&D.session&&D.session!=="REST"&&trained(D)?D.session:D&&D.run?"RUN":null;
    return [ds,c?{code:c,name:(P().sessions[c]||{}).name||(c==="RUN"?"Run":c),kind:kindOf(c)}:{code:null,name:"Rest",kind:"rest"}]}));
  const last7=[1,2,3,4,5,6,7].map(daysAgo).filter(d=>db.days[d]&&db.days[d].done).length;
  const vol=n=>{let v=0; for(let i=0;i<n;i++){const D=db.days[daysAgo(i)]; if(!D||!D.sets) continue; for(const [id,arr] of Object.entries(D.sets)) for(const x of arr||[]) if(x&&x.done&&x.w>0&&x.r>0) v+=realW(id,x.w)*x.r} return v};
  const v7=vol(7), v28=vol(28)/4;
  const bws=sortedDays().filter(d=>db.days[d].bw); let trend=null, kg=null;
  if(bws.length){const last=bws[bws.length-1]; kg=+(weekAvg(last)||db.days[last].bw).toFixed(1);
    const old=bws.filter(d=>d<=iso(new Date(new Date(last+"T12:00")-21*864e5))); const ref=old.length?old[old.length-1]:bws[0];
    const weeks=(new Date(last+"T12:00")-new Date(ref+"T12:00"))/(7*864e5); if(weeks>=2) trend=+((kg-(weekAvg(ref)||db.days[ref].bw))/weeks).toFixed(2)}
  const st=RP()[runStep()]; const runMin=runMinutes(st);
  const extra={}; for(const i of [0,1,2]){const ds=daysAgo(i),xs=(db.days[ds]&&db.days[ds].extra)||[]; if(xs.length) extra[ds]={kcal:xs.reduce((a,x)=>a+x.kcal,0),label:xs.map(x=>`${x.label||x.type} ${x.min} min`).join(" + ")}}
  return {person:me.id,date:today(),vacation:vac(),extra,tz:(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return null}})(),start:P().start||null,preDays,week,sched,done,todayKind,todaySession:ok?{code:td.session,name:(P().sessions[td.session]||{}).name||td.session,kind:kindOf(td.session)}:null,
    readiness:R0?{v:R0.v,label:R0.label,f:Object.fromEntries(R0.F.filter(x=>x.w>0).map(x=>[x.k,x.v]))}:null, sleep_h:h.sleep_h||null, sleep_avg7:hAvg("sleep_h",7)?+hAvg("sleep_h",7).toFixed(1):null,
    load:{sessions7:last7,volume7:Math.round(v7),volume28avg:Math.round(v28)}, weight:{kg,trend_kg_per_week:trend}, run:{next:st?st.t:null,minutes:runMin}}}
async function pushSignals(){ if(!cfg.token||!me) return; try{const sig=signals(); const key="gym.sig."+me.id, body=JSON.stringify(sig);
  if(LS.get(key,"")===body) return; const path=`signals/${me.id}.json`;
  const g=await fetch(api(path),{headers:HDR(),cache:"no-store"}); const sha=g.ok?(await g.json()).sha:undefined;
  const r=await fetch(api(path),{method:"PUT",headers:HDR(),body:JSON.stringify({message:`${me.name}: signals ${today()}`,content:b64e(JSON.stringify({...sig,updated:new Date().toISOString()},null,1)),sha})});
  if(r.ok) LS.set(key,body)}catch(e){}}
let syncT=null,syncing=false;
function scheduleSync(){clearTimeout(syncT); syncT=setTimeout(()=>sync(false),4000)}
function setPill(state,msg){const p=$("#sync-pill"); p.innerHTML=`<span class="dot ${state}"></span>`; p.append(document.createTextNode(state==="ok"?"Synced":state==="bad"?"Not synced":"On phone")); $("#sync-detail").textContent=msg||""}
/* ---------- yearly archive: the live file on GitHub keeps this year + the last 120 days; older years live in logs/<id>-<year>.json.
   The phone keeps everything, so history, PRs and the strength class are unaffected. ---------- */
const liveFrom=()=>{const y=today().slice(0,4)+"-01-01", c=daysAgo(120); return y<c?y:c};
const sig=o=>{const t=JSON.stringify(o); let h=0; for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))|0; return t.length+":"+h};
let archPulled={};
async function pullArchives(){ if(archPulled[me.id]) return; const r=await fetch(api("logs"),{headers:HDR(),cache:"no-store"}); if(!r.ok) return;
  const files=(await r.json()).filter(f=>new RegExp(`^${me.id}-\\d{4}\\.json$`).test(f.name)); let changed=false;
  for(const f of files){ const key=`gym.archsha.${me.id}.${f.name}`; if(LS.get(key,"")===f.sha) continue;
    const g=await fetch(api(`logs/${f.name}`),{headers:HDR(),cache:"no-store"}); if(!g.ok) continue; const j=await g.json(); const a=JSON.parse(b64d(j.content));
    for(const [d,v] of Object.entries(a.days||{})) if(!db.days[d]||(v.t||0)>(db.days[d].t||0)){db.days[d]=v; changed=true}
    LS.set(key,f.sha) }
  archPulled[me.id]=true; if(changed){LS.set("gym.v2."+me.id,db)} }
async function pushArchives(){ const cut=liveFrom(), byYear={};
  for(const [d,v] of Object.entries(db.days)) if(d<cut) (byYear[d.slice(0,4)]=byYear[d.slice(0,4)]||{})[d]=v;
  for(const [y,days] of Object.entries(byYear)){ const key=`gym.archsig.${me.id}.${y}`, sg=sig(days); if(LS.get(key,"")===sg) continue;
    const path=`logs/${me.id}-${y}.json`; const g=await fetch(api(path),{headers:HDR(),cache:"no-store"}); let sha, have={};
    if(g.ok){const j=await g.json(); sha=j.sha; have=JSON.parse(b64d(j.content)).days||{}} else if(g.status!==404) throw new Error(`Archive read failed (${g.status})`);
    const merged={...have}; for(const [d,v] of Object.entries(days)) if(!merged[d]||(v.t||0)>=(merged[d].t||0)) merged[d]=v;
    const body=JSON.stringify({person:me.id,year:+y,days:merged,updated:new Date().toISOString()},null,1);
    const p=await fetch(api(path),{method:"PUT",headers:HDR(),body:JSON.stringify({message:`${me.name}: archive ${y}`,content:b64e(body),sha})});
    if(!p.ok) throw new Error(`Archive save failed (${p.status})`); LS.set(key,sig(merged)===sg?sg:sig(days)) } }
async function sync(loud){if(!me) return; if(!cfg.token){setPill("","Add a token to back up your log and share it with Claude."); return} if(syncing) return; syncing=true;
  try{const {sha,data}=await getFile(me.id); const before=JSON.stringify(db.days[AD()]||null);
    db=merge(merge(blank(me.id),data||{}),db); db=merge(db,data); migrate(db); const fromOther=JSON.stringify(db.days[AD()]||null)!==before; await pullArchives(); LS.set("gym.v2."+me.id,db); // fromOther: only what the merge itself changed
    await pushArchives(); // old years are safely saved before the live file drops them
    const cut=liveFrom(), live={}; for(const [d,v] of Object.entries(db.days)) if(d>=cut) live[d]=v;
    const body=JSON.stringify({...db,days:live,units:{bodyweight:"kg",lifts:"lb"},archive:"older years in logs/"+me.id+"-YYYY.json",updated:new Date().toISOString()},null,1);
    if(!data||JSON.stringify({...data,updated:0})!==JSON.stringify({...JSON.parse(body),updated:0})){
      const p=await fetch(api(`logs/${me.id}.json`),{method:"PUT",headers:HDR(),body:JSON.stringify({message:`${me.name}: log ${today()}`,content:b64e(body),sha:sha||undefined})});
      if(!p.ok) throw new Error(p.status===409?"Conflict, try again":`Save failed (${p.status})`)}
    setPill("ok",`Last synced ${new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}`); if(loud) toast("Synced to GitHub"); pullExtras();
    if(fromOther){renderToday(); if($("#v-progress").classList.contains("on")&&typeof renderProgress==="function") renderProgress()} // the other device logged something: show it now
  }catch(err){setPill("bad",String(err.message||err)); if(loud) toast(String(err.message||"Sync failed"))} finally{syncing=false}}

/* ---------- login ---------- */
async function hash(pid,pin){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(`gym:${pid}:${pin}`)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
function showLogin(){$("#login").classList.add("on"); $("#login-sub").textContent="Pick your profile. You'll stay logged in on this phone.";
  $("#login-step").innerHTML=`<div class="who">${PROFILES.map(p=>`<button data-pid="${p.id}"><svg viewBox="0 0 110 140">${Avatar.svg(0.12,p.avatar)}</svg>${p.name}</button>`).join("")}</div>
   <details class="card"><summary style="cursor:pointer;font-weight:600">Sync settings for this phone</summary>
   <p class="mute small">Paste the same GitHub token on each phone so both profiles sync.</p>
   <input id="ltok" type="password" placeholder="github_pat_…" value="${esc(cfg.token||"")}" style="margin:6px 0"><button id="ltok-save" style="width:100%">Save token</button></details>`}
$("#login").addEventListener("click",async e=>{const b=e.target.closest("button"); if(!b) return;
  if(b.id==="ltok-save"){cfg.token=$("#ltok").value.trim(); cfg.repo=cfg.repo||"vivic04/gym-data"; LS.set("gym.cfg",cfg); toast("Token saved"); return}
  if(b.dataset.pid) return pinStep(PROFILES.find(p=>p.id===b.dataset.pid));
});
async function pinStep(p){let local=loadUser(p.id);
  if(cfg.token){try{const {data}=await getFile(p.id); if(data){local=merge(local,data); LS.set("gym.v2."+p.id,local)}}catch(e){}}
  enter(p)}
// derived from the app's own run plan, so it's the same on every device: never bump the plan's timestamp for it
// (a stale iPad once used that bump to win a sync and replace the real plan)
function syncRunMin(){if(!me||!P()) return; const rm=RP().map(runMinutes); if(JSON.stringify(P().runMin||[])!==JSON.stringify(rm)){P().runMin=rm; persist()}}
function navWho(){const w=$("#nav-who"); if(w&&me) w.innerHTML=`<i>${esc(me.name[0])}</i><span class="nl">${esc(me.name)}</span>`}
function enter(p){if(av&&av.destroy) av.destroy(); av=null; viewDay=null; me=p; HEALTH=LS.get("gym.health."+p.id,{})||{}; MEALS=LS.get("gym.meals."+p.id,null); db=loadUser(p.id); LS.set("gym.who",p.id); pick=null; $("#login").classList.remove("on");
  $$("nav button").forEach(x=>x.classList.toggle("on",x.dataset.v==="today")); $$(".view").forEach(v=>v.classList.toggle("on",v.id==="v-today"));
  $("#tok").value=cfg.token||""; $("#repo").value=cfg.repo||"vivic04/gym-data"; renderToday(); navWho(); syncRunMin(); sync(false); setTimeout(()=>{if(!maybeWrap()) maybePopup()},900)}

/* ---------- boot ---------- */
const who=LS.get("gym.who",null); const wp=PROFILES.find(p=>p.id===who);
if(wp) enter(wp); else showLogin();
window.addEventListener("online",()=>sync(false));
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&me){viewDay=null; pick=null; renderToday(); sync(false); setTimeout(maybePopup,700)}});
setInterval(()=>{if(!document.hidden&&me) sync(false)},60000); // pick up the other device's logging while this one stays open
if("serviceWorker" in navigator){
  {const had=!!navigator.serviceWorker.controller; let rl=false; navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!rl){rl=true; location.reload()}})}
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{r.update(); document.addEventListener("visibilitychange",()=>{if(!document.hidden) r.update()})}).catch(()=>{});
  let reloaded=false; navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloaded) return; reloaded=true; location.reload()});
}
/* ---------- Quarterly review ("Wrapped") ----------
   Everything is computed from your logs: no manual steps. It pops up once in the first 3 weeks of a new quarter
   (covering the quarter that just ended), and Progress → "Quarterly review" opens it any time (quarter so far).
   Each finished quarter's numbers are also saved in your log under db.wraps["2026-Q4"] for the year-end review. */
const liftName=id=>{const n=nameOf(id); return n&&n!==id?n:id.replace(/_/g," ").replace(/^./,c=>c.toUpperCase())};
const qOf=d=>{const y=+d.slice(0,4), q=Math.floor((+d.slice(5,7)-1)/3); return {y,q,key:`${y}-Q${q+1}`,from:`${y}-${String(q*3+1).padStart(2,"0")}-01`,to:iso(new Date(y,q*3+3,0,12))}};
const prevQ=d=>{const c=qOf(d); return qOf(iso(new Date(T(c.from)-864e5)))};
function wrapStats(Q){const to=Q.to<today()?Q.to:today(), inQ=d=>d>=Q.from&&d<=to, ds=sortedDays().filter(inQ);
  const st={key:Q.key,from:Q.from,to,unit:WU()};
  const lifts=ds.filter(d=>db.days[d].done&&db.days[d].session&&!(P().sessions[db.days[d].session]||{}).kind);
  st.sessions=lifts.length; st.vacWorkouts=ds.filter(d=>db.days[d].vacDone).length;
  let sets=0,vol=0; for(const d of ds) for(const [id,a] of Object.entries(db.days[d].sets||{})) for(const s of a||[]) if(s&&s.done&&s.w>0&&s.r>0){sets++; vol+=realW(id,s.w)*s.r}
  st.sets=sets; st.volume=Math.round(vol);
  const first=sortedDays().find(d=>db.days[d].done)||Q.from, st0=first>Q.from?first:Q.from; st.start=st0;
  const weeks=Math.max(1,(T(to)-T(st0))/6048e5+1/7), perWeek=(P().week||[]).filter(Boolean).length||4;
  const vacDays=ds.filter(d=>db.days[d].vg||db.days[d].vacDone).length;
  st.perWeek=+(st.sessions/weeks).toFixed(1); st.consistency=Math.min(1,(st.sessions+ds.filter(d=>db.days[d].run&&db.days[d].done).length)/Math.max(1,weeks*perWeek-vacDays/7*perWeek));
  const dow=[0,0,0,0,0,0,0]; for(const d of lifts) dow[new Date(d+"T12:00").getDay()]++; st.favDay=st.sessions?["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][dow.indexOf(Math.max(...dow))]:null;
  // strength
  const si=strengthIndex(), a=si.filter(p=>p.d<Q.from).pop()||si.find(p=>inQ(p.d))||null, b=si.filter(p=>p.d<=to).pop()||null;
  st.si=a&&b&&b.d>=Q.from?{from:a.v,to:b.v,chg:b.v/a.v-1}:null;
  const lc=[]; for(const id of liftIds()){const h=liftSeries(id), before=h.filter(p=>p.d<Q.from).pop(), inq=h.filter(p=>inQ(p.d)); if(!inq.length) continue;
    const s0=before||inq[0], s1=inq[inq.length-1]; if(s0===s1) continue; lc.push({id,name:liftName(id),from:s0.v,to:s1.v,chg:s1.v/s0.v-1,n:inq.length})}
  lc.sort((x,y)=>y.chg-x.chg); st.lifts=lc; st.top=lc.filter(l=>l.chg>0.005).slice(0,3); st.stuck=lc.filter(l=>l.chg<=0.005&&l.n>=stallN()+1).slice(-3).reverse();
  let prs=0; for(const id of liftIds()){let mx=0; for(const p of liftSeries(id)){if(p.v>mx+0.01){if(mx>0&&inQ(p.d)) prs++; mx=p.v}}} st.prs=prs;
  // body
  const bw=ds.filter(d=>db.days[d].bw); st.bw=bw.length>=2?{from:db.days[bw[0]].bw,to:weekAvg(bw[bw.length-1])||db.days[bw[bw.length-1]].bw}:null;
  if(st.bw){st.bw.chg=st.bw.to-st.bw.from; const months=Math.max(.5,(T(bw[bw.length-1])-T(bw[0]))/(30*864e5)); st.bw.perMonth=st.bw.chg/months}
  st.goal=(MEALS&&MEALS.goal)||GOAL();
  // cardio & recovery
  const runs=ds.filter(d=>db.days[d].run&&db.days[d].done); st.runs=runs.length; st.km=+runs.reduce((s,d)=>s+(db.days[d].run.km||0),0).toFixed(1); st.longest=Math.max(0,...runs.map(d=>db.days[d].run.km||0));
  st.runSteps=runStep()-runStep(Q.from);
  {const cs=cardioSeries(), a0=cs.filter(p=>p.d<Q.from).pop()||cs.find(p=>inQ(p.d)), b0=cs.filter(p=>p.d<=to).pop(); st.vo2=a0&&b0&&b0.d>=Q.from?{from:a0.v,to:b0.v}:null}
  const sl=ds.map(sleepOf).filter(h=>h>0); st.sleep=sl.length>=3?+(sl.reduce((x,y)=>x+y,0)/sl.length).toFixed(1):null;
  const tracked=ds.filter(d=>{const D=db.days[d]; return D.walk1||D.walk2||D.stretch||D.done||D.bw}).length||ds.length||1;
  st.walks=ds.reduce((s,d)=>s+(db.days[d].walk1?1:0)+(db.days[d].walk2?1:0),0); st.walkRate=st.walks/(tracked*2);
  st.stretch=ds.filter(d=>db.days[d].stretch).length;
  const ex=ds.flatMap(d=>db.days[d].extra||[]); st.extras=ex.length; st.extraKcal=ex.reduce((s,x)=>s+(x.kcal||0),0);
  // food (from the cookbook log)
  const fd=ds.filter(d=>{const t=mealTot(d); return t&&t.p>0});
  if(fd.length>=3){st.food={days:fd.length,protein:fd.filter(proteinHit).length/fd.length};
    const kc=fd.map(d=>mealTot(d).kcal), tg=fd.map(d=>(MEALS.byDay&&MEALS.byDay[d]&&MEALS.byDay[d].kcal)||(MEALS.targets||{}).kcal||0);
    st.food.kcalRatio=tg.every(Boolean)?kc.reduce((x,y)=>x+y,0)/tg.reduce((x,y)=>x+y,0):null;
    const fib=fd.map(d=>{const D=MEALS.days[d]; let f=0; for(const [id] of SLOTS) if(D[id]) f+=D[id].fib||0; for(const x of D._x||[]) f+=x.fib||0; return f}); st.food.fiber=Math.round(fib.reduce((x,y)=>x+y,0)/fib.length)}
  return st}
// what grew, what didn't, and what to try: plain rules on the numbers above
function wrapVerdict(st){const up=[],down=[],tips=[]; const pct=x=>`${x>=0?"+":""}${fmt(x*100,0)}%`;
  if(st.si){if(st.si.chg>=0.03) up.push(`Strength index ${pct(st.si.chg)}`); else if(st.si.chg<0.01){down.push(`Strength index flat (${pct(st.si.chg)})`); tips.push(["Make the last set count","Most of your lifts stopped moving. Take the last set of each lift to true failure and add weight the moment you hit the top of the rep range twice."])}}
  if(st.top.length) up.push(`${st.top[0].name} ${pct(st.top[0].chg)}`);
  if(st.prs>=5) up.push(`${st.prs} personal records`);
  if(st.stuck.length){down.push(`Stuck: ${st.stuck.map(l=>l.name).join(", ")}`); tips.push([`Unstick ${st.stuck[0].name}`,"Drop the weight 10%, build back up over 3 sessions, or swap it for its backup machine for 4 weeks."])}
  if(st.sessions){if(st.consistency>=0.8) up.push(`Showed up ${fmt(st.consistency*100,0)}% of the time`); else if(st.consistency<0.65){down.push(`Consistency ${fmt(st.consistency*100,0)}%`); tips.push(["Protect your training days",`Put your sessions in your calendar like meetings. ${st.favDay?`${st.favDay} is your most reliable day, so start the week there.`:""} A 30-minute version beats skipping.`])}}
  if(st.bw){const pm=st.bw.perMonth;
    if(st.goal==="bulk"){if(pm>=0.2&&pm<=0.6) up.push(`Lean bulk on pace (${pm>=0?"+":""}${fmt(pm,2)} kg a month)`); else if(pm<0.2){down.push(`Bodyweight barely moved (${pm>=0?"+":""}${fmt(pm,2)} kg a month)`); tips.push(["Eat a bit more","Add about 200 kcal a day (a shake with milk, or PB toast). Aim for +0.25–0.5 kg a month."])} else {down.push(`Gaining fast (+${fmt(pm,2)} kg a month)`); tips.push(["Slow the bulk","Trim about 150 kcal a day, mostly from snacks and oils. Faster than 0.5 kg a month is mostly fat."])}}
    else {if(Math.abs(st.bw.chg)<=1) up.push(`Weight steady (${st.bw.chg>=0?"+":""}${fmt(st.bw.chg,1)} kg)`); else down.push(`Weight ${st.bw.chg>0?"up":"down"} ${fmt(Math.abs(st.bw.chg),1)} kg`)}}
  if(st.runs){if(st.runSteps>=3) up.push(`Running: ${st.runSteps} steps further on the plan`); if(st.longest>=5) up.push(`Longest run ${fmt(st.longest,1)} km`)}
  if(st.sleep!=null){if(st.sleep>=7.3) up.push(`Sleep ${fmt(st.sleep,1)} h a night`); else if(st.sleep<7){down.push(`Sleep ${fmt(st.sleep,1)} h a night`); tips.push(["Sleep is the cheapest gain",`You averaged ${fmt(st.sleep,1)} h. Set a phone-down alarm 30 minutes before bed to get to 7.5 h.`])}}
  if(st.walkRate<0.3){down.push("Few post-meal walks"); tips.push(["Walk after meals","10 minutes after lunch and dinner. It helps digestion and blood sugar, and it counts toward recovery."])} else if(st.walkRate>=0.6) up.push("Regular post-meal walks");
  if(st.food){if(st.food.protein>=0.7) up.push(`Protein hit on ${fmt(st.food.protein*100,0)}% of days`); else {down.push(`Protein hit on ${fmt(st.food.protein*100,0)}% of days`); tips.push(["Close the protein gap","A shake after the gym and Greek yogurt at breakfast cover most of it."])}
    if(st.food.fiber!=null&&st.food.fiber<25){down.push(`Fiber ${st.food.fiber} g a day`); tips.push(["More fiber","Add a fruit at breakfast and dal or chickpeas at lunch."])}}
  if(st.stretch<Math.max(2,(T(st.to)-T(st.from))/6048e5*0.5)) tips.push(["Stretch once a week","Do the rest-day stretch routine on your rest day. 15 minutes keeps the lifts moving well."]);
  if(!tips.length) tips.push(["Keep going","Everything's moving the right way. Next quarter, try beating your top 3 lifts by another 5%."]);
  return {up:up.slice(0,5),down:down.slice(0,5),tips:tips.slice(0,3)}}
const qName=Q=>`Q${Q.q+1} ${Q.y}`;
// ---- charts and motion for the review (all drawn from your logs) ----
function wrapSeries(Q,st){const to=st.to, inQ=d=>d>=Q.from&&d<=to, days=[];
  for(let d=Q.from;d<=to;d=addD(d,1)){const D=db.days[d]||{}; days.push({d,k:d<(st.start||Q.from)?"pre":D.done&&D.run?"run":D.done&&D.session&&D.session!=="REST"?"lift":D.vacDone?"lift":"off"})}
  const wk=[]; for(const x of days){const i=Math.floor((T(x.d)-T(Q.from))/6048e5); wk[i]=wk[i]||0; for(const [id,a] of Object.entries((db.days[x.d]||{}).sets||{})) for(const s of a||[]) if(s&&s.done&&s.w>0&&s.r>0) wk[i]+=realW(id,s.w)*s.r}
  const si=strengthIndex(Q.from).filter(p=>p.d<=to), bw=sortedDays().filter(d=>inQ(d)&&db.days[d].bw).map(d=>({d,v:db.days[d].bw}));
  return {days,wk:[...wk].map(v=>v||0),si,bw}}
function wLine(pts,col,h=150,pins=[]){if(pts.length<2) return ""; const xs=pts.map(p=>T(p.d)), ys=pts.map(p=>p.v), x0=Math.min(...xs), x1=Math.max(...xs)||x0+1, lo=Math.min(...ys), hi=Math.max(...ys), pad=(hi-lo)*.15||1;
  const X=x=>8+(x-x0)/((x1-x0)||1)*304, Y=y=>h-10-(y-(lo-pad))/((hi+pad)-(lo-pad))*(h-20), d=pts.map((p,i)=>`${i?"L":"M"}${X(T(p.d)).toFixed(1)},${Y(p.v).toFixed(1)}`).join(""), L=pts[pts.length-1];
  return `<svg class="w-chart" viewBox="0 0 320 ${h}"><path class="w-area" d="${d}L${X(T(L.d))},${h}L${X(xs[0])},${h}Z" fill="${col}"/><path class="w-draw" pathLength="1" d="${d}" stroke="${col}"/><circle class="w-dot" cx="${X(T(L.d))}" cy="${Y(L.v)}" r="6" fill="${col}"/>${pins.filter(([d])=>T(d)>=x0&&T(d)<=x1).map(([d,t],k)=>{const near=pts.reduce((b,p)=>Math.abs(T(p.d)-T(d))<Math.abs(T(b.d)-T(d))?p:b), x=X(T(d)), y=Y(near.v);
    return `<g class="w-pin" style="--d:${1.3+k*.3}s"><line x1="${x}" x2="${x}" y1="${y}" y2="${y-24}" stroke="#fff" opacity=".6"/><circle cx="${x}" cy="${y}" r="4.5" fill="#fff"/><text x="${Math.min(290,Math.max(30,x))}" y="${y-30}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${t}</text></g>`}).join("")}</svg>`}
function wBars(vals,col){const mx=Math.max(1,...vals); return `<div class="w-vbars">${vals.map((v,i)=>`<i style="--h:${Math.max(4,v/mx*100)}%;--d:${.25+i*.06}s;background:${col}"></i>`).join("")}</div>`}
function wDots(days){const off=new Date(days[0].d+"T12:00").getDay(); return `<div class="w-grid" style="grid-template-columns:repeat(${Math.ceil((off+days.length)/7)},minmax(0,1fr))">${days.map((x,i)=>`<i class="${x.k}" style="--d:${.2+i*.012}s${i?"":`;grid-row-start:${off+1}`}"></i>`).join("")}</div><div class="w-legend"><span><i class="lift"></i>lift</span><span><i class="run"></i>run</span><span><i class="off"></i>rest</span></div>`}
function wRing(p,col){const c=2*Math.PI*52; return `<svg class="w-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,.18)"/><circle class="w-ringv" cx="60" cy="60" r="52" stroke="${col}" style="--c:${c};--o:${c*(1-Math.min(1,p))}" transform="rotate(-90 60 60)"/></svg>`}
const wN=(v,dec=0,pre="",suf="")=>`<span data-n="${v}" data-dec="${dec}" data-pre="${esc(pre)}" data-suf="${esc(suf)}">${pre}${fmt(v,dec)}${suf}</span>`;
function lifterType(st){const T0=[[st.si&&st.si.chg>=0.08,"🧗","The Climber","Your strength went up fast this quarter."],[st.prs>=8,"🏆","The Record Breaker",`${st.prs} personal records. You kept beating yourself.`],
  [st.sessions&&st.consistency>=0.85,"⚙️","The Machine","You barely missed a session."],[st.runs>=6&&st.sessions>=10,"⚡","The Hybrid","Lifting and running, both on track."],[st.sets>=150,"🔨","The Grinder",`${fmt(st.sets)} hard sets. Pure work.`],[true,"🧱","The Builder","You laid the base. Next quarter, you build on it."]];
  return T0.find(x=>x[0])}

// ---- decision-ready insights for the review: records, patterns, muscle balance, rules (all from your logs) ----
const DOWN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function wrapInsights(Q,st){const to=st.to, inQ=d=>d>=Q.from&&d<=to, prs=[], hof=[];
  for(const id of liftIds()){let mx=0, pre=0, first=null, top=0, topD=null; for(const x of liftHist(id).sort((a,b)=>a.date<b.date?-1:1)){if(db.days[x.date]&&db.days[x.date].cl) continue; const v=realBest(id,x.sets); if(!(v>0)) continue;
      if(inQ(x.date)){if(mx>0&&v>mx+.01) prs.push({d:x.date,id}); if(first==null) first=v; if(v>top){top=v; topD=x.date}} else if(x.date<Q.from) pre=Math.max(pre,v); mx=Math.max(mx,v)}
    const base=pre||first; if(top&&base&&top>base+.5) hof.push({id,name:nameOf(id),from:base,to:top,gain:top-base,d:topD})}
  hof.sort((a,b)=>b.gain-a.gain);
  const perDay={}; for(const p of prs) perDay[p.d]=(perDay[p.d]||0)+1; const bestDay=Object.entries(perDay).sort((a,b)=>b[1]-a[1])[0];
  const byDow=Array(7).fill(0); for(const p of prs) byDow[new Date(p.d+"T12:00").getDay()]++; const topDow=byDow.indexOf(Math.max(...byDow));
  // sleep: records per session after 7h+ vs less
  const sess=sortedDays().filter(d=>inQ(d)&&db.days[d].done&&db.days[d].sets&&Object.keys(db.days[d].sets).length), good=[], bad=[];
  for(const d of sess){const sl=db.days[d].sleep; if(sl==null) continue; (sl>=7?good:bad).push(perDay[d]||0)}
  const avg=a=>a.reduce((x,y)=>x+y,0)/a.length, sleepX=good.length>=3&&bad.length>=3&&avg(bad)>0?avg(good)/avg(bad):null;
  // missed planned sessions by weekday (since the current plan started)
  const miss=Array(7).fill(0), pl=P(); let planned=0; for(let d=pl.rot&&pl.rot>Q.from?pl.rot:Q.from; d<=to&&d<today(); d=addD(d,1)){if(typeof inVac==="function"&&inVac(d)) continue; const c=schedFor(d); if(!c||(pl.sessions[c]||{}).opt) continue; planned++; if(!trained(db.days[d])) miss[new Date(d+"T12:00").getDay()]++}
  const missDow=miss.indexOf(Math.max(...miss));
  // the day after a run: each lift vs its previous session
  const after=[], other=[]; for(const d of sess){const prev=db.days[addD(d,-1)], r=[]; for(const [id,a] of Object.entries(db.days[d].sets)){const done=(a||[]).filter(x=>x&&x.done&&x.w>0&&x.r>0); if(!done.length) continue; const h=liftHist(id).filter(x=>x.date<d).pop(); if(!h) continue; const b=realBest(id,h.sets); if(b>0) r.push(realBest(id,done)/b)}
    if(r.length) (prev&&prev.run?after:other).push(avg(r))}
  const runFx=after.length>=2&&other.length>=3?(avg(after)/avg(other)-1)*100:null;
  // muscle balance vs lifters your weight
  const C=strengthClass(), grp={}; for(const x of C.det||[]){const m=muscleOf(x.id||""); if(m==="Other") continue; (grp[m]=grp[m]||[]).push(x)}
  const musc=["Chest","Back","Shoulders","Arms","Legs","Glutes"].filter(m=>grp[m]).map(m=>({m,r:avg(grp[m].map(x=>x.r)),lifts:grp[m].sort((a,b)=>a.r-b.r)}));
  return {prs,hof,bestDay,byDow,topDow,sleepX,good:good.length,bad:bad.length,miss,missDow,planned,runFx,after:after.length,musc,C}}
function wRadar(musc){const n=musc.length, cx=160, cy=136, R=92, M=1.6, P=(r,i)=>[cx+r*Math.sin(i/n*2*Math.PI), cy-r*Math.cos(i/n*2*Math.PI)], ring=k=>musc.map((_,i)=>P(R*k/M,i).map(v=>v.toFixed(1)).join(",")).join(" ");
  const poly=musc.map((x,i)=>P(R*Math.min(x.r,M)/M,i).map(v=>v.toFixed(1)).join(",")).join(" ");
  return `<svg class="w-radar" viewBox="0 0 320 272"><polygon points="${ring(M)}" fill="none" stroke="rgba(255,255,255,.16)"/><polygon points="${ring(.5)}" fill="none" stroke="rgba(255,255,255,.12)"/><polygon points="${ring(1)}" fill="none" stroke="#fff" stroke-dasharray="4 4" opacity=".75"/>
    <polygon class="w-rpoly" points="${poly}" fill="rgba(198,244,50,.32)" stroke="#c6f432" stroke-width="2.5"/>${musc.map((x,i)=>{const [tx,ty]=P(R+24,i); return `<text x="${tx.toFixed(1)}" y="${(ty+4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${x.m} <tspan fill="${x.r>=1?"#c6f432":"#ff9a80"}">${fmt(x.r*100,0)}%</tspan></text>`}).join("")}</svg>`}
function wrapRules(I,v){const R=[], u=WU(); const musc=[...I.musc].sort((a,b)=>a.r-b.r), weak=musc[0];
  if(weak&&weak.r<1){const two=weak.lifts.slice(0,2).map(x=>x.name); R.push([`Bring up ${weak.m.toLowerCase()}`,`${weak.m} is your weakest group at ${fmt(weak.r*100,0)}% of intermediate. Add a set to ${two.join(" and ")} and push every set to the top of the rep range.`])}
  if(I.miss[I.missDow]>=2) R.push([`Guard your ${DOWN[I.missDow]}s`,`You missed ${I.miss[I.missDow]} planned sessions on ${DOWN[I.missDow]}s. Move that session a day earlier or book it like a meeting.`]);
  if(I.sleepX&&I.sleepX>=1.3) R.push(["Sleep 7h+ before lifting days",`You set ${fmt(I.sleepX,1)}× more records after 7+ hour nights. Lights out earlier the night before a session.`]);
  const low=(I.C.det||[]).slice(-1)[0]; if(low&&low.r<.85&&!(weak&&weak.lifts.slice(0,2).some(x=>x.k===low.k))) R.push([`${low.name}: +${fmt(Math.ceil(toU(low.target-low.est)/5)*5,0)} ${u} to go`,`Your furthest-behind lift (${fmt(low.r*100,0)}% of intermediate). Add 2.5–5 ${u} every two weeks while reps hold.`]);
  for(const t of v.tips) if(R.length<3) R.push(t); return R.slice(0,3)}
function wrapSlides(Q){const st=wrapStats(Q), v=wrapVerdict(st), u=WU(), done=Q.to<today(), S=[], se=wrapSeries(Q,st), ty=lifterType(st), I=wrapInsights(Q,st), pl=P();
  const pins=[]; if(pl.rot&&pl.rot>=Q.from&&pl.rot<=st.to) pins.push([pl.rot,"New plan"]); if(pl.deload&&pl.deload.from&&pl.deload.from>=Q.from&&pl.deload.from<=st.to) pins.push([pl.deload.from,"Deload"]);
  const a=(html,d=0,cls="")=>`<div class="a ${cls}" style="--d:${d}s">${html}</div>`, mo=d=>new Date(d+"T12:00").toLocaleDateString(undefined,{month:"long"});
  S.push({c:"red",html:`<div class="w-shapes"><i></i><i></i><i></i></div>${a(`<div class="w-k">${done?"Your quarter, wrapped":"Your quarter so far"}</div>`,.1)}${a(`<h1 class="w-h">Q${Q.q+1}</h1>`,.25,"pop")}${a(`<div class="w-yr">${Q.y}</div>`,.45)}${a(`<p class="w-p">${esc(me.name)}, here's ${mo(Q.from)} to ${mo(st.to)}.</p>`,.7)}`});
  if(st.sessions||st.vacWorkouts) S.push({c:"green",html:`${a(`<div class="w-k">You showed up</div>`)}${a(`<div class="w-big">${wN(st.sessions)}</div><div class="w-lab">workouts${st.runs?` + ${st.runs} runs`:""}</div>`,.15)}${a(wDots(se.days),.2)}${a(`<p class="w-p">${st.favDay?`<b>${st.favDay}</b> was your day. `:""}${fmt(st.consistency*100,0)}% of planned sessions done.</p>`,1.4)}`});
  if(st.volume) S.push({c:"blue",html:`${a(`<div class="w-k">You moved</div>`)}${a(`<div class="w-big">${wN(Math.round(toU(st.volume)))}</div><div class="w-lab">${u} lifted, across ${fmt(st.sets)} sets</div>`,.15)}${se.wk.length>1?a(`<div class="w-cap">Each week</div>${wBars(se.wk,"#fff")}`,.3):""}${st.volume>8000?a(`<p class="w-p">That's about <b>${fmt(Math.round(st.volume/3300))} cars</b> 🚗</p>`,1.3):""}`});
  if(st.si||st.top.length) S.push({c:"black",html:`${a(`<div class="w-k">Strength</div>`)}${st.si?a(`<div class="w-big lime">${wN(st.si.chg*100,1,st.si.chg>=0?"+":"","%")}</div><div class="w-lab">strength index, ${fmt(st.si.from,0)} → ${fmt(st.si.to,0)}</div>`,.15):""}${a(wLine(se.si,"#c6f432",150,pins),.25)}${st.prs?a(`<p class="w-p"><b>${wN(st.prs)}</b> personal record${st.prs>1?"s":""}</p>`,1.4):""}`});
  if(I.hof.length){const md=["🥇","🥈","🥉","🏅"]; S.push({c:"ink",html:`${a(`<div class="w-k gold">Hall of fame</div>`)}${a(`<div class="w-lab" style="margin-top:0">biggest jumps in estimated max this quarter</div>`,.1)}<div class="w-hof">${I.hof.slice(0,4).map((x,i)=>a(`<div><em>${md[i]}</em><span><b>${esc(x.name)}</b><small>${fmt(toU(x.from),0)} → ${fmt(toU(x.to),0)} ${u}</small></span><strong>+${fmt(toU(x.gain),0)} ${u}</strong></div>`,.25+i*.18)).join("")}${I.bestDay&&I.bestDay[1]>=2?a(`<div><em>⚡</em><span><b>Best session</b><small>${new Date(I.bestDay[0]+"T12:00").toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"})}</small></span><strong>${I.bestDay[1]} PRs</strong></div>`,.25+Math.min(4,I.hof.length)*.18):""}</div>`})}
  if(st.bw||st.runs||st.sleep!=null) S.push({c:"orange",html:`${a(`<div class="w-k">Body & engine</div>`)}${st.bw?a(`<div class="w-big">${wN(st.bw.chg,1,st.bw.chg>=0?"+":""," kg")}</div><div class="w-lab">bodyweight, ${fmt(st.bw.from,1)} → ${fmt(st.bw.to,1)}</div>`,.15)+a(wLine(se.bw,"#1a1205",120),.25):""}<div class="w-row">${st.runs?a(`<div class="w-mid">${wN(st.km,1)}</div><div class="w-lab">km run</div>`,1):""}${st.vo2?a(`<div class="w-mid">${wN(st.vo2.to,1)}</div><div class="w-lab">VO2 max${st.vo2.to!==st.vo2.from?` (from ${fmt(st.vo2.from,1)})`:""}</div>`,1.15):""}${st.sleep!=null?a(`<div class="w-mid">${wN(st.sleep,1,""," h")}</div><div class="w-lab">sleep</div>`,1.3):""}</div>`});
  if(st.food) S.push({c:"violet",html:`${a(`<div class="w-k">Fuel</div>`)}<div class="w-ringbox">${a(wRing(st.food.protein,"#c6f432"),.15)}<div class="w-ringt">${a(`<div class="w-mid">${wN(st.food.protein*100,0,"","%")}</div>`,.3)}</div></div>${a(`<div class="w-lab" style="text-align:center">of logged days hit protein</div>`,.4)}<div class="w-row">${st.food.kcalRatio?a(`<div class="w-mid">${wN(st.food.kcalRatio*100,0,"","%")}</div><div class="w-lab">of calorie target</div>`,1):""}${a(`<div class="w-mid">${wN(st.food.fiber,0,""," g")}</div><div class="w-lab">fiber a day</div>`,1.15)}</div>`});
  const C=strengthClass(); if(C.det&&C.det.length>=4){const up=C.det.slice(0,3), dn=C.det.slice(-3).reverse(), mx=Math.max(1.6,...up.map(x=>x.r));
    const bar=(x,i,cls,d0)=>`<div class="a w-vs ${cls}" style="--d:${d0+i*.12}s"><div class="w-vsn"><span>${esc(x.name)}</span><b>${fmt(x.r*100,0)}%</b></div><div class="w-vsb"><i style="--w:${Math.min(100,x.r/mx*100)}%;--d:${d0+.1+i*.12}s"></i><em style="left:${100/mx}%"></em></div>${cls==="dn"?`<small>+${fmt(Math.max(0,Math.ceil(toU(x.target-x.est)/5)*5),0)} ${u} to intermediate</small>`:""}</div>`;
    S.push({c:"navy",html:`${a(`<div class="w-k">You vs lifters your weight</div>`)}${a(`<div class="w-h2">${C.name}</div><div class="w-lab">Stronger than ~${fmt(pctOf(C.score),0)}% of lifters</div>`,.15)}
      ${a(`<div class="w-cap">${up[0].r>=1?"Ahead":"Strongest"} <span style="float:right;text-transform:none;letter-spacing:0">| = intermediate</span></div>`,.3)}${up.map((x,i)=>bar(x,i,"up",.35)).join("")}${a(`<div class="w-cap" style="margin-top:14px">Needs work</div>`,.8)}${dn.map((x,i)=>bar(x,i,"dn",.85)).join("")}`})}
  if(I.musc.length>=4){const ms=[...I.musc].sort((a,b)=>b.r-a.r), lead=ms[0], gap=ms[ms.length-1];
    S.push({c:"ink",html:`${a(`<div class="w-k lime">Muscle balance</div>`)}${a(`<div class="w-lab" style="margin-top:0">vs lifters your weight · dashed line = intermediate</div>`,.1)}${a(wRadar(I.musc),.2)}${a(`<p class="w-p">${lead.m} lead at ${fmt(lead.r*100,0)}%. ${gap.r<1?`<b>${gap.m} are the gap</b> at ${fmt(gap.r*100,0)}%.`:`Every group is past intermediate; ${gap.m.toLowerCase()} trail at ${fmt(gap.r*100,0)}%, the easiest place to gain next.`}</p>`,1.3)}`})}
  const pat=[]; if(I.prs.length>=5&&I.byDow[I.topDow]/I.prs.length>=.25) pat.push([DOWN[I.topDow],`your strongest day: ${fmt(I.byDow[I.topDow]/I.prs.length*100,0)}% of your records`]);
  if(I.sleepX) pat.push([I.sleepX>=1?`${fmt(I.sleepX,1)}× more records`:`${fmt(1/I.sleepX,1)}× fewer records`,`after 7+ hours of sleep than after less (${I.good} vs ${I.bad} sessions)`]);
  if(I.miss[I.missDow]>=2) pat.push([DOWN[I.missDow],`most skipped: ${I.miss[I.missDow]} of ${I.planned} planned sessions missed`]);
  if(I.runFx!=null) pat.push([`${I.runFx>=0?"+":""}${fmt(I.runFx,0)}% the day after a run`,I.runFx>=-2?"runs don't hold your lifting back":"runs eat into the next day's lifting: keep them off heavy lower days"]);
  if(pat.length>=2) S.push({c:"navy",html:`${a(`<div class="w-k">Your patterns</div>`)}${pat.map(([b,t],i)=>a(`<div class="w-pat"><b>${esc(b)}</b><span>${esc(t)}</span></div>`,.2+i*.25)).join("")}`});
  S.push({c:"lime",html:`${a(`<div class="w-k">Your lifter type</div>`)}${a(`<div class="w-emoji">${ty[1]}</div>`,.2,"spin")}${a(`<div class="w-h2">${ty[2]}</div>`,.6,"pop")}${a(`<p class="w-p">${esc(ty[3])}</p>`,.9)}`});
  S.push({c:"teal",html:`${a(`<div class="w-k">Where you grew</div>`)}<div class="w-cards">${(v.up.length?v.up:["Logging started. Next quarter has a baseline to beat"]).map((x,i)=>`<div class="a up" style="--d:${.15+i*.12}s">↑ ${esc(x)}</div>`).join("")}${v.down.map((x,i)=>`<div class="a dn" style="--d:${.3+(v.up.length+i)*.12}s">→ ${esc(x)}</div>`).join("")}</div>`});
  S.push({c:"red",html:`${a(`<div class="w-k">3 rules for next quarter</div>`)}<div class="w-tips">${wrapRules(I,v).map(([t,b],i)=>`<div class="a" style="--d:${.15+i*.15}s"><b>${esc(t)}</b><p>${esc(b)}</p></div>`).join("")}</div>`});
  const tile=(n,l,c,d)=>`<div class="a w-tile ${c}" style="--d:${d}s"><b>${n}</b><span>${l}</span></div>`;
  S.push({c:"gold",last:1,html:`<div class="a w-poster" style="--d:.05s"><div class="w-k gold">${esc(me.name)} · ${qName(Q)}</div>${I.C.score?`<div class="w-h2 gold">${I.C.name}</div><div class="w-lab">beats ~${fmt(pctOf(I.C.score),0)}% of lifters your weight</div>`:""}<div class="w-tiles">${tile(st.sessions,"workouts","green",.1)}${tile(fmt(Math.round(toU(st.volume)/1000))+"k",u+" lifted","blue",.18)}${tile(st.si?`${st.si.chg>=0?"+":""}${fmt(st.si.chg*100,1)}%`:"–","strength","black",.26)}${tile(st.prs,"PRs","pink",.34)}${tile(st.runs,"runs","orange",.42)}${tile(ty[1],ty[2].replace("The ",""),"lime",.5)}</div></div><button class="w-btn a" style="--d:.7s" id="wrap-close2">Let's go</button>`});
  return {S,st,v}}
// ---- music for the review: an original house loop made live with Web Audio (no files, no licensing) ----
// A minor, 118 BPM: kick, offbeat hats, clap on 2 and 4, rolling bass, pumping chords and a delayed pluck arpeggio.
// Chords Am F C G (i VI III VII); the drums come in after 2 bars so the intro breathes.
const WM={BPM:118, CH:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]], ROOT:[45,41,48,43]};
const mHz=n=>440*Math.pow(2,(n-69)/12);
function musicGraph(ac,out){const g={ac}, noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate), nd=noise.getChannelData(0); for(let i=0;i<nd.length;i++) nd[i]=Math.random()*2-1; g.noise=noise;
  g.bus=ac.createGain(); g.bus.gain.value=.9; g.bus.connect(out);
  g.pad=ac.createGain(); g.pad.gain.value=.55; const lp=ac.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=1400; lp.Q.value=.6; g.pad.connect(lp); lp.connect(g.bus);
  g.dl=ac.createDelay(1); g.dl.delayTime.value=60/WM.BPM*.75; const fb=ac.createGain(); fb.gain.value=.35; const dlp=ac.createBiquadFilter(); dlp.frequency.value=2500; g.dl.connect(dlp); dlp.connect(fb); fb.connect(g.dl); dlp.connect(g.bus);
  return g}
function mEnv(ac,node,t,a,peak,d){node.gain.setValueAtTime(0.0001,t); node.gain.exponentialRampToValueAtTime(peak,t+a); node.gain.exponentialRampToValueAtTime(0.0001,t+a+d)}
function mKick(g,t){const ac=g.ac,o=ac.createOscillator(),v=ac.createGain(); o.frequency.setValueAtTime(160,t); o.frequency.exponentialRampToValueAtTime(42,t+.14); mEnv(ac,v,t,.003,1,.32); o.connect(v); v.connect(g.bus); o.start(t); o.stop(t+.4);
  g.pad.gain.cancelScheduledValues(t); g.pad.gain.setValueAtTime(.12,t); g.pad.gain.linearRampToValueAtTime(.55,t+.22)} // sidechain pump
function mHit(g,t,type,f,q,peak,d){const ac=g.ac,s=ac.createBufferSource(),fl=ac.createBiquadFilter(),v=ac.createGain(); s.buffer=g.noise; fl.type=type; fl.frequency.value=f; fl.Q.value=q; mEnv(ac,v,t,.002,peak,d); s.connect(fl); fl.connect(v); v.connect(g.bus); s.start(t,Math.random()*.5); s.stop(t+d+.05)}
function mTone(g,t,n,dur,type,peak,dest,cut){const ac=g.ac,o=ac.createOscillator(),v=ac.createGain(); o.type=type; o.frequency.value=mHz(n); let node=o; if(cut){const f=ac.createBiquadFilter(); f.frequency.setValueAtTime(cut*2.5,t); f.frequency.exponentialRampToValueAtTime(cut,t+dur); o.connect(f); node=f}
  mEnv(ac,v,t,.008,peak,dur); node.connect(v); v.connect(dest||g.bus); o.start(t); o.stop(t+dur+.05)}
// one 16th step: s = absolute step count since the start
function musicStep(g,s,t){const st=60/WM.BPM/4, bar=Math.floor(s/16), i=s%16, c=bar%4, drums=bar>=2;
  if(i===0) for(const n of WM.CH[c]) for(const det of [-6,6]){const ac=g.ac,o=ac.createOscillator(),v=ac.createGain(); o.type="sawtooth"; o.frequency.value=mHz(n); o.detune.value=det; v.gain.setValueAtTime(0.0001,t); v.gain.exponentialRampToValueAtTime(.05,t+.3); v.gain.setValueAtTime(.05,t+st*15); v.gain.exponentialRampToValueAtTime(0.0001,t+st*16.5); o.connect(v); v.connect(g.pad); o.start(t); o.stop(t+st*17)}
  if(drums&&i%4===0) mKick(g,t);
  if(drums&&i%4===2) mHit(g,t,"highpass",8000,.7,.22,.05);
  if(drums&&i%2===1) mHit(g,t,"highpass",10000,.7,.06,.025);
  if(drums&&(i===4||i===12)) mHit(g,t,"bandpass",1600,.8,.5,.16);
  if(i%4===2||i%4===3) mTone(g,t,WM.ROOT[c]+(i%8===7?12:0),st*.9,"sawtooth",.22,null,380);
  if(bar>=1&&i%2===0){const ch=WM.CH[c], n=[ch[0],ch[1],ch[2],ch[1]+12][(i/2)%4]+12; mTone(g,t,n,st*1.2,"square",.045,g.dl); mTone(g,t,n,st*1.2,"square",.05,null,2200)}}
// The track is rendered once, offline, into an audio file and played through a normal <audio> player: on iPhone that plays
// as media (like a video), so the silent switch doesn't mute it, and it only needs one tap to start.
const music={on:false,url:null,p:null,el:null};
const MUSIC_KEY="/gym-music/house-v1.wav";
function musicRender(){if(music.p) return music.p; music.p=(async()=>{
  try{const c=await caches.open("gym-music"), hit=await c.match(MUSIC_KEY); if(hit){music.url=URL.createObjectURL(await hit.blob()); return music.url}}catch(e){}
  const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext; if(!OAC) throw new Error("no audio");
  const sr=22050, st=60/WM.BPM/4, steps=16*24, len=Math.ceil(sr*steps*st), ac=new OAC(1,len,sr), m=ac.createGain(); m.gain.setValueAtTime(0.0001,0); m.gain.exponentialRampToValueAtTime(.8,1.2); m.connect(ac.destination);
  const g=musicGraph(ac,m); for(let i=0;i<steps;i++) musicStep(g,i,i*st);
  const buf=await new Promise((res,rej)=>{ac.oncomplete=e=>res(e.renderedBuffer); const r=ac.startRendering(); if(r&&r.then) r.then(res,rej)});
  const d=buf.getChannelData(0), n=d.length; let pk=0; for(let i=0;i<n;i++) pk=Math.max(pk,Math.abs(d[i])); const k=pk>0?.9/pk:1;
  const v=new DataView(new ArrayBuffer(44+n*2)), w=(o,t)=>{for(let i=0;i<t.length;i++) v.setUint8(o+i,t.charCodeAt(i))};
  w(0,"RIFF"); v.setUint32(4,36+n*2,true); w(8,"WAVEfmt "); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true); v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,"data"); v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++) v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]*k))*32767,true);
  const blob=new Blob([v.buffer],{type:"audio/wav"}); try{const c=await caches.open("gym-music"); await c.put(MUSIC_KEY,new Response(blob,{headers:{"Content-Type":"audio/wav"}}))}catch(e){}
  music.url=URL.createObjectURL(blob); return music.url})(); music.p.catch(()=>{music.p=null}); return music.p}
function musicEl(){if(!music.el){const a=new Audio(); a.preload="auto"; a.setAttribute("playsinline",""); music.el=a} if(music.url&&music.el.src!==music.url){music.el.src=music.url; music.el.loop=true} return music.el}
const SILENT="data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQIAAAAAAA==";
function musicStart(){const open=()=>$("#wrap.on"); music.want=true;
  if(!music.url){const a=musicEl(); if(!music.unlocked){try{a.src=SILENT; const q=a.play(); if(q&&q.then) q.then(()=>{music.unlocked=true}).catch(()=>{})}catch(e){}}
    musicRender().then(()=>{if(open()&&soundOn()&&music.want) musicStart()}).catch(()=>{}); return}
  const a=musicEl(); const p=a.play(); if(p&&p.then) p.then(()=>{music.on=true; syncSoundBtn()}).catch(()=>{music.on=false; syncSoundBtn()}); else {music.on=true; syncSoundBtn()}}
function musicStop(){music.on=false; music.want=false; if(music.el){try{music.el.pause(); music.el.currentTime=0}catch(e){}}}
const soundOn=()=>LS.get("gym.wrapsound",1)!==0;
function syncSoundBtn(){const b=$("#wrap-snd"); if(!b) return; const live=!!(music.el&&!music.el.paused); b.textContent=soundOn()?(live?"♪":"♪ Tap for sound"):"♪̸"; b.classList.toggle("wide",soundOn()&&!live); b.setAttribute("aria-label",soundOn()?"Sound on":"Sound off")}
setTimeout(()=>{try{musicRender()}catch(e){}},200); // ready before you open a review, so the first tap plays
document.addEventListener("visibilitychange",()=>{if(document.hidden) musicStop()});
let wrapI=0, wrapN=0, wrapT=null, wrapHold=0, wrapLeft=0, wrapStart=0; const WDUR=7000;
function openWrap(Q){const {S,st,v}=wrapSlides(Q); wrapI=0; wrapN=S.length;
  db.wraps=db.wraps||{}; const w=db.wraps[Q.key]||{}; w.seen=true; if(Q.to<today()) w.seenDone=true; if(Q.to<today()||!w.final){w.stats=st; w.verdict=v; w.at=new Date().toISOString(); if(Q.to<today()) w.final=true} db.wraps[Q.key]=w; persist();
  let el=$("#wrap"); if(!el){el=document.createElement("div"); el.id="wrap"; document.body.appendChild(el)}
  el.innerHTML=`<div class="w-bars">${S.map(()=>`<i><b></b></i>`).join("")}</div><button class="w-x" id="wrap-close" aria-label="Close">✕</button><button class="w-snd" id="wrap-snd"></button>${S.map((s,i)=>`<section class="w-s c-${s.c}" data-i="${i}"${s.last?' data-last="1"':""}><div class="w-in">${s.html}</div></section>`).join("")}`;
  el.classList.add("on"); document.documentElement.style.overflow="hidden"; wrapGo(0); if(soundOn()) musicStart(); syncSoundBtn(); setTimeout(syncSoundBtn,400)}
function wrapCount(sec){for(const el of sec.querySelectorAll("[data-n]")){const v=+el.dataset.n, dec=+el.dataset.dec, pre=el.dataset.pre, suf=el.dataset.suf, d0=parseFloat(getComputedStyle(el.closest(".a")||el).getPropertyValue("--d"))||0, t0=performance.now()+d0*1000+150;
  const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1100)), e=1-Math.pow(1-k,3); el.textContent=pre+fmt(v*e,dec)+suf; if(k<1&&sec.classList.contains("on")) requestAnimationFrame(step)}; el.textContent=pre+fmt(0,dec)+suf; requestAnimationFrame(step)}}
function wrapTimer(ms){clearTimeout(wrapT); const sec=$$("#wrap .w-s")[wrapI]; if(!sec||sec.dataset.last) return; wrapStart=Date.now(); wrapLeft=ms; wrapT=setTimeout(()=>wrapGo(wrapI+1),ms)}
function wrapGo(i){if(i>=wrapN) return; wrapI=Math.max(0,i); const secs=$$("#wrap .w-s"); secs.forEach((s,k)=>{s.classList.remove("on"); if(k===wrapI){void s.offsetWidth; s.classList.add("on"); wrapCount(s)}});
  $$("#wrap .w-bars i").forEach((b,k)=>{b.classList.toggle("done",k<wrapI); b.classList.remove("run","paused"); if(k===wrapI){void b.offsetWidth; b.style.setProperty("--t",(secs[k].dataset.last?0.3:WDUR/1000)+"s"); b.classList.add("run")}});
  $("#wrap").classList.remove("hold"); wrapTimer(WDUR)}
function closeWrap(){musicStop(); clearTimeout(wrapT); const el=$("#wrap"); if(el) el.classList.remove("on"); document.documentElement.style.overflow=""}
// hold to pause (like stories), tap left third to go back, anywhere else to go on
for(const ev of ["touchend","click"]) document.addEventListener(ev,e=>{if(e.target.closest("#wrap")&&!e.target.closest("#wrap-snd,#wrap-close,#wrap-close2")&&soundOn()&&!(music.el&&!music.el.paused)) musicStart()},true);
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest("#wrap")||e.target.closest("button")) return; wrapHold=Date.now(); clearTimeout(wrapT); wrapLeft=Math.max(300,wrapLeft-(Date.now()-wrapStart)); $("#wrap").classList.add("hold")});
document.addEventListener("pointerup",e=>{if(!wrapHold) return; const held=Date.now()-wrapHold; wrapHold=0; const w=$("#wrap"); if(!w||!w.classList.contains("on")) return; w.classList.remove("hold");
  if(held>250){wrapTimer(wrapLeft); return} if(e.target.closest("button")) return; const x=e.clientX/innerWidth; wrapGo(x<0.3?wrapI-1:Math.min(wrapN-1,wrapI+1))});
const wrapDefault=()=>{const c=qOf(today()), p=prevQ(today()); return T(today())-T(c.from)<=21*864e5&&sortedDays().some(d=>d>=p.from&&d<=p.to&&db.days[d].done)?p:c};
function wrapQuarters(){const out=[], seen=new Set(); for(const d of sortedDays()) if(db.days[d].done){const q=qOf(d); if(!seen.has(q.key)){seen.add(q.key); out.push(q)}} const c=qOf(today()); if(!seen.has(c.key)) out.push(c); return out.reverse()}
function renderWrapBtn(){const b=$("#wrap-open"); if(!b||!db) return; const D=wrapDefault(); b.dataset.q=D.key; b.textContent=`✨ ${qName(D)} ${D.to<today()?"review":"so far"}`;
  const qs=wrapQuarters().filter(q=>q.key!==D.key); let row=$("#wrap-more"); if(!row){row=document.createElement("div"); row.id="wrap-more"; row.className="chips"; row.style.cssText="justify-content:center;margin:-2px 0 10px"; b.after(row)}
  row.innerHTML=qs.map(q=>`<button class="chip" data-wrapq="${q.key}">${qName(q)}</button>`).join(""); row.hidden=!qs.length}
const qByKey=k=>{const [y,q]=k.split("-Q"); return qOf(`${y}-${String((q-1)*3+1).padStart(2,"0")}-15`)};
document.addEventListener("click",e=>{const el=e.target.closest("#wrap"); if(!el) {const o=e.target.closest("#wrap-open,[data-wrapq]"); if(o) openWrap(qByKey(o.dataset.q||o.dataset.wrapq)); return}
  if(e.target.closest("#wrap-close,#wrap-close2")){closeWrap(); return}
  if(e.target.closest("#wrap-snd")){const live=!!(music.el&&!music.el.paused); if(soundOn()&&!live) musicStart(); else if(soundOn()){LS.set("gym.wrapsound",0); musicStop()} else {LS.set("gym.wrapsound",1); musicStart()} setTimeout(syncSoundBtn,150); return}});
// pops up once, in the first 3 weeks of a new quarter, for the quarter that just ended (only if there's something to show)
function maybeWrap(){if(!me||!db) return false; const Q=prevQ(today()); if(T(today())-T(qOf(today()).from)>21*864e5) return false;
  if(db.wraps&&db.wraps[Q.key]&&db.wraps[Q.key].seenDone) return false; if(!sortedDays().some(d=>d>=Q.from&&d<=Q.to&&db.days[d].done)) return false; openWrap(Q); return true}

}
