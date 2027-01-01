// Simulated arm motions against the shot detector in index.html. Run: node --test tests/*.mjs
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
// Simulated shooter facing a 640x480 webcam. Units: metres, x = shooter's right, y = up, z = toward camera.
const SH=.36,U=.29,F=.26,HD=.09,AR=.75,PPU=.30; // PPU: normalised image width per metre
const rngf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2832*r());
const mj=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(10-15*x+6*x*x)};
// key pose: [upper-arm elevation deg (0 = horizontal forward), elbow angle deg, hand pitch relative to forearm deg (+ = cocked back), lean deg (+ = shooter's right)]
const P={hang:[-85,165,0,0],chest:[-50,70,35,0],set:[5,75,55,0],top:[52,172,20,0],snap:[52,172,-75,0]};
const lean=(p,d)=>[p[0],p[1],p[2],d];
// keys: list of [duration ms, pose]; starts at first pose
function pose(keys,t){let p=keys[0][1];for(const [d,q] of keys.slice(1)){if(t<=d){const k=mj(t/d);return p.map((v,i)=>v+(q[i]-v)*k)}t-=d;p=q}return p}
const total=keys=>keys.slice(1).reduce((a,k)=>a+k[0],0);
function frame(keys,t,r,noise=.0022){
  const [up,el,hp,ln]=pose(keys,t),d=Math.PI/180;
  const s=[SH/2,0,0],ua=up*d,fa=(up+180-el)*d,ha=(up+180-el+hp)*d;
  const rot=v=>{const c=Math.cos(ln*d),q=Math.sin(ln*d);return[v[0]*c+v[1]*q,v[1]*c-v[0]*q,v[2]]};
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const e=add(s,rot([.02,U*Math.sin(ua),U*Math.cos(ua)])),w=add(e,rot([-.02,F*Math.sin(fa),F*Math.cos(fa)])),h=add(w,rot([0,HD*Math.sin(ha),HD*Math.cos(ha)]));
  const pr=p=>({x:.5-p[0]*PPU+gauss(r)*noise,y:.5-p[1]*PPU/AR+gauss(r)*noise/AR,z:0,visibility:.95});
  const wl=p=>({x:-p[0]+gauss(r)*.012,y:-p[1]+gauss(r)*.012,z:-p[2]+gauss(r)*.03,visibility:.95});
  const L=Array.from({length:33},()=>({x:.5,y:.5,z:0,visibility:.95})),Wd=L.map(q=>({...q}));
  const put=(i,p)=>{L[i]=pr(p);Wd[i]=wl(p)};
  put(11,[-SH/2,0,0]);put(12,s);put(14,e);put(16,w);for(const i of [18,20,22])put(i,h);
  put(13,[-SH/2-.05,-U,0]);put(15,[-SH/2-.05,-U-F,0]);put(23,[-.12,-.5,0]);put(24,[.12,-.5,0]);
  return {landmarks:[L],worldLandmarks:[Wd]};
}
const A=[[0,P.hang],[400,P.chest]];
const shot=(ms,{ln=0,hold=500,pause=150,snap=true}={})=>[...A,[300,P.set],[pause,P.set],[ms,lean(P.top,ln)],[90,lean(snap?P.snap:P.top,ln)],[hold,lean(snap?P.snap:P.top,ln)],[400,P.hang],[300,P.hang]];
const mid=(k,el)=>P.set.map((v,i)=>i===1?el:v+(P.top[i]-v)*k);
const S={
 'normal shot (set, pause, shoot)':shot(260),
 'one-motion shot, no pause':[...A,[420,P.top],[90,P.snap],[500,P.snap],[400,P.hang],[300,P.hang]],
 'quick set at forehead, no chest hold':[[0,P.hang],[450,P.set],[120,P.set],[260,P.top],[90,P.snap],[500,P.snap],[400,P.hang],[300,P.hang]],
 'snap, arm drops at once':shot(260,{hold:60}),
 'no visible snap, arm held':shot(260,{snap:false}),
};
const FAKE={
 'small pump fake':[...A,[300,P.set],[150,P.set],[170,mid(.35,105)],[170,P.set],[500,P.set]],
 'big pump fake (elbow to 135)':[...A,[300,P.set],[150,P.set],[200,mid(.7,135)],[200,P.set],[500,P.set]],
 'just raising ball to set point':[...A,[300,P.set],[1500,P.set]],
 'arm lowered from set':[...A,[300,P.set],[300,P.set],[500,P.hang],[300,P.hang]],
};
const FAKESHOT=[...A,[300,P.set],[150,P.set],[200,mid(.7,135)],[200,P.set],[120,P.set],[260,P.top],[90,P.snap],[500,P.snap],[400,P.hang],[300,P.hang]];
// The motion exactly as the current instructions describe: hold at chest until "Set", then lift and extend.
const chestShot=(ms,{ln=0,pause=450}={})=>[...A,[pause,P.chest],[ms,lean(P.top,ln)],[90,lean(P.snap,ln)],[500,lean(P.snap,ln)],[400,P.hang],[300,P.hang]];
const midc=(k,el)=>P.chest.map((v,i)=>i===1?el:v+(P.top[i]-v)*k);
const cfake=(k,el,ms=220)=>[...A,[450,P.chest],[ms,midc(k,el)],[ms,P.chest],[500,P.chest]];
S['chest hold, then shoot (as documented)']=chestShot(330);
FAKE['chest fake, elbow to 120']=cfake(.6,120);FAKE['chest fake, elbow to 130']=cfake(.7,130);

