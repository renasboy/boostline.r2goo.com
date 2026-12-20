import {tracks,makeTrack,createRace,boost,advance,target,medal,cl} from './engine.js';
const $=id=>document.getElementById(id),canvas=$('canvas'),ctx=canvas.getContext('2d'),game=$('game'),board=$('board'),circuits=tracks.map(makeTrack),medals={gold:'🥇',silver:'🥈',bronze:'🥉'};
let records={},sound=false,campaign=null,selected=0,expanded=false,ac;
try{records=JSON.parse(localStorage.getItem('boostline-records-v1')||'{}')||{};sound=localStorage.getItem('boostline-sound')==='true';const saved=localStorage.getItem('boostline-campaign-v1');campaign=saved===null?null:Number(saved)}catch{}
function save(){try{localStorage.setItem('boostline-records-v1',JSON.stringify(records));localStorage.setItem('boostline-sound',String(sound));localStorage.setItem('boostline-campaign-v1',String(campaign??selected))}catch{}}
function audioInit(){if(!sound)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}}
function beep(f1,f2,dur=.15,volume=.07,shape='sine',delay=0){if(!sound||!ac||ac.state!=='running')return;let o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime+delay;o.type=shape;o.frequency.setValueAtTime(f1,now);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),now+dur);g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(volume,now+.015);g.gain.exponentialRampToValueAtTime(.001,now+dur);o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+dur+.02)}
function syncSound(){$('sound').textContent=sound?'🔊':'🔇';$('sound').title=sound?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(sound));$('sound').setAttribute('aria-label',sound?'Mute sound':'Enable sound')}
$('sound').onclick=()=>{sound=!sound;syncSound();save();if(sound){audioInit();setTimeout(()=>beep(540,720,.15),50)}};syncSound();
function syncFull(){let active=!!document.fullscreenElement||expanded;$('fullscreen').setAttribute('aria-label',active?'Exit fullscreen':'Enter fullscreen');$('fullscreen').title=active?'Exit fullscreen':'Fullscreen';$('fullscreen').textContent=active?'⊡':'⛶'}
$('fullscreen').onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen().catch(()=>{});return}if(expanded){expanded=false;game.classList.remove('expanded');syncFull();return}if(game.requestFullscreen){try{await game.requestFullscreen();syncFull();return}catch{}}expanded=true;game.classList.add('expanded');syncFull()};
document.addEventListener('fullscreenchange',syncFull);
let r,particles=[],acc=0,last=0,previousSecond=99,resultUntil=0,base;
const decor=Array.from({length:320},(_,i)=>({x:(i*173+31)%720,y:(i*91+55)%445,r:1+(i%3)*.65}));
function poly(c,tr){c.beginPath();c.moveTo(tr.path[0].x,tr.path[0].y);for(let i=1;i<tr.path.length;i++)c.lineTo(tr.path[i].x,tr.path[i].y)}
function segment(c,tr,from,to){let a=tr.point(from);c.beginPath();c.moveTo(a.x,a.y);for(let d=from+3;d<to;d+=3){let b=tr.point(d);c.lineTo(b.x,b.y)}let b=tr.point(to);c.lineTo(b.x,b.y)}
function checker(c,tr,s){let q=tr.point(s),a=tr.angle(s);c.save();c.translate(q.x,q.y);c.rotate(a);for(let i=0;i<2;i++)for(let j=0;j<6;j++){c.fillStyle=(i+j)%2?'#25313d':'#edf5f2';c.fillRect(-6+i*6,-21+j*7,6,7)}c.restore()}
function renderBridge(c,tr,b){
 const from=b.over-b.half,to=b.over+b.half;
 c.save();c.lineCap='butt';c.lineJoin='round';
 for(let [w,color] of [[73,'#10181bc9'],[61,'#555d5d'],[56,'#b5bfb9'],[49,'#556773'],[45,'#364650']]){segment(c,tr,from,to);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 segment(c,tr,from,to);c.strokeStyle='#b2c2c2';c.lineWidth=1.5;c.setLineDash([6,9]);c.stroke();c.setLineDash([]);
 for(let sign of [-1,1]){
  c.beginPath();for(let d=from;d<=to;d+=3){let q=tr.point(d),a=tr.angle(d),x=q.x+Math.sin(a)*28*sign,y=q.y-Math.cos(a)*28*sign;if(d===from)c.moveTo(x,y);else c.lineTo(x,y)}
  c.strokeStyle='#e2d4ae';c.lineWidth=2.5;c.stroke()
 }
 for(let d of [from,to]){let q=tr.point(d),a=tr.angle(d);c.save();c.translate(q.x,q.y);c.rotate(a);c.fillStyle='#cad6cb';c.fillRect(-1,-23,2,46);c.restore()}
 c.restore();
}
function renderBase(tr){let image=document.createElement('canvas');image.width=1440;image.height=890;let c=image.getContext('2d');c.scale(2,2);c.fillStyle=tr.theme[0];c.fillRect(0,0,720,445);c.fillStyle='#ffffff0b';for(let d of decor){c.beginPath();c.arc(d.x,d.y,d.r,0,Math.PI*2);c.fill()}c.lineCap='round';c.lineJoin='round';
for(let [width,color] of [[126,tr.theme[1]],[121,'#354541'],[82,tr.theme[2]],[63,'#53554c'],[51,'#93a29b'],[45,'#303d45']]){poly(c,tr);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
poly(c,tr);c.strokeStyle='#889b9c';c.lineWidth=1.5;c.setLineDash([6,11]);c.stroke();c.setLineDash([]);
for(let d=0;d<tr.L-8;d+=8){if(tr.safe(d)>135)continue;let q=tr.point(d),p=tr.point(d+8),a=tr.angle(d),a2=tr.angle(d+8);c.strokeStyle='#e7ae65';c.lineWidth=3.5;for(let sign of [-1,1]){c.beginPath();c.moveTo(q.x+Math.sin(a)*23*sign,q.y-Math.cos(a)*23*sign);c.lineTo(p.x+Math.sin(a2)*23*sign,p.y-Math.cos(a2)*23*sign);c.stroke()}}
checker(c,tr,7);checker(c,tr,tr.L-9);for(let b of tr.bridges)renderBridge(c,tr,b);return image}
const baseCache=new Map();
function select(i){selected=i;campaign=i;let tr=circuits[i];r=createRace(tr);if(!baseCache.has(i))baseCache.set(i,renderBase(tr));base=baseCache.get(i);particles=[];acc=0;previousSecond=99;resultUntil=0;
 $('result').hidden=true;$('ready').hidden=false;$('readyTitle').textContent=tr.name;$('goals').textContent='🥇 '+tr.gold.toFixed(1)+'s  ·  🥈 '+tr.silver.toFixed(1)+'s  ·  🥉 '+tr.limit.toFixed(1)+'s';
 $('stageNo').textContent=(i+1)+'/'+circuits.length;$('stage').title='Level '+(i+1)+': '+tr.name;$('stage').setAttribute('aria-label','Level '+(i+1)+' of '+circuits.length+': '+tr.name);save();updateHUD()}
function doBoost(){audioInit();if(boost(r)){$('ready').hidden=true;beep(140,650,.16,.07,'triangle')}}
function tap(){
 if(r.mode==='ready'||r.mode==='race'){doBoost();return}
 if(performance.now()<resultUntil)return;
 if(r.mode==='finish'){select((selected+1)%circuits.length);return}
 select(selected);doBoost()
}
game.addEventListener('pointerdown',e=>{if(e.button!==0||e.isPrimary===false||e.target.closest('button'))return;e.preventDefault();tap()});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!(e.target instanceof HTMLButtonElement)){e.preventDefault();tap()}});
function endRace(){
 let finished=r.mode==='finish',newBest=false,award,final=finished&&selected===circuits.length-1;
 if(finished){award=medal(r.track,r.t);if(!records[r.track.id]||r.t<records[r.track.id]){records[r.track.id]=r.t;newBest=true}campaign=(selected+1)%circuits.length;save();beep(330,440,.17,.07);beep(440,660,.19,.07,'sine',.17);beep(660,880,.25,.07,'sine',.34)}
 else if(r.mode==='crash')beep(110,25,.35,.08,'sawtooth');else beep(220,100,.35,.07,'triangle');
 $('resultIcon').textContent=final?'🏆':finished?medals[award]:r.mode==='crash'?'💥':'⏱';
 $('resultTitle').textContent=final?'Campaign complete!':finished?award[0].toUpperCase()+award.slice(1)+' medal!':r.mode==='crash'?'Crashed!':r.p.s/r.track.L>.90?'So close!':'Time expired';
 $('resultText').textContent=finished?r.t.toFixed(2)+' seconds'+(newBest?' · New best!':''):Math.floor(r.p.s/r.track.L*100)+'% of circuit completed';
 $('resultExtra').textContent=final?'All '+circuits.length+' circuits cleared. Personal bests saved.':finished?r.fuel+' boosts left · '+r.offtime.toFixed(1)+'s off road':r.mode==='crash'?'Ease off before the next corner.':'Carry more momentum between corners.';
 $('actionHint').textContent=final?'TAP TO RACE AGAIN':finished?'TAP FOR NEXT CIRCUIT':'TAP TO RETRY';
 resultUntil=performance.now()+500;$('actionHint').classList.add('waiting');$('result').hidden=false;
}
function updateHUD(){let speed=Math.hypot(r.vx,r.vy),ahead=target(r),left=Math.max(0,r.track.limit-r.t),progress=r.mode==='finish'?100:cl(r.p.s/r.track.L*100,0,100);
 $('time').textContent=left.toFixed(1);$('time').title=left.toFixed(1)+' seconds remaining';$('time').classList.toggle('urgent',r.mode==='race'&&left<3);$('fuel').textContent=r.fuel;$('speed').textContent=Math.round(speed);$('speed').style.color=speed>r.track.safe(r.p.s)*1.1?'#ffb578':'#eff8f6';$('limit').textContent='≤'+Math.round(ahead);$('limit').style.color=speed>ahead?'#ffb578':'#9bb1b6';$('progress').style.width=progress+'%';
 let status='';if(r.mode==='race'){status=r.p.d>17?'OFF ROAD — COAST':r.fuel===0?(progress>82?'COME ON!':'NO BOOSTS LEFT'):speed>ahead+8?'EASE OFF':'';let second=Math.ceil(left);if(second<previousSecond&&second<=3&&second>0)beep(560,560,.09,.08,'square');previousSecond=second}
 $('status').textContent=status;$('status').hidden=!status;
 if(!['ready','race'].includes(r.mode))$('actionHint').classList.toggle('waiting',performance.now()<resultUntil)
}
function drawCar(alpha=1,trail=true){ctx.save();ctx.globalAlpha=alpha;ctx.translate(r.x,r.y);ctx.rotate(r.heading);ctx.scale(1.08,1.08);
 if(trail&&r.flash>0){ctx.strokeStyle='#52ffb6';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-17,0);ctx.lineTo(-30-r.flash*40,0);ctx.stroke()}
 ctx.fillStyle='#0c191f';ctx.fillRect(-12,-12,9,5);ctx.fillRect(7,-12,8,5);ctx.fillRect(-12,7,9,5);ctx.fillRect(7,7,8,5);ctx.fillStyle='#54e0aa';ctx.beginPath();ctx.roundRect(-17,-9,34,18,5);ctx.fill();ctx.fillStyle='#183d43';ctx.beginPath();ctx.roundRect(-2,-6,9,12,2);ctx.fill();ctx.fillStyle='#e5ffeb';ctx.fillRect(13,-6,3,4);ctx.fillRect(13,2,3,4);ctx.fillStyle='#ff7777';ctx.fillRect(-16,-7,3,4);ctx.fillRect(-16,3,3,4);ctx.restore()
}
function draw(){
 const w=Math.max(1,board.clientWidth||720),h=Math.max(1,board.clientHeight||445),dpr=Math.min(2,window.devicePixelRatio||1),cw=Math.round(w*dpr),ch=Math.round(h*dpr);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const portrait=h>w*1.08,viewW=portrait?445:720,viewH=portrait?720:445,scale=Math.min(w/viewW,h/viewH),ox=(w-viewW*scale)/2,oy=(h-viewH*scale)/2;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle=r.track.theme[0];ctx.fillRect(0,0,w,h);ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);if(portrait){ctx.translate(0,720);ctx.rotate(-Math.PI/2)}
 ctx.drawImage(base,0,0,720,445);
 for(let z of particles){ctx.globalAlpha=z.life*1.6;ctx.fillStyle=z.color;ctx.beginPath();ctx.arc(z.x,z.y,2+z.life*5,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 drawCar();
 // The car is obscured by the deck only while following the underpass, not the elevated road.
 let under=r.track.bridges.filter(b=>Math.abs(r.p.s-b.under)<b.underHalf);
 for(let b of under)renderBridge(ctx,r.track,b);
 if(under.some(b=>Math.abs(r.p.s-b.under)<b.underHalf-12))drawCar(.25,false);
 ctx.restore();
 function label(p,name){let x=portrait?p.y:p.x,y=portrait?720-p.x:p.y;ctx.font='bold '+Math.max(9,12*scale)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e7ece0';ctx.fillText(name,cl(ox+x*scale,24,w-24),cl(oy+y*scale,9,h-9))}
 let start=r.track.point(0),finish=r.track.point(r.track.L);label({x:start.x,y:Math.min(425,start.y+42)},'START');label({x:finish.x,y:Math.max(14,finish.y-40)},'FINISH')
}
function frame(now){let dt=last?Math.min(.1,(now-last)/1000):0;last=now;if(r.mode==='race'){acc+=dt;while(acc>=1/120){let prior=r.mode;advance(r,1/120);acc-=1/120;if(prior==='race'&&r.mode!=='race'){endRace();break}}if((r.p.d>17||r.flash>0)&&Math.random()<.75)particles.push({x:r.x-14*Math.cos(r.heading)+(Math.random()-.5)*8,y:r.y-14*Math.sin(r.heading)+(Math.random()-.5)*8,life:.45,color:r.p.d>17?'#d2b88a':'#63ffbb'})}particles=particles.filter(z=>{z.life-=dt;return z.life>0});updateHUD();draw();requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{last=0;acc=0});
let firstMissing=circuits.findIndex(tr=>typeof records[tr.id]!=='number');
select(Number.isInteger(campaign)&&campaign>=0&&campaign<circuits.length?campaign:Math.max(0,firstMissing));requestAnimationFrame(frame);
