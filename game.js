import {tracks,makeTrack,roundTrack,surfaceAt,bridgeRailOffset,createRace,boost,advance,target,medal,cl} from './engine.js';
const $=id=>document.getElementById(id),canvas=$('canvas'),ctx=canvas.getContext('2d'),game=$('game'),board=$('board'),circuits=tracks.map(makeTrack),medals={gold:'🥇',silver:'🥈',bronze:'🥉'};
let records={},tierRecords={},sound=false,campaign=null,selected=0,round=1,campaignRound=1,expanded=false,ac,motor=null,victoryBus=null;
try{records=JSON.parse(localStorage.getItem('boostline-records-v1')||'{}')||{};tierRecords=JSON.parse(localStorage.getItem('boostline-hazard-records-v2')||'{}')||{};sound=localStorage.getItem('boostline-sound')==='true';const saved=JSON.parse(localStorage.getItem('boostline-campaign-v3')||'null');const id=saved?.id??localStorage.getItem('boostline-campaign-v2');campaign=id===null?null:circuits.findIndex(tr=>tr.id===id);campaignRound=Number.isSafeInteger(saved?.round)&&saved.round>0?saved.round:1}catch{}
function save(){try{localStorage.setItem('boostline-records-v1',JSON.stringify(records));localStorage.setItem('boostline-hazard-records-v2',JSON.stringify(tierRecords));localStorage.setItem('boostline-sound',String(sound));localStorage.setItem('boostline-campaign-v3',JSON.stringify({id:circuits[campaign??selected].id,round:campaignRound}))}catch{}}
function audioInit(){if(!sound)return;try{
 ac??=new (window.AudioContext||window.webkitAudioContext)();
 if(!motor){
  const tone=ac.createOscillator(),bass=ac.createOscillator(),bassGain=ac.createGain(),filter=ac.createBiquadFilter(),gain=ac.createGain();
  tone.type='sawtooth';tone.frequency.value=52;bass.type='triangle';bass.frequency.value=27;bassGain.gain.value=.65;filter.type='lowpass';filter.frequency.value=340;filter.Q.value=.8;gain.gain.value=0;
  tone.connect(filter);bass.connect(bassGain);bassGain.connect(filter);filter.connect(gain);gain.connect(ac.destination);tone.start();bass.start();
  const buffer=ac.createBuffer(1,Math.floor(ac.sampleRate*.65),ac.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const noise=ac.createBufferSource(),noiseFilter=ac.createBiquadFilter(),noiseGain=ac.createGain();
  noise.buffer=buffer;noise.loop=true;noiseFilter.type='bandpass';noiseFilter.frequency.value=1050;noiseFilter.Q.value=.8;noiseGain.gain.value=0;
  noise.connect(noiseFilter);noiseFilter.connect(noiseGain);noiseGain.connect(ac.destination);noise.start();
  motor={tone,bass,filter,gain,noiseGain,noiseFilter,lastSpeed:-1,lastSkid:-1,lastSurface:''};
 }
 if(ac.state==='suspended')ac.resume().catch(()=>{});
}catch{}}
function silenceMotor(){if(!motor||!ac)return;try{motor.gain.gain.setTargetAtTime(0,ac.currentTime,.045);motor.noiseGain.gain.setTargetAtTime(0,ac.currentTime,.045);motor.lastSpeed=-1;motor.lastSkid=-1;motor.lastSurface=''}catch{}}
function updateMotor(){
 if(!motor||!ac)return;
 if(!sound||document.hidden||r.mode!=='race'){if(motor.lastSpeed!==0){silenceMotor();motor.lastSpeed=0}return}
 const speed=Math.hypot(r.vx,r.vy),surface=surfaceAt(r.track,r.p.s,r.p.d)?.type||(r.oilCarry>.15?'oil':''),slip=Math.abs(Math.sin(r.heading-r.track.angle(r.p.s))),roadSkid=cl((r.p.d-7)/24,0,1)*cl(speed/85,0,1),skid=surface==='gravel'?Math.max(roadSkid,.53*cl(speed/90,0,1)):surface==='oil'?Math.max(roadSkid,cl(slip*3.1+(r.p.d-3)/15,0,1)*cl(speed/95,0,1)):surface==='mud'?Math.max(roadSkid,cl(.38+slip*1.7+r.flash*2,0,1)*cl(speed/75,0,1)):roadSkid,now=ac.currentTime;
 if(Math.abs(speed-motor.lastSpeed)>2||motor.lastSpeed<=0){motor.tone.frequency.setTargetAtTime(52+speed*.49,now,.065);motor.bass.frequency.setTargetAtTime(26+speed*.246,now,.075);motor.filter.frequency.setTargetAtTime(210+speed*3.1,now,.08);motor.gain.gain.setTargetAtTime(.014+Math.min(1,speed/150)*.038,now,.08);motor.lastSpeed=speed}
 if(surface!==motor.lastSurface){motor.noiseFilter.frequency.setTargetAtTime(surface==='gravel'?730:surface==='oil'?1950:surface==='mud'?470:1050,now,.045);motor.noiseFilter.Q.setTargetAtTime(surface==='gravel'?.45:surface==='oil'?2.4:surface==='mud'?.7:.8,now,.045);motor.lastSurface=surface}
 if(Math.abs(skid-motor.lastSkid)>.025||motor.lastSkid<0){motor.noiseGain.gain.setTargetAtTime(skid*.065,now,.045);motor.lastSkid=skid}
}
function beep(f1,f2,dur=.15,volume=.07,shape='sine',delay=0){if(!sound||!ac||ac.state!=='running')return;let o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime+delay;o.type=shape;o.frequency.setValueAtTime(f1,now);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),now+dur);g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(volume,now+.015);g.gain.exponentialRampToValueAtTime(.001,now+dur);o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+dur+.02)}
// A short filtered throttle bark, layered over the low engine rumble.
function rev(){if(!sound||!ac||ac.state!=='running')return;let o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),now=ac.currentTime,speed=Math.hypot(r.vx,r.vy);o.type='sawtooth';f.type='lowpass';f.frequency.value=620+speed*1.7;f.Q.value=.75;o.frequency.setValueAtTime(48+speed*.35,now);o.frequency.exponentialRampToValueAtTime(88+speed*.48,now+.055);o.frequency.exponentialRampToValueAtTime(55+speed*.37,now+.22);g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.085,now+.018);g.gain.exponentialRampToValueAtTime(.001,now+.23);o.connect(f);f.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+.25)}
// Two pitched, filtered oscillators make a compact, friendly car horn.
function hornBurst(delay,duration){
 if(!sound||!ac||ac.state!=='running')return;
 const now=ac.currentTime+delay,f=ac.createBiquadFilter(),g=ac.createGain();
 f.type='lowpass';f.frequency.value=1180;f.Q.value=.7;
 g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.048,now+.017);
 g.gain.setValueAtTime(.048,now+duration-.035);g.gain.exponentialRampToValueAtTime(.001,now+duration);
 f.connect(g);g.connect(ac.destination);
 for(const pitch of [349,438]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(pitch,now);o.frequency.exponentialRampToValueAtTime(pitch*.985,now+duration);o.connect(f);o.start(now);o.stop(now+duration+.01)}
}
// Distinct celebratory throttle bursts: two short barks and a longer final rev.
const victoryBursts=[
 {offset:0,duration:.19,start:55,peak:132,end:66},
 {offset:.29,duration:.20,start:62,peak:156,end:72},
 {offset:.59,duration:.43,start:68,peak:194,end:62}
];
const hornPulses=[{offset:0,duration:.13},{offset:.18,duration:.17}];
const waveStart=.085,waveDuration=.94;
const reducedMotion=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
function victoryRev(delay=0){
 if(!sound||!ac||ac.state!=='running')return;
 // An independently scheduled sound, not tied to the racing motor or result UI.
 const bus=ac.createGain();bus.gain.value=.78;bus.connect(ac.destination);victoryBus=bus;
 for(const burst of victoryBursts){
  const now=ac.currentTime+delay+burst.offset,d=burst.duration,peakTime=d*(d>.3?.57:.43);
  const f=ac.createBiquadFilter(),g=ac.createGain();
  f.type='lowpass';f.Q.value=.85;f.frequency.setValueAtTime(340,now);f.frequency.exponentialRampToValueAtTime(d>.3?1500:1150,now+peakTime);f.frequency.exponentialRampToValueAtTime(400,now+d);
  g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.10,now+.025);g.gain.exponentialRampToValueAtTime(d>.3?.13:.105,now+peakTime);g.gain.exponentialRampToValueAtTime(.001,now+d);
  f.connect(g);g.connect(bus);
  for(const [shape,ratio,level] of [['sawtooth',1,.76],['triangle',.5,.65],['sawtooth',1.012,.22]]){
   const o=ac.createOscillator(),mix=ac.createGain();o.type=shape;mix.gain.value=level;
   o.frequency.setValueAtTime(burst.start*ratio,now);o.frequency.exponentialRampToValueAtTime(burst.peak*ratio,now+peakTime);o.frequency.exponentialRampToValueAtTime(burst.end*ratio,now+d);
   o.connect(mix);mix.connect(f);o.start(now);o.stop(now+d+.012);
  }
 }
}
function silenceVictory(){if(victoryBus&&ac){try{victoryBus.gain.setTargetAtTime(0,ac.currentTime,.025)}catch{}victoryBus=null}}
function finishCue(final){
 // The same timing drives the sound and the tiny headlight celebration, even muted.
 const useHorn=final||(selected+round)%2===1,useRev=final||!useHorn;
 const pulses=[];
 if(useHorn){for(const p of hornPulses){hornBurst(p.offset,p.duration);pulses.push(p)}}
 if(useRev){const delay=final?.40:0;victoryRev(delay);for(const p of victoryBursts)pulses.push({offset:delay+p.offset,duration:p.duration})}
 const soundDuration=sound&&ac?.state==='running'?Math.max(...pulses.map(p=>p.offset+p.duration))+.025:0;
 const visualDuration=reducedMotion()?0:Math.max(waveStart+waveDuration,Math.max(...pulses.map(p=>p.offset+p.duration))+.025);
 return {pulses,started:performance.now(),duration:Math.max(soundDuration,visualDuration)};
}
function headlightPulse(){
 if(!ending?.cue||reducedMotion())return 0;
 const t=(performance.now()-ending.cue.started)/1000;
 for(const p of ending.cue.pulses){const x=(t-p.offset)/p.duration;if(x>0&&x<1)return Math.sin(Math.PI*x)**2}
 return 0;
}
function impact(){if(!sound||!ac||ac.state!=='running')return;beep(92,30,.23,.065,'triangle');const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),now=ac.currentTime;let b=ac.createBuffer(1,Math.floor(ac.sampleRate*.24),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);n.buffer=b;f.type='lowpass';f.frequency.value=900;g.gain.value=.12;n.connect(f);f.connect(g);g.connect(ac.destination);n.start(now);n.stop(now+.25)}
function syncSound(){$('sound').textContent=sound?'🔊':'🔇';$('sound').title=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(sound));$('sound').setAttribute('aria-label',sound?'Mute sound':'Enable sound')}
$('sound').onclick=()=>{sound=!sound;syncSound();save();if(sound){audioInit();setTimeout(()=>beep(540,720,.15),50)}else{silenceMotor();silenceVictory()}};syncSound();
function syncFull(){let active=!!document.fullscreenElement||expanded;$('fullscreen').setAttribute('aria-label',active?'Exit fullscreen':'Enter fullscreen');$('fullscreen').title=active?'Exit fullscreen':'Fullscreen';$('fullscreen').textContent=active?'⊡':'⛶'}
$('fullscreen').onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen().catch(()=>{});return}if(expanded){expanded=false;game.classList.remove('expanded');syncFull();return}if(game.requestFullscreen){try{await game.requestFullscreen();syncFull();return}catch{}}expanded=true;game.classList.add('expanded');syncFull()};
document.addEventListener('fullscreenchange',syncFull);
let r,particles=[],marks=[],surfaceMarks=[],lastMark=null,lastSurfaceMark=null,coating=null,sprayBudget=0,acc=0,last=0,previousSecond=99,nextCoastPulse=0,resultUntil=0,base,ending=null,boostPaint=0,paintHold=0;
const decor=Array.from({length:320},(_,i)=>({x:(i*173+31)%720,y:(i*91+55)%445,r:1+(i%3)*.65}));
function poly(c,tr){c.beginPath();c.moveTo(tr.path[0].x,tr.path[0].y);for(let i=1;i<tr.path.length;i++)c.lineTo(tr.path[i].x,tr.path[i].y)}
function segment(c,tr,from,to){let a=tr.point(from);c.beginPath();c.moveTo(a.x,a.y);for(let d=from+3;d<to;d+=3){let b=tr.point(d);c.lineTo(b.x,b.y)}let b=tr.point(to);c.lineTo(b.x,b.y)}
function checker(c,tr,s){let q=tr.point(s),a=tr.angle(s);c.save();c.translate(q.x,q.y);c.rotate(a);for(let i=0;i<2;i++)for(let j=0;j<6;j++){c.fillStyle=(i+j)%2?'#25313d':'#edf5f2';c.fillRect(-6+i*6,-21+j*7,6,7)}c.restore()}
// A short pair of barriers visibly defines the underpass opening.
function renderUnderRails(c,tr,b){
 const from=b.under-b.underHalf,to=b.under+b.underHalf;
 c.save();c.lineCap='round';c.lineJoin='round';
 for(const side of [-1,1]){
  c.beginPath();for(let d=from;d<=to;d+=3){let p=roadXY(tr,d,side*bridgeRailOffset);if(d===from)c.moveTo(p.x,p.y);else c.lineTo(p.x,p.y)}let end=roadXY(tr,to,side*bridgeRailOffset);c.lineTo(end.x,end.y);
  c.strokeStyle='#25333a';c.lineWidth=5.5;c.stroke();c.strokeStyle='#c9c4a7';c.lineWidth=2.5;c.stroke();
  for(let d of [from,to]){let p=roadXY(tr,d,side*bridgeRailOffset);c.save();c.translate(p.x,p.y);c.rotate(tr.angle(d));c.fillStyle='#ded9bc';c.fillRect(-3,-3,6,6);c.restore()}
 }
 c.restore()
}
function renderBridge(c,tr,b){
 const from=b.over-b.half,to=b.over+b.half;
 c.save();c.lineCap='butt';c.lineJoin='round';
 for(let [w,color] of [[73,'#10181bc9'],[61,'#555d5d'],[56,'#b5bfb9'],[49,'#556773'],[45,'#364650']]){segment(c,tr,from,to);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 segment(c,tr,from,to);c.strokeStyle='#b2c2c2';c.lineWidth=1.5;c.setLineDash([6,9]);c.stroke();c.setLineDash([]);
 for(let sign of [-1,1]){
  c.beginPath();for(let d=from;d<=to;d+=3){let q=tr.point(d),a=tr.angle(d),x=q.x+Math.sin(a)*bridgeRailOffset*sign,y=q.y-Math.cos(a)*bridgeRailOffset*sign;if(d===from)c.moveTo(x,y);else c.lineTo(x,y)}
  c.strokeStyle='#e2d4ae';c.lineWidth=2.5;c.stroke()
 }
 for(let d of [from,to]){let q=tr.point(d),a=tr.angle(d);c.save();c.translate(q.x,q.y);c.rotate(a);c.fillStyle='#cad6cb';c.fillRect(-1,-23,2,46);c.restore()}
 c.restore();
}
function roadXY(tr,d,side){let p=tr.point(d),a=tr.angle(d);return {x:p.x-Math.sin(a)*side,y:p.y+Math.cos(a)*side}}
function hazardStrip(c,tr,z){
 const len=z.end-z.start,oil=z.type==='oil',mud=z.type==='mud',gravel=z.type==='gravel';
 const rand=i=>{let n=Math.sin(i*78.23+z.start*.181)*43758.5453;return n-Math.floor(n)};
 const points=[],count=Math.ceil(len/3);
 for(let side of [-1,1])for(let i=0;i<=count;i++){
  let q=side===-1?i:count-i,f=q/count,d=z.start+len*f;
  let width=gravel?20.5:Math.min(21,19+3*Math.sin(f*11+side*2)+2*Math.cos(f*17-side));
  if(oil)width*=Math.pow(Math.sin(Math.PI*f),.32);
  if(mud)width*=.74+.26*Math.sin(Math.PI*f);
  points.push(roadXY(tr,d,side*width));
 }
 // Soft, curved liquid outline; no harsh rectangle or heavy outline.
 c.save();c.beginPath();
 if(gravel){points.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y))}
 else{let last=points.at(-1),first=points[0];c.moveTo((last.x+first.x)/2,(last.y+first.y)/2);points.forEach((p,i)=>{let next=points[(i+1)%points.length];c.quadraticCurveTo(p.x,p.y,(p.x+next.x)/2,(p.y+next.y)/2)})}
 c.closePath();c.fillStyle=oil?'rgba(11,17,25,.66)':gravel?'#9c8565':'#78583e';c.fill();
 if(gravel){c.strokeStyle='#c3af8c';c.lineWidth=.9;c.stroke()}
 c.save();c.clip();
 if(gravel){for(let i=0;i<165;i++){let p=roadXY(tr,z.start+rand(i*3+13)*len,(rand(i*3+14)-.5)*43);c.fillStyle=i%3===0?'#544c43':i%3===1?'#dac29a':'#74664f';c.beginPath();c.arc(p.x,p.y,.55+rand(i*3+15)*1.4,0,Math.PI*2);c.fill()}}
 else if(oil){
  // Thin iridescent slicks and highlights, letting the road beneath show through.
  for(let i=0;i<7;i++){let d=z.start+6+rand(i+61)*(len-12),side=(rand(i+92)-.5)*24,p=roadXY(tr,d,side),a=tr.angle(d);c.save();c.translate(p.x,p.y);c.rotate(a);c.strokeStyle=['#a894c2','#63969a','#bcb58c'][i%3];c.globalAlpha=.40+.18*rand(i+30);c.lineWidth=1.5+rand(i)*1.0;c.lineCap='round';c.beginPath();c.moveTo(-7,-1);c.quadraticCurveTo(-1,4,8,-.4);c.stroke();c.restore()}
  c.strokeStyle='#c5d5d45c';c.lineWidth=1.2;let p=roadXY(tr,z.start+8,-11),q=roadXY(tr,z.end-8,-10),mid=roadXY(tr,(z.start+z.end)/2,-16);c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(mid.x,mid.y,q.x,q.y);c.stroke();
 }else{
  // Layered soft mud clumps and damp highlights. Real tyre trails are added during driving.
  for(let i=0;i<84;i++){let d=z.start+rand(i+11)*len,p=roadXY(tr,d,(rand(i+81)-.5)*40),a=tr.angle(d);c.save();c.translate(p.x,p.y);c.rotate(a);c.fillStyle=['#4f392e','#a5825d','#634631','#916e4d'][i%4];c.globalAlpha=.42+.33*rand(i+139);c.beginPath();c.ellipse(0,0,1.3+rand(i+121)*4.8,1+rand(i+45)*2.1,0,0,Math.PI*2);c.fill();c.restore()}
 }
 c.restore();
 if(!gravel){for(let i=0;i<8;i++){let d=z.start+rand(i+201)*len,side=(i%2?1:-1)*(12+rand(i+211)*8),p=roadXY(tr,d,side);c.fillStyle=oil?'rgba(12,18,24,.56)':'#78583e';c.globalAlpha=.65;c.beginPath();c.ellipse(p.x,p.y,.7+rand(i+231)*2.4,.6+rand(i+251)*1.8,tr.angle(d),0,Math.PI*2);c.fill()}}
 c.restore();
}
function renderBase(tr){let image=document.createElement('canvas');image.width=1440;image.height=890;let c=image.getContext('2d');c.scale(2,2);c.fillStyle=tr.theme[0];c.fillRect(0,0,720,445);c.fillStyle='#ffffff0b';for(let d of decor){c.beginPath();c.arc(d.x,d.y,d.r,0,Math.PI*2);c.fill()}c.lineCap='round';c.lineJoin='round';
for(let [width,color] of [[126,tr.theme[1]],[121,'#354541'],[82,tr.theme[2]],[63,'#53554c'],[51,'#93a29b'],[45,'#303d45']]){poly(c,tr);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
poly(c,tr);c.strokeStyle='#889b9c';c.lineWidth=1.5;c.setLineDash([6,11]);c.stroke();c.setLineDash([]);
for(let d=0;d<tr.L-8;d+=8){if(tr.safe(d)>135)continue;let q=tr.point(d),p=tr.point(d+8),a=tr.angle(d),a2=tr.angle(d+8);c.strokeStyle='#e7ae65';c.lineWidth=3.5;for(let sign of [-1,1]){c.beginPath();c.moveTo(q.x+Math.sin(a)*23*sign,q.y-Math.cos(a)*23*sign);c.lineTo(p.x+Math.sin(a2)*23*sign,p.y-Math.cos(a2)*23*sign);c.stroke()}}
for(let z of tr.hazards||[])hazardStrip(c,tr,z);checker(c,tr,7);checker(c,tr,tr.L-9);for(let b of tr.bridges)renderUnderRails(c,tr,b);for(let b of tr.bridges)renderBridge(c,tr,b);return image}
const baseCache=new Map();
function select(i,nextRound=round){selected=i;campaign=i;round=nextRound;campaignRound=round;let tr=roundTrack(circuits[i],round);r=createRace(tr);const cacheKey=i+':'+tr.layout;if(!baseCache.has(cacheKey)){baseCache.set(cacheKey,renderBase(tr));if(baseCache.size>2)baseCache.delete(baseCache.keys().next().value)}base=baseCache.get(cacheKey);particles=[];marks=[];surfaceMarks=[];lastMark=null;lastSurfaceMark=null;coating=null;sprayBudget=0;ending=null;boostPaint=0;paintHold=0;silenceMotor();silenceVictory();acc=0;previousSecond=99;nextCoastPulse=0;resultUntil=0;
 $('result').hidden=true;$('ready').hidden=false;$('readyTitle').textContent='Round '+round+' · '+tr.name;$('goals').textContent='🥇 '+tr.gold.toFixed(1)+'s  ·  🥈 '+tr.silver.toFixed(1)+'s  ·  🥉 '+tr.limit.toFixed(1)+'s';
 $('stageNo').textContent=(i+1)+'/'+circuits.length;$('stage').title='Round '+round+' · Level '+(i+1)+': '+tr.name;$('stage').setAttribute('aria-label','Round '+round+', level '+(i+1)+' of '+circuits.length+': '+tr.name);save();updateHUD()}
function doBoost(){audioInit();if(boost(r)){$('ready').hidden=true;if(!reducedMotion())paintHold=.25;rev()}}
function tap(){
 if(!$('splash').hidden){dismissSplash();return}
 if(r.mode==='ready'||r.mode==='race'){doBoost();return}
 if(ending&&!ending.shown||performance.now()<resultUntil)return;
 if(r.mode==='finish'){select(campaign,campaignRound);return}
 // Retry only returns to the ready state; the next tap is the first boost.
 select(selected);return
}
game.addEventListener('pointerdown',e=>{if(e.button!==0||e.isPrimary===false||e.target.closest('button'))return;e.preventDefault();tap()});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!(e.target instanceof HTMLButtonElement)){e.preventDefault();tap()}});
function tactile(pattern){
 try{if(!document.hidden&&typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(pattern)}catch{}
}
function endRace(){
 silenceMotor();let finished=r.mode==='finish',newBest=false,roundBest=false,award,final=finished&&selected===circuits.length-1,crash=r.mode==='crash',empty=r.mode==='empty';
 const speed=Math.hypot(r.vx,r.vy),direction=speed>1?Math.atan2(r.vy,r.vx):r.heading,tangent=r.track.angle(r.p.s),side=Math.sin(r.heading-tangent)||1;
 const railCrash=crash&&r.crashReason==='bridge';
 const travel=finished?cl(speed*.12,5,20):railCrash?0:crash?cl(speed*.055,3,13):0;
 const turn=finished?Math.atan2(Math.sin(tangent-r.heading),Math.cos(tangent-r.heading)):railCrash?Math.atan2(Math.sin(tangent-r.heading),Math.cos(tangent-r.heading))*.4:crash?Math.sign(side)*(.9+Math.min(.6,speed/250)):0;
 ending={type:r.mode,x:r.x,y:r.y,heading:r.heading,dx:Math.cos(direction)*travel,dy:Math.sin(direction)*travel,turn,speed,elapsed:0,duration:finished?.48:crash?.65:.12,shown:false,final};
 resultUntil=Infinity;
 if(finished){tactile([24,45,32]);award=medal(r.track,r.t);if(!records[r.track.id]||r.t<records[r.track.id]){records[r.track.id]=r.t;newBest=true}let key=r.track.layout+':'+r.track.id;if(!tierRecords[key]||r.t<tierRecords[key]){roundBest=!!tierRecords[key];tierRecords[key]=r.t}campaign=(selected+1)%circuits.length;campaignRound=round+(final?1:0);save();ending.cue=finishCue(final)}
 else if(crash){tactile(85);impact();for(let i=0;i<24;i++){let a=Math.random()*Math.PI*2,v=10+Math.random()*45;particles.push({x:r.x+(Math.random()-.5)*8,y:r.y+(Math.random()-.5)*8,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.45+Math.random()*.32,color:i%3===0?'#aaa89c':'#d2b88a'})}}
 else beep(220,100,.35,.055,'triangle');
 $('result').classList.toggle('celebrate',finished);$('result').classList.toggle('round-complete',final);
 $('resultIcon').textContent=final?'🏆':finished?medals[award]:crash?'⚠':empty?'⚡':'⏱';
 $('resultTitle').textContent=final?'Round '+round+' complete!':finished?award[0].toUpperCase()+award.slice(1)+' medal!':crash?'Crashed!':empty?'Out of boosts':r.p.s/r.track.L>.90?'So close!':'Time expired';
 $('resultText').textContent=finished?r.t.toFixed(2)+' seconds'+(newBest?' · New best!':roundBest?' · Round best!':''):Math.floor(cl(r.p.s/r.track.L*100,0,99))+'% of circuit completed';
 $('resultExtra').textContent=final?(round===1?'Next round: oil. Coast through the slicks.':round===2?'Next round: gravel. Preserve your momentum.':round===3?'Next round: mud. Slip and lose momentum.':round===4?'Next round: more hazards, new positions.':'Next round: a fresh hazard layout.'):finished?r.fuel+' boosts left · '+r.offtime.toFixed(1)+'s off road':crash?'Ease off before the next corner.':empty&&r.p.s/r.track.L>.85?'So close! Save a boost for the finish.':'Carry more momentum between corners.';
 $('actionHint').textContent=final?'TAP FOR ROUND '+campaignRound:finished?'TAP FOR NEXT CIRCUIT':'TAP TO RETRY';
 $('actionHint').classList.add('waiting');$('result').hidden=true;
}
function displayPose(){if(!ending)return{x:r.x,y:r.y,heading:r.heading,damaged:false};let t=cl(ending.elapsed/ending.duration,0,1),ease=1-Math.pow(1-t,3);return{x:ending.x+ending.dx*ease,y:ending.y+ending.dy*ease,heading:ending.heading+ending.turn*ease,damaged:ending.type==='crash'&&t>.08}}
function updateHUD(){let speed=ending?ending.speed*Math.pow(1-cl(ending.elapsed/ending.duration,0,1),2):Math.hypot(r.vx,r.vy),ahead=target(r),left=Math.max(0,r.track.limit-r.t),progress=r.mode==='finish'?100:cl(r.p.s/r.track.L*100,0,100);
 $('time').textContent=left.toFixed(1);$('time').title=left.toFixed(1)+' seconds remaining';$('time').classList.toggle('urgent',r.mode==='race'&&left<3);$('fuel').textContent=r.fuel;$('speed').textContent=Math.round(speed);$('speed').style.color=speed>r.track.safe(r.p.s)*1.1?'#ffb578':'#eff8f6';$('limit').textContent='≤'+Math.round(ahead);$('limit').style.color=speed>ahead?'#ffb578':'#9bb1b6';$('progress').style.width=progress+'%';
 let status='';if(r.mode==='race'){status=r.p.d>17?'OFF ROAD — COAST':r.fuel===0?(progress>82?'COME ON!':'NO BOOSTS LEFT'):speed>ahead+8?'EASE OFF':'';let step=Math.ceil(left*2);if(step<previousSecond&&step<=6&&step>0&&(step%2===0||step===1)){let f=430+(6-step)*50;beep(f,f*1.04,.075,.045,'triangle')}previousSecond=step;
 // Only on a boostless, still-moving final approach: a restrained low pulse.
 if(r.fuel===0&&progress>84&&speed>2){if(r.t>=nextCoastPulse){beep(95,65,.115,.023,'triangle');nextCoastPulse=r.t+cl(.66-(progress-84)*.021-Math.max(0,3-left)*.035,.28,.66)}}else nextCoastPulse=0;
 }
 $('status').textContent=status;$('status').hidden=!status;updateMotor();
 if(!['ready','race'].includes(r.mode))$('actionHint').classList.toggle('waiting',performance.now()<resultUntil)
}
// Paint itself deepens in color for a confirmed boost, with no external halo.
function truckPaint(damaged,amount){
 if(damaged)return '#408b76';
 const k=cl(amount,0,1);
 if(k<.005)return '#54e0aa';
 return 'rgb('+[84-60*k,224-65*k,170-72*k].map(Math.round).join(',')+')';
}
// A small cartoon driving glove emerges from the side window and waves twice.
function drawVictoryWave(alpha){
 if(!ending?.cue||ending.shown||reducedMotion())return;
 const t=(performance.now()-ending.cue.started)/1000-waveStart,x=t/waveDuration;
 if(x<=0||x>=1)return;
 const edge=cl(Math.min(x/.17,(1-x)/.18),0,1),reach=edge*edge*(3-2*edge);
 if(reach<.01)return;
 ctx.save();ctx.globalAlpha=alpha;ctx.translate(1.7,-5.7);
 ctx.rotate(.20+Math.sin(x*Math.PI*4)*.43);ctx.scale(reach,reach);
 ctx.lineCap='round';ctx.lineJoin='round';
 // Sleeve starts inside the cab; the cream hand sits outside the window.
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-1,-6);ctx.lineTo(1,-10);
 ctx.strokeStyle='#152a30';ctx.lineWidth=5.8;ctx.stroke();ctx.strokeStyle='#4b7180';ctx.lineWidth=3.9;ctx.stroke();
 ctx.translate(1,-10);ctx.beginPath();
 ctx.moveTo(-2.2,1.8);ctx.quadraticCurveTo(-3.2,-.6,-4.7,-2.1);
 ctx.quadraticCurveTo(-6.2,-3.3,-4.9,-4.5);ctx.quadraticCurveTo(-4.0,-5.1,-2.5,-3.6);
 ctx.lineTo(-2.5,-7);ctx.quadraticCurveTo(-2.5,-8.6,-1.1,-8.6);ctx.quadraticCurveTo(.1,-8.5,.1,-7);
 ctx.lineTo(.1,-8.8);ctx.quadraticCurveTo(.1,-10.0,1.4,-10.0);ctx.quadraticCurveTo(2.6,-10,2.6,-8.6);
 ctx.lineTo(2.6,-7.2);ctx.quadraticCurveTo(3.0,-8.5,4.0,-8.0);ctx.quadraticCurveTo(5.1,-7.5,4.9,-6.0);
 ctx.lineTo(4.5,-2.0);ctx.quadraticCurveTo(4.1,.4,2.5,1.7);ctx.closePath();
 ctx.fillStyle='#f1d8ae';ctx.fill();ctx.strokeStyle='#24342f';ctx.lineWidth=1.15;ctx.stroke();
 ctx.restore();
}
// A compact, dimensional top-down pickup. Its silhouette and wheel positions
// keep the exact original racing footprint; body paint still reflects boosts.
function drawTruckSprite(c,paint,damaged=false){
 const rr=(x,y,w,h,r,color)=>{c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
 const shape=(points,color)=>{c.fillStyle=color;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fill()};
 const line=(x,y,x2,y2,color,width=.6)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
 const grad=(x,y,x2,y2,stops,fallback)=>{const g=c.createLinearGradient?.(x,y,x2,y2);if(!g?.addColorStop)return fallback;for(const [at,color] of stops)g.addColorStop(at,color);return g};
 c.save();c.lineJoin='round';c.lineCap='round';
 // A tight contact shadow adds depth without adding a luminous halo.
 rr(-17.4,-9,36,21.3,4.0,'rgba(9,17,20,.43)');
 // Chunky tires with recessed sidewalls and short tread grooves.
 for(const x of [-12.7,7.3])for(const side of [-1,1]){
  const y=side<0?-12.1:6.5;
  c.save();
  if(damaged&&x>0&&side<0){c.translate(x+4,y+2.7);c.rotate(-.30);c.translate(-x-4,-y-2.7)}
  rr(x,y,8.5,5.6,1.35,'#0c171c');
  rr(x+.6,y+.55,7.3,4.5,1.05,grad(x,y,x,y+5.6,[[0,'#45525a'],[.46,'#202e34'],[1,'#0e191d']],'#29383d'));
  for(const d of [1.8,4.1,6.4])line(x+d,y+.65,x+d-.25,y+4.85,'#111d23',.54);
  c.restore();
 }
 // Lower chassis, dimensional silhouette, and animated green metal body.
 rr(-17.6,-9.6,35.2,19.2,3.8,'#14352e');
 rr(-17,-9,34,18,3.5,paint);
 const bevel=grad(0,-9,0,9,[[0,'rgba(255,255,255,.31)'],[.27,'rgba(255,255,255,.055)'],[.62,'rgba(5,25,26,.07)'],[1,'rgba(5,25,26,.40)']],'rgba(10,38,33,.08)');
 rr(-17,-9,34,18,3.5,bevel);
 // Slim painted shoulder rails visually define the body panels.
 line(-13.7,-8.15,13.2,-8.15,'rgba(226,255,228,.48)',.7);
 line(-13.5,8.05,13.0,8.05,'rgba(9,51,43,.56)',.85);
 // Open pickup bed: deep inner walls, dark textured floor and raised rails.
 rr(-15.4,-6.8,11.2,13.6,1.45,'#193d37');
 rr(-14.65,-5.7,9.7,11.4,.85,grad(-15,-6,-5,6,[[0,'#1b332f'],[.5,'#35564a'],[1,'#142d29']],'#29473d'));
 for(const y of [-3.6,-1.2,1.2,3.6])line(-13.95,y,-5.8,y,'#486359',.5);
 line(-14.8,-6.1,-4.9,-6.1,'rgba(179,235,201,.62)',.65);
 line(-15.1,5.8,-5.0,5.8,'#122b29',.7);
 // Separate roof, rear glass, side windows and raked front windshield.
 rr(-4.3,-7.5,12.2,15,2.1,'#1a493e');
 shape([[-3.65,-6.3],[-1.85,-5.4],[-1.85,5.4],[-3.65,6.3]],'#27444c');
 shape([[-2,-6.4],[5.3,-6.4],[4.4,-4.85],[-1.6,-4.85]],'#223f47');
 shape([[-2,6.4],[5.3,6.4],[4.4,4.85],[-1.6,4.85]],'#162e36');
 rr(-1.85,-4.9,6.7,9.8,1.15,paint);
 rr(-1.85,-4.9,6.7,9.8,1.15,grad(0,-5,0,5,[[0,'rgba(255,255,255,.34)'],[.57,'rgba(255,255,255,.05)'],[1,'rgba(8,32,28,.26)']],'rgba(255,255,255,.09)'));
 line(-.7,-4.1,3.5,-4.1,'rgba(229,255,235,.60)',.65);
 shape([[5.15,-6.2],[8.65,-5.2],[8.65,5.2],[5.15,6.2]],grad(5,-6,9,6,[[0,'#7896a0'],[.38,'#375d69'],[1,'#17343c']],'#375d69'));
 line(5.8,-5.15,7.75,-4.65,'#abc3c4',.55);
 line(5.6,-4.85,5.6,4.55,'rgba(174,217,219,.32)',.55);
 // A sculpted bonnet with restrained highlights, two small mirrors and seams.
 rr(9.1,-5.8,6.2,11.6,1.3,grad(9,-6,15,6,[[0,'rgba(246,255,218,.26)'],[.5,'rgba(255,255,255,.06)'],[1,'rgba(16,54,38,.22)']],'rgba(255,255,255,.08)'));
 line(9.45,-5.5,14.4,-5.5,'rgba(216,255,224,.47)',.55);
 line(9.5,5.55,14.3,5.55,'rgba(15,62,43,.39)',.6);
 for(const side of [-1,1]){const y=side<0?-10.3:8.7;rr(5.0,y,2.6,1.65,.55,'#1c413c');line(5.6,y+.45,7.0,y+.45,'#87aaa0',.5)}
 // Bumpers, tail lights, individual lamps and black grille assembly.
 rr(-17.25,-7.1,1.9,14.2,.65,'#718580');
 rr(-16.9,-6.95,2.2,3.8,.65,'#b34c47');rr(-16.9,3.15,2.2,3.8,.65,'#b34c47');
 rr(-16.7,-6.4,1.25,2.8,.3,'#ec8e79');rr(-16.7,3.6,1.25,2.8,.3,'#ec8e79');
 rr(15.15,-7.4,2.4,14.8,.9,'#354749');
 rr(16.1,-6.6,1.15,13.2,.5,'#9bafa6');
 rr(13.45,-7.1,3.15,4.45,.65,'#c7d9c9');rr(13.45,2.65,3.15,4.45,.65,'#c7d9c9');
 line(14.05,-6.55,14.05,-3.15,'#edf4df',.6);line(14.05,3.2,14.05,6.6,'#edf4df',.6);
 rr(14.9,-2.05,1.85,4.1,.55,'#172a2c');line(15.65,-1.5,15.65,1.5,'#7c938d',.5);
 c.restore();
}
// Cache the tiny sprite at 4x resolution. An interpolated set of 33 paint
// shades keeps the boost cue smooth without rebuilding detailed layers per frame.
const truckSpriteCache=new Map();
function cachedTruckSprite(damaged,amount){
 const shade=damaged?-1:Math.round(cl(amount,0,1)*32),key=shade;
 if(!truckSpriteCache.has(key)){
  const sprite=document.createElement('canvas');sprite.width=168;sprite.height=120;
  const c=sprite.getContext('2d');c.scale(4,4);c.translate(21,15);
  drawTruckSprite(c,truckPaint(damaged,damaged?0:shade/32),damaged);
  truckSpriteCache.set(key,sprite);
 }
 return truckSpriteCache.get(key);
}
function drawCar(alpha=1,trail=true){const pose=displayPose();ctx.save();ctx.globalAlpha=alpha;ctx.translate(pose.x,pose.y);ctx.rotate(pose.heading);ctx.scale(1.08,1.08);
 ctx.drawImage(cachedTruckSprite(pose.damaged,!ending&&!reducedMotion()?boostPaint:0),-21,-15,42,30);
 // The lamp lenses and their tiny warm spill are a little easier to read on phones.
 const celebration=trail?headlightPulse():0;
 if(celebration>.005){
  ctx.save();ctx.globalAlpha=alpha*celebration*.43;ctx.fillStyle='#dec58e';
  for(const y of [-7,2]){ctx.beginPath();ctx.roundRect(15,y-.9,8,6.8,3);ctx.fill()}
  ctx.globalAlpha=alpha*celebration*.83;ctx.fillStyle='#ffe9b7';ctx.fillRect(13.45,-7.1,3.15,4.45);ctx.fillRect(13.45,2.65,3.15,4.45);ctx.restore();
 }
 if(coating?.type==='mud'){ctx.fillStyle='#77563f';ctx.globalAlpha=alpha*cl(coating.life/1.65,0,.8);ctx.fillRect(-14,-7,4,2);ctx.fillRect(-10,5,3,2);ctx.fillRect(-15,3,3,2);ctx.fillRect(10,5,3,1.6);ctx.globalAlpha=alpha}
 if(pose.damaged){ctx.strokeStyle='#294844';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(15,-7);ctx.lineTo(9,-3);ctx.lineTo(12,1);ctx.lineTo(8,7);ctx.stroke();ctx.fillStyle='#a1aca2';ctx.fillRect(14,-6,3,4)}
 if(trail)drawVictoryWave(alpha);
 ctx.restore()
}
function draw(){
 const w=Math.max(1,board.clientWidth||720),h=Math.max(1,board.clientHeight||445),dpr=Math.min(2,window.devicePixelRatio||1),cw=Math.round(w*dpr),ch=Math.round(h*dpr);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const portrait=h>w*1.08,immersive=!!document.fullscreenElement||expanded,b=r.track.bounds,pose=displayPose();
 let minX=0,maxX=720,minY=0,maxY=445;
 if(immersive){
  // Crop unused terrain, not the road. Keep an off-road car visible as it slides away.
  minX=Math.min(b.minX-38,pose.x-20);maxX=Math.max(b.maxX+38,pose.x+20);
  minY=Math.min(b.minY-38,pose.y-20);maxY=Math.max(b.maxY+38,pose.y+20);
 }
 const vx0=portrait?minY:minX,vx1=portrait?maxY:maxX,vy0=portrait?720-maxX:minY,vy1=portrait?720-minX:maxY;
 const viewW=vx1-vx0,viewH=vy1-vy0;
 const trialScale=Math.min(w/viewW,h/viewH),inset=immersive&&h-viewH*trialScale<80?42:0;
 const scale=Math.min(w/viewW,(h-inset)/viewH),ox=(w-viewW*scale)/2-vx0*scale,oy=inset+(h-inset-viewH*scale)/2-vy0*scale;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=r.track.theme[0];ctx.fillRect(0,0,w,h);ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);if(portrait){ctx.translate(0,720);ctx.rotate(-Math.PI/2)}
 ctx.drawImage(base,0,0,720,445);
 ctx.lineCap='round';
 for(const m of surfaceMarks){ctx.globalAlpha=m.alpha;ctx.strokeStyle=m.type==='mud'?'#9c7653':'#10181e';ctx.lineWidth=m.type==='mud'?4.2:3.2;ctx.beginPath();ctx.moveTo(m.ax,m.ay);ctx.lineTo(m.bx,m.by);ctx.stroke();if(m.type==='oil'){ctx.globalAlpha=m.alpha*.28;ctx.strokeStyle='#a1aca2';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(m.ax,m.ay);ctx.lineTo(m.bx,m.by);ctx.stroke()}}
 ctx.globalAlpha=1;
 for(const m of marks){ctx.globalAlpha=m.life/1.5*.42;ctx.strokeStyle='#141e24';ctx.lineWidth=2.1;ctx.beginPath();ctx.moveTo(m.ax,m.ay);ctx.lineTo(m.bx,m.by);ctx.stroke()}ctx.globalAlpha=1;
 for(let z of particles){ctx.globalAlpha=cl(z.ttl?z.life/z.ttl:z.life*1.6,0,1);ctx.fillStyle=z.color;ctx.beginPath();ctx.arc(z.x,z.y,z.size?z.size*(.55+.45*z.life/z.ttl):2+z.life*5,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 drawCar();
 // The car is obscured by the deck only while following the underpass, not the elevated road.
 let under=r.track.bridges.filter(b=>Math.abs(r.p.s-b.under)<b.underHalf);
 for(let b of under)renderBridge(ctx,r.track,b);
 if(under.some(b=>Math.abs(r.p.s-b.under)<b.underHalf-12))drawCar(.25,false);
 ctx.restore();

}
// Tyres carry visible oil/mud onto the next part of the road. Tracks stay until retry.
function surfaceFeedback(dt,speed,surface){
 if(surface==='oil'||surface==='mud'){if(coating?.type!==surface)lastSurfaceMark=null;coating={type:surface,life:surface==='mud'?1.65:1.28}}
 else if(coating){coating.life-=dt;if(coating.life<=0){coating=null;lastSurfaceMark=null}}
 if(coating&&speed>7&&r.p.d<24){
  let a=r.heading,rear={x:r.x-12*Math.cos(a),y:r.y-12*Math.sin(a),angle:a};
  if(lastSurfaceMark&&Math.hypot(rear.x-lastSurfaceMark.x,rear.y-lastSurfaceMark.y)>3){
   let alpha=.68*cl(coating.life/(coating.type==='mud'?1.65:1.28),.08,1);
   for(let side of [-1,1])surfaceMarks.push({ax:lastSurfaceMark.x+Math.sin(lastSurfaceMark.angle)*9*side,ay:lastSurfaceMark.y-Math.cos(lastSurfaceMark.angle)*9*side,bx:rear.x+Math.sin(a)*9*side,by:rear.y-Math.cos(a)*9*side,alpha,type:coating.type});
   lastSurfaceMark=rear;if(surfaceMarks.length>520)surfaceMarks.splice(0,surfaceMarks.length-520);
  }else if(!lastSurfaceMark)lastSurfaceMark=rear;
 }else lastSurfaceMark=null;
 if(surface==='mud'&&speed>9){
  // Rear-wheel spray intensifies while the boost is firing. Droplets fly outward and back.
  sprayBudget+=dt*(36+speed*.28+210*cl(r.flash/.23,0,1));
  let a=r.heading,ca=Math.cos(a),sa=Math.sin(a);
  for(let i=0;sprayBudget>=1&&i<14;i++,sprayBudget--){let side=Math.random()<.5?-1:1,back=20+Math.random()*55+speed*.14,lateral=side*(22+Math.random()*73+r.flash*105),ttl=.30+Math.random()*.38;
   particles.push({x:r.x-ca*12-sa*side*9,y:r.y-sa*12+ca*side*9,vx:-ca*back-sa*lateral,vy:-sa*back+ca*lateral,life:ttl,ttl,size:1.5+Math.random()*2.6,color:['#785239','#a6815e','#583c2d','#c3a17b'][i%4],kind:'mud'})
  }
 }else sprayBudget=0;
}
function frame(now){let dt=last?Math.min(.1,(now-last)/1000):0;last=now;
 paintHold=Math.max(0,paintHold-dt);const paintTarget=r.mode==='race'&&paintHold>0&&!reducedMotion()?1:0;
 boostPaint+=(paintTarget-boostPaint)*(1-Math.exp(-dt/(paintTarget?.055:.19)));
 if(r.mode==='race'){acc+=dt;while(acc>=1/120){let prior=r.mode;advance(r,1/120);acc-=1/120;if(prior==='race'&&r.mode!=='race'){endRace();break}}let speed=Math.hypot(r.vx,r.vy),slip=Math.abs(Math.sin(r.heading-r.track.angle(r.p.s)));
 if(speed>45&&(r.p.d>8||slip>.13)){
  let rear={x:r.x-12*Math.cos(r.heading),y:r.y-12*Math.sin(r.heading),angle:r.heading};
  if(lastMark&&Math.hypot(rear.x-lastMark.x,rear.y-lastMark.y)>3){for(let side of [-1,1])marks.push({ax:lastMark.x+Math.sin(lastMark.angle)*8*side,ay:lastMark.y-Math.cos(lastMark.angle)*8*side,bx:rear.x+Math.sin(rear.angle)*8*side,by:rear.y-Math.cos(rear.angle)*8*side,life:1.5});lastMark=rear}
  else if(!lastMark)lastMark=rear;
 }else lastMark=null;
 let surface=surfaceAt(r.track,r.p.s,r.p.d)?.type;
 surfaceFeedback(dt,speed,surface);
 if(surface!=='mud'&&(r.p.d>17||speed>30&&surface==='gravel')&&Math.random()<.75)particles.push({x:r.x-14*Math.cos(r.heading)+(Math.random()-.5)*8,y:r.y-14*Math.sin(r.heading)+(Math.random()-.5)*8,life:.45,color:'#b8a382'})}
 if(ending&&!ending.shown){ending.elapsed=Math.min(ending.duration,ending.elapsed+dt);if(ending.elapsed>=ending.duration&&(!ending.cue||performance.now()>=ending.cue.started+ending.cue.duration*1000)){ending.shown=true;resultUntil=performance.now()+(ending.final&&!reducedMotion()?650:240);$('result').hidden=false}}
 particles=particles.filter(z=>{z.life-=dt;z.x+=(z.vx||0)*dt;z.y+=(z.vy||0)*dt;if(z.kind==='mud'){z.vx*=Math.pow(.15,dt);z.vy*=Math.pow(.15,dt)}return z.life>0}).slice(-220);marks=marks.filter(m=>{m.life-=dt;return m.life>0}).slice(-160);updateHUD();draw();requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{last=0;acc=0;if(document.hidden)silenceMotor()});
const splash=$('splash'),splashArt=$('splashArt');
function syncSplashArt(){$('splashPicture').hidden=false;$('splashFallback').hidden=true;const src=splashArt.currentSrc||splashArt.src;if(src)splash.style.setProperty('--splash-bg','url("'+src+'")')}
function splashArtFailed(){$('splashPicture').hidden=true;$('splashFallback').hidden=false}
splashArt.addEventListener('load',syncSplashArt);
splashArt.addEventListener('error',splashArtFailed);
if(splashArt.complete){if(splashArt.naturalWidth)syncSplashArt();else splashArtFailed()}
function dismissSplash(){
 if(splash.hidden)return;
 splash.hidden=true;$('hud').inert=false;board.inert=false;
 last=0;acc=0;
 // Opening the circuit is navigation only. Engine audio starts with the first real boost.
 requestAnimationFrame(frame);
}
splash.onclick=dismissSplash;
let firstMissing=circuits.findIndex(tr=>typeof records[tr.id]!=='number');
select(Number.isInteger(campaign)&&campaign>=0&&campaign<circuits.length?campaign:Math.max(0,firstMissing),campaignRound);