const src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const block=src.slice(src.indexOf('// <shotDetector>'),src.indexOf('// </shotDetector>'));
const {createShotDetector,shotFromMotion}=new Function(block+';return{createShotDetector,shotFromMotion}')();
function play(keys,seed,{dt=33,noise,nohand}={}){
  const r=rngf(seed),d=createShotDetector(),shots=[];
  for(let t=r()*dt;t<total(keys);t+=dt*(.9+.2*r())){
    const f=frame(keys,t,r,noise),L=f.landmarks[0],W=f.worldLandmarks[0];
    const {event}=d.update({t:t+1000,shoulder:L[12],elbow:L[14],wrist:L[16],other:L[11],hand:nohand?null:L[20],handSource:nohand?'arm':'pose',ar:.75,world:[W[12],W[14],W[16]]});
    if(event?.type==='release')shots.push({t,...event,...shotFromMotion(event)});
  }
  return shots;
}
const many=(keys,o)=>Array.from({length:60},(_,i)=>play(keys,i+1,o));
const mean=(runs,k)=>{const v=runs.flat().map(s=>s[k]);return v.reduce((a,b)=>a+b,0)/v.length};
for(const dt of [33,50,66]){
  for(const k in S)test(`${k} launches once (${dt} ms frames)`,()=>{const n=many(S[k],{dt}).filter(s=>s.length===1).length;assert.ok(n>=56,`${n}/60`)});
  for(const k in FAKE)test(`${k} does not launch (${dt} ms frames)`,()=>{const n=many(FAKE[k],{dt}).filter(s=>s.length).length;assert.ok(n<=3,`${n}/60`)});
}
test('a pump fake followed by a shot launches once',()=>{const n=many(FAKESHOT).filter(s=>s.length===1).length;assert.ok(n>=56,`${n}/60`)});
test('a faster arm gives more power',()=>{const p=[700,430,330,250].map(ms=>mean(many(chestShot(ms)),'power'));for(let i=1;i<p.length;i++)assert.ok(p[i]>p[i-1]+.05,p.join(' '))});
test('arm lean steers the ball',()=>{const y=[-20,-10,0,10,20].map(ln=>mean(many(shot(260,{ln})),'yaw'));assert.ok(y[0]<y[1]&&y[1]<-1&&Math.abs(y[2])<.5&&y[3]>1&&y[4]>y[3],y.join(' '))});
// The hitch: the ball must leave as the arm finishes, never after a wait at the top, whether or not the hand is tracked.
for(const nohand of [false,true])for(const ms of [300,260,200])test(`${ms} ms lift releases in stride (hand ${nohand?'lost':'seen'})`,()=>{
  const late=many(shot(ms),{nohand}).flat().map(s=>s.t-850-ms).sort((a,b)=>a-b);assert.ok(late[late.length>>1]<45,`${late[late.length>>1]} ms after the arm stopped`)});
