// Measures the beat tracker inside index.html on made-up songs whose tempo is known.
// It reads the tracker straight from the page, so the test and the app cannot drift apart.
const fs=require('fs'),path=require('path');
const page=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const a=page.indexOf('const cosT'),b=page.indexOf('/* ---------- hearing');
const lag=page.match(/const LAG=([\d.]+)/);
if(a<0||b<0||!lag){console.error('Could not find the beat tracker in index.html');process.exit(1)}
const {Beat,spectrum}=new Function('const FFT=1024,LAG='+lag[1]+';'+page.slice(a,b)+';return {Beat,spectrum}')();
const sr=24000;let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function song(bpm,kind,snr){const n=sr*40,x=new Float32Array(n),p=60/bpm,off=.37;
 const add=(t,fn,len)=>{const s=Math.round(t*sr);for(let i=0;i<len*sr&&s+i<n;i++)if(s+i>=0)x[s+i]+=fn(i/sr)};
 const kick=t=>add(t,u=>.8*Math.exp(-u*18)*Math.sin(2*Math.PI*(55*u+3*(1-Math.exp(-u*40)))),.25),sn=t=>add(t,u=>.4*Math.exp(-u*22)*(rnd()*2-1),.2),hh=t=>add(t,u=>.12*Math.exp(-u*70)*(rnd()*2-1),.06);
 const pl=(t,f,v)=>add(t,u=>v*Math.exp(-u*5)*(Math.sin(6.283*f*u)+.5*Math.sin(12.57*f*u)+.3*Math.sin(18.85*f*u))*Math.min(1,u*300),.6);
 for(let k=0;off+k*p<40;k++){const t=off+k*p,j=(rnd()-.5)*.012;
  if(kind!=='arp'){if(k%2===0)kick(t+j);else sn(t+j);hh(t+j);hh(t+p/2+j);if(kind==='sync'&&k%4===2)kick(t+p/2);if(kind==='sync'&&k%4===3)kick(t+.75*p)}
  else{if(k%4===0)pl(t+j,82,.35);if(k%4===2)pl(t+j,110,.25)}
  for(let h=0;h<2;h++)pl(t+h*p/2+j,[330,415,494,659,554][(k*2+h)%5],kind==='arp'?.2:.13)}
 for(let i=0;i<n;i++)x[i]=x[i]*.4+(rnd()*2-1)*snr;return{x,p,off}}

let bad=0;
for(const kind of ['rock','sync','arp'])for(const bpm of [74,92,103,120,128,140,168]){
  const {x,p,off}=song(bpm,kind,.012),B=new Beat(),errs=[];let first=null;
  for(let e=1024;e<x.length;e+=240){
    B.frame(spectrum(i=>x[e-1024+i]),2.5);
    if(!B.ref||B.n%25)continue;
    let d=(B.ref+e/sr-B.n/100-off)/p;d-=Math.round(d);
    const ok=Math.abs(d)*p<.045&&Math.abs(B.period/p-1)<.02;
    if(ok&&first===null)first=e/sr;if(e/sr>12)errs.push([d*p*1000,ok]);
  }
  const got=60/B.period,ratio=got/bpm,held=errs.filter(v=>v[1]).length/errs.length;
  const mid=errs.map(v=>Math.abs(v[0])).sort((m,n)=>m-n)[errs.length>>1];
  const octave=[.5,2].some(r=>Math.abs(ratio/r-1)<.02),pass=held>.95||octave;if(!pass)bad++;
  console.log((pass?'ok  ':'FAIL'),kind.padEnd(5),String(bpm).padStart(3)+' bpm','found',got.toFixed(1).padStart(5),
    octave?'(half or double time, a known limit)':`error ${mid.toFixed(0)} ms, locked at ${first?.toFixed(1)} s`);
}
process.exit(bad?1:0);
