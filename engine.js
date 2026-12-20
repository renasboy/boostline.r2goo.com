export const tracks=[
{"id":"launch","name":"Launch","difficulty":"Learn","limit":10,"boosts":8,"gold":5.7,"silver":7.5,"theme":["#25372e","#58754f","#877d5d"],"nodes":[[65,365],[190,365],[340,365],[475,365],[570,335],[610,270],[610,200],[555,145],[440,105],[350,105]]},
{"id":"sweeper","name":"Sweeper","difficulty":"Easy","limit":8.5,"boosts":7,"gold":5.2,"silver":6.8,"theme":["#233d3d","#60827c","#897b55"],"nodes":[[65,375],[180,375],[295,330],[340,240],[410,180],[520,185],[610,140],[655,65]]},
{"id":"momentum","name":"Momentum","difficulty":"Easy","limit":11,"boosts":10,"gold":8,"silver":9.6,"theme":["#243a31","#56734b","#758064"],"nodes":[[65,365],[190,365],[425,365],[570,350],[625,280],[625,170],[580,90],[460,75],[280,75],[70,75]]},
{"id":"hairpin","name":"Hairpin","difficulty":"Medium","limit":12,"boosts":12,"gold":10,"silver":11.5,"theme":["#192e2f","#50624c","#736d55"],"nodes":[[65,374],[195,374],[390,374],[535,365],[610,309],[592,246],[503,226],[365,226],[254,210],[220,163],[245,106],[335,78],[490,78],[653,78]]},
{"id":"overpass","name":"Overpass","difficulty":"Medium","limit":11.2,"boosts":12,"gold":9.5,"silver":10.6,"theme":["#253538","#608078","#7d7760"],"nodes":[[65,375],[180,375],[285,310],[360,222],[440,130],[550,70],[625,95],[650,175],[600,245],[505,285],[440,290],[360,222],[275,145],[175,80],[65,80]]},
{"id":"canyon","name":"Canyon","difficulty":"Medium","limit":11.6,"boosts":12,"gold":9.8,"silver":10.9,"theme":["#40382b","#726746","#ac9267"],"nodes":[[65,375],[200,375],[365,375],[450,325],[455,270],[395,220],[270,220],[160,185],[160,120],[225,65],[410,65],[555,65],[650,65]]},
{"id":"chicane","name":"Chicane","difficulty":"Medium","limit":11.6,"boosts":12,"gold":9.5,"silver":10.8,"theme":["#293531","#607655","#8a735a"],"nodes":[[65,365],[200,365],[280,330],[320,270],[390,235],[480,245],[575,290],[635,260],[640,185],[590,140],[510,145],[430,110],[340,80],[260,95],[170,145],[65,145]]},
{"id":"switchbacks","name":"Switchbacks","difficulty":"Hard","limit":12.6,"boosts":14,"gold":11.3,"silver":12,"theme":["#344142","#688784","#8b8b76"],"nodes":[[65,375],[220,375],[415,375],[565,345],[620,290],[565,245],[430,245],[290,245],[210,205],[235,150],[345,125],[475,125],[565,95],[650,65]]},
{"id":"viaduct","name":"Viaduct","difficulty":"Hard","limit":16.4,"boosts":15,"gold":14,"silver":15.4,"theme":["#26333e","#526f82","#827c80"],"nodes":[[65,375],[180,375],[275,290],[350,225],[430,150],[515,80],[620,65],[653,140],[610,220],[505,255],[430,260],[350,225],[270,170],[180,105],[75,85],[65,160],[150,240],[265,340],[400,375],[550,375],[650,330]]},
{"id":"crossfire","name":"Crossfire","difficulty":"Expert","limit":15.5,"boosts":16,"gold":13.8,"silver":14.9,"theme":["#293041","#625a74","#8a766d"],"nodes":[[65,375],[170,375],[255,280],[350,190],[445,105],[550,65],[635,100],[650,185],[590,240],[480,265],[370,240],[255,185],[170,110],[90,90],[65,165],[135,245],[245,285],[365,345],[480,365],[600,330],[655,275]]},
{"id":"technical","name":"Technical","difficulty":"Hard","limit":16,"boosts":15,"gold":13.9,"silver":15,"theme":["#2d2937","#62546c","#856b64"],"nodes":[[65,380],[180,380],[420,380],[575,355],[620,295],[565,250],[380,250],[250,250],[180,211],[190,160],[270,145],[430,150],[530,125],[555,70],[470,55],[220,55],[65,55]]},
{"id":"finale","name":"Finale","difficulty":"Expert","limit":15.7,"boosts":17,"gold":14,"silver":15,"theme":["#34313e","#675870","#8c7265"],"nodes":[[65,375],[190,365],[280,280],[350,200],[430,110],[550,65],[640,110],[620,195],[510,220],[400,185],[310,125],[205,65],[100,80],[65,165],[150,250],[270,280],[380,350],[520,365],[650,295],[650,210]]}
];
export const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// Per-circuit, simulated difficulty tiers: [deadline, boosts, gold, silver].
const roundTuning={
 launch:[[9.0,7,6.0,7.1],[8.0,6,6.2,6.8],[7.4,6,6.8,7.0],[7.4,6,6.3,6.5],[7.4,6,6.0,6.4],[7.4,6,6.4,6.6]],
 sweeper:[[7.8,6,5.2,6.5],[7.2,5,5.9,6.4],[6.8,5,6.1,6.4],[6.8,5,6.1,6.4],[6.8,5,6.2,6.4],[6.8,5,6.1,6.4]],
 momentum:[[10.2,9,8.0,9.2],[9.8,8,7.9,8.8],[9.6,8,8.2,8.5],[9.6,8,9.1,9.3],[9.6,8,8.2,8.5],[9.6,8,8.6,8.8]],
 hairpin:[[11.7,11,10.2,11.0],[11.4,10,10.2,10.7],[11.2,10,10.2,10.4],[11.2,10,10.5,10.7],[11.2,10,10.7,10.9],[11.2,10,10.6,10.8]],
 overpass:[[11.1,11,9.3,10.2],[10.9,10,9.3,10.0],[10.7,10,9.5,9.8],[10.7,10,10.1,10.3],[10.7,10,9.5,9.8],[10.7,10,9.6,9.8]],
 canyon:[[11.5,11,9.8,10.6],[11.3,10,10.1,10.6],[11.1,10,10.1,10.4],[11.1,10,10.5,10.7],[11.1,10,10.6,10.8],[11.1,10,10.1,10.4]],
 chicane:[[11.1,11,9.4,10.4],[10.7,10,9.3,10.0],[10.5,9,9.7,9.9],[10.5,9,10.0,10.2],[10.5,9,9.6,9.9],[10.5,9,9.7,9.9]],
 switchbacks:[[12.2,13,11.1,11.8],[11.9,12,11.0,11.5],[11.6,11,10.9,11.2],[11.6,11,10.9,11.2],[11.6,11,11.0,11.2],[11.6,11,11.0,11.2]],
 viaduct:[[16.1,14,14.5,15.1],[15.9,13,14.9,15.2],[15.7,13,15.2,15.4],[15.7,13,14.7,14.9],[15.7,13,15.2,15.4],[15.7,13,14.9,15.1]],
 crossfire:[[15.0,15,13.7,14.5],[14.6,14,13.5,14.1],[14.4,14,13.3,13.8],[14.4,14,13.9,14.1],[14.4,14,13.8,14.0],[14.4,14,13.8,14.0]],
 technical:[[15.8,14,14.2,15.0],[15.6,14,14.5,15.0],[15.4,14,14.5,14.7],[15.4,14,14.8,15.0],[15.4,14,14.3,14.7],[15.4,14,14.3,14.7]],
 finale:[[15.6,16,14.2,14.7],[15.4,15,13.9,14.4],[15.2,14,14.4,14.6],[15.2,14,14.6,14.8],[15.2,14,13.7,14.1],[15.2,14,14.8,15.0]]
};
// Hazards stay fixed for a given round and circuit, including every retry.
const surfaces={
 oil:{grip:.40,drag:0,speedDrag:0,length:40},
 gravel:{grip:1,drag:31,speedDrag:.17,length:46},
 mud:{grip:.55,drag:24,speedDrag:.105,length:58}
};
export function hazardLayout(round){return round<5?round:5+(round-5)%3}
function bendBetween(tr,a,b){let sum=0,last=tr.angle(a);for(let d=a+5;d<=b;d+=5){let v=tr.angle(d);sum+=Math.abs(Math.atan2(Math.sin(v-last),Math.cos(v-last)));last=v}return sum}
function minSafe(tr,a,b){let safe=210;for(let s=a;s<=b;s+=5)safe=Math.min(safe,tr.safe(s));return safe}
export function makeHazards(track,round){
 const layout=hazardLayout(round);if(layout===1)return [];
 const variants=[[.42,.19,.80,.62],[.68,.37,.19,.86],[.27,.55,.80,.43]],goals=layout>=5?variants[layout-5]:[.5,.26,.79,.65];
 const zones=[];
 function choose(type,goal,lengths,minGap=38){
  const surface=surfaces[type];let best=null;
  for(const length of lengths){let score=Infinity;
   for(let start=85;start+length<track.L-26;start+=5){
    const end=start+length,at=(start+end)/2,half=length/2;
    if(zones.some(z=>end+minGap>z.start&&start-minGap<z.end))continue;
    if(track.bridges.some(b=>Math.abs(at-b.under)<half+b.underHalf+20||Math.abs(at-b.over)<half+b.half+20))continue;
    let value=Math.abs(at/track.L-goal)*3;
    if(type==='gravel'){
     // Gravel must be both on a straight and well away from the next braking zone.
     const sweep=bendBetween(track,start,end),after=Math.min(end+65,track.L);
     if(sweep>.18||minSafe(track,start,end)<185||minSafe(track,end,after)<183||bendBetween(track,end,after)>.32)continue;
     value+=sweep*2;
    }else if(type==='oil'){
     // The approaching bend must be tighter than the oily approach itself.
     if(end+55>track.L)continue;
     const ahead=minSafe(track,end+8,end+58),before=minSafe(track,start-5,end-10);
     if(ahead>=163||before<ahead+13)continue;
     value+=Math.abs(ahead-137)/75;
    }else{
     // Mud should require cornering without placing it on the tightest possible apex.
     const safe=minSafe(track,start,end);
     if(safe>157||bendBetween(track,start,end)<.19)continue;
     value+=Math.abs(safe-125)/80;
    }
    if(value<score){score=value;best={type,start,end,grip:surface.grip,drag:surface.drag,speedDrag:surface.speedDrag}}
   }
   if(best)break;
  }
  if(best)zones.push(best);
  return best;
 }
 // Reserve the straight first, even before gravel is introduced, so oil retains its position.
 choose('gravel',goals[1],[46,38]);
 choose('oil',goals[0],[40,34]);
 if(layout>=4)choose('mud',goals[2],[58,48,38]);
 if(layout>=5)choose('oil',goals[3],[40,34],26);
 return zones.filter(z=>layout>=3||z.type!=='gravel').sort((a,b)=>a.start-b.start);
}
export function surfaceAt(track,s,d=0){
 if(d>24)return null;
 return track.hazards?.find(z=>s>=z.start&&s<=z.end)||null;
}
function blend(z,s){return Math.max(0,Math.min(1,(s-z.start)/6,(z.end-s)/6))}
export function roadGrip(track,s,d=0){const z=surfaceAt(track,s,d);return z?1-(1-z.grip)*blend(z,s):1}
// Estimated grip ahead includes the short post-slick recovery zone.
function advisoryGrip(track,s){let grip=roadGrip(track,s);for(const z of track.hazards||[])if(z.type==='oil'&&s>z.end&&s<z.end+78)grip=Math.min(grip,1-(1-z.grip)*(1-(s-z.end)/78));return grip}
export function roundTrack(track,round){
 const tier=cl(Math.floor(Number(round)||1),1,4),layout=hazardLayout(Math.max(1,Math.floor(Number(round)||1))),hazards=makeHazards(track,layout);
 if(tier===1)return {...track,tier,layout,hazards};
 const [limit,boosts,gold,silver]=roundTuning[track.id][layout-2];
 return {...track,limit,boosts,gold,silver,tier,layout,hazards};
}

export function makeTrack(track){
 const path=[];let L=0;const nodes=track.nodes;
 function curve(a,b,c,d,t){let t2=t*t,t3=t2*t;return [0,1].map(k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3))}
 for(let i=0;i<nodes.length-1;i++)for(let j=0;j<=32;j++){if(i&&j===0)continue;let p=curve(nodes[Math.max(0,i-1)],nodes[i],nodes[i+1],nodes[Math.min(nodes.length-1,i+2)],j/32);if(path.length)L+=Math.hypot(p[0]-path.at(-1).x,p[1]-path.at(-1).y);path.push({x:p[0],y:p[1],s:L})}
 function point(s){s=cl(s,0,L);let lo=0,hi=path.length-1;while(hi-lo>1){let m=(lo+hi)>>1;if(path[m].s<s)lo=m;else hi=m}let a=path[lo],b=path[hi],t=(s-a.s)/(b.s-a.s||1);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
 function angle(s){let a=point(s-6),b=point(s+6);return Math.atan2(b.y-a.y,b.x-a.x)}
 function safe(s){let a=angle(s-17),b=angle(s+17);if(s<20||s>L-20)return 210;let c=Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)))/34;return cl(Math.sqrt(210/Math.max(.0001,c)),65,210)}
 function nearest(x,y,idx){let best=1e9,res;for(let i=Math.max(0,idx-35);i<Math.min(path.length-1,idx+36);i++){let a=path[i],b=path[i+1],dx=b.x-a.x,dy=b.y-a.y,t=cl(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),px=a.x+t*dx,py=a.y+t*dy,d=(x-px)**2+(y-py)**2;if(d<best){best=d;res={s:a.s+t*(b.s-a.s),x:px,y:py,d:Math.sqrt(d),idx:i}}}return res}
 const bridges=[];
 for(let i=0;i<path.length-1;i++)for(let j=i+72;j<path.length-1;j++){
  const a=path[i],b=path[i+1],c=path[j],d=path[j+1],ax=b.x-a.x,ay=b.y-a.y,bx=d.x-c.x,by=d.y-c.y,den=ax*by-ay*bx;
  if(Math.abs(den)<1e-8)continue;
  const dx=c.x-a.x,dy=c.y-a.y,u=(dx*by-dy*bx)/den,v=(dx*ay-dy*ax)/den;
  if(u<0||u>=1||v<0||v>=1)continue;
  const x=a.x+u*ax,y=a.y+u*ay,under=a.s+u*(b.s-a.s),over=c.s+v*(d.s-c.s);
  if(bridges.some(q=>Math.hypot(q.x-x,q.y-y)<5))continue;
  const sin=Math.max(.35,Math.abs(Math.sin(angle(under)-angle(over))));
  bridges.push({x,y,under,over,half:cl(28/sin+18,46,99),underHalf:cl(32/sin+12,44,104)});
 }
 const bounds={minX:Math.min(...path.map(p=>p.x)),maxX:Math.max(...path.map(p=>p.x)),minY:Math.min(...path.map(p=>p.y)),maxY:Math.max(...path.map(p=>p.y))};
 return {...track,path,L,point,angle,safe,nearest,bridges,bounds};
}
// A bridge has a real, solid corridor. Ordinary terrain still allows recovery.
export const bridgeRailOffset=28;
export const bridgeCenterLimit=20;
export function bridgeAt(track,s){
 for(const b of track.bridges){
  if(Math.abs(s-b.over)<=b.half)return {bridge:b,kind:'over'};
  if(Math.abs(s-b.under)<=b.underHalf)return {bridge:b,kind:'under'};
 }
 return null;
}
export function createRace(track){let {x,y}=track.path[0];return {track,x,y,vx:0,vy:0,fuel:track.boosts,t:0,p:track.nearest(x,y,0),mode:'ready',offtime:0,flash:0,stoppedFor:0,oilCarry:0,heading:track.angle(0)}}
export function boost(r){if(!['ready','race'].includes(r.mode)||r.fuel===0)return false; r.mode='race';let a=r.track.angle(r.p.s);r.vx+=Math.cos(a)*57;r.vy+=Math.sin(a)*57;let speed=Math.hypot(r.vx,r.vy);if(speed>270){r.vx*=270/speed;r.vy*=270/speed}r.fuel--;r.flash=.23;return true}
export function advance(r,dt){
 if(r.mode!=='race')return;
 let oldS=r.p.s,oldX=r.x,oldY=r.y,oldP=r.p;
 let speed=Math.hypot(r.vx,r.vy),a=r.track.angle(r.p.s),tx=Math.cos(a),ty=Math.sin(a),nx=-ty,ny=tx;
 let offset=(r.x-r.p.x)*nx+(r.y-r.p.y)*ny,vn=r.vx*nx+r.vy*ny;
 let z=surfaceAt(r.track,r.p.s,r.p.d),mix=z?blend(z,r.p.s):0;
 // A tyre coated in oil remains slippery beyond the visible puddle.
 if(z?.type==='oil')r.oilCarry=Math.max(r.oilCarry||0,mix);else r.oilCarry=Math.max(0,(r.oilCarry||0)-dt/.48);
 let grip=Math.min(roadGrip(r.track,r.p.s,r.p.d),1-.60*r.oilCarry);
 let strength=260*cl(1-Math.max(0,r.p.d-17)/70,.3,1)*grip,force=cl((-30*offset-7*vn)*grip,-strength,strength);
 let friction=11+.045*speed+(z?(z.drag+z.speedDrag*speed)*mix:0)+(r.p.d>17?48+1.1*(r.p.d-17)+.45*speed:0);
 let dv=Math.min(speed,friction*dt);if(speed>0){r.vx*=1-dv/speed;r.vy*=1-dv/speed}
 r.vx+=nx*force*dt;r.vy+=ny*force*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.p=r.track.nearest(r.x,r.y,r.p.idx);r.t+=dt;
 if(r.p.d>17)r.offtime+=dt;
 let newAngle=speed>12?Math.atan2(r.vy,r.vx):r.track.angle(r.p.s);
 r.heading+=Math.atan2(Math.sin(newAngle-r.heading),Math.cos(newAngle-r.heading))*Math.min(1,dt*15);
 r.flash=Math.max(0,r.flash-dt);
 // The rail applies on the deck and through the confined underpass.
 // Checking the previous and current projections prevents skipping a rail at high speed.
 if(r.track.bridges.length&&r.p.d>bridgeCenterLimit){
  const before=bridgeAt(r.track,oldS),after=bridgeAt(r.track,r.p.s),hit=after||before;
  if(hit){
   if(!before&&oldP.d>bridgeCenterLimit){
    // Approaching from outside the opening: stop at the entrance without snapping sideways.
    r.x=oldX;r.y=oldY;r.p=oldP;
   }else{
    const f=bridgeCenterLimit/r.p.d;
    r.x=r.p.x+(r.x-r.p.x)*f;r.y=r.p.y+(r.y-r.p.y)*f;
    r.p=r.track.nearest(r.x,r.y,r.p.idx);
   }
   r.crashReason='bridge';r.bridgeImpact=hit.kind;r.mode='crash';return;
  }
 }
 if(r.p.d>62){r.mode='crash';return}
 if(r.p.s>=r.track.L-2&&r.p.d<24&&r.t<=r.track.limit+1e-8){r.t=Math.min(r.t,r.track.limit);r.mode='finish';return}
 if(r.t>=r.track.limit){r.mode='timeout';r.t=r.track.limit;return}
 // Exhausted boosts alone do not end a race: a rolling or recovering car stays alive.
 let stopped=r.fuel===0&&Math.hypot(r.vx,r.vy)<2.5&&Math.abs(r.p.s-oldS)<.035&&(r.p.d<3||Math.abs(force)<14);
 r.stoppedFor=stopped?r.stoppedFor+dt:0;
 if(r.stoppedFor>=.55){r.mode='empty';r.vx=0;r.vy=0;}
}
export function target(r){let s=Math.hypot(r.vx,r.vy),a=210;for(let d=0;d<Math.max(85,s*.9);d+=5)a=Math.min(a,r.track.safe(r.p.s+d)*Math.sqrt(advisoryGrip(r.track,r.p.s+d)));return a}
export function medal(track,t){return t<=track.gold?'gold':t<=track.silver?'silver':t<=track.limit?'bronze':null}
