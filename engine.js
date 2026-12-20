export const tracks=[
{id:'momentum',name:'Momentum',difficulty:'Easy',limit:12,boosts:10,gold:8.0,silver:9.6,theme:['#243a31','#56734b','#758064'],nodes:[[65,365],[190,365],[425,365],[570,350],[625,280],[625,170],[580,90],[460,75],[280,75],[70,75]]},
{id:'hairpin',name:'Hairpin',difficulty:'Medium',limit:13,boosts:12,gold:10.0,silver:11.5,theme:['#192e2f','#50624c','#736d55'],nodes:[[65,374],[195,374],[390,374],[535,365],[610,309],[592,246],[503,226],[365,226],[254,210],[220,163],[245,106],[335,78],[490,78],[653,78]]},
{id:'technical',name:'Technical',difficulty:'Hard',limit:16,boosts:15,gold:13.9,silver:15.0,theme:['#2d2937','#62546c','#856b64'],nodes:[[65,380],[180,380],[420,380],[575,355],[620,295],[565,250],[380,250],[250,250],[180,211],[190,160],[270,145],[430,150],[530,125],[555,70],[470,55],[220,55],[65,55]]}
];
export const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeTrack(track){
 const path=[];let L=0;const nodes=track.nodes;
 function curve(a,b,c,d,t){let t2=t*t,t3=t2*t;return [0,1].map(k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3))}
 for(let i=0;i<nodes.length-1;i++)for(let j=0;j<=32;j++){if(i&&j===0)continue;let p=curve(nodes[Math.max(0,i-1)],nodes[i],nodes[i+1],nodes[Math.min(nodes.length-1,i+2)],j/32);if(path.length)L+=Math.hypot(p[0]-path.at(-1).x,p[1]-path.at(-1).y);path.push({x:p[0],y:p[1],s:L})}
 function point(s){s=cl(s,0,L);let lo=0,hi=path.length-1;while(hi-lo>1){let m=(lo+hi)>>1;if(path[m].s<s)lo=m;else hi=m}let a=path[lo],b=path[hi],t=(s-a.s)/(b.s-a.s||1);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}}
 function angle(s){let a=point(s-6),b=point(s+6);return Math.atan2(b.y-a.y,b.x-a.x)}
 function safe(s){let a=angle(s-17),b=angle(s+17);if(s<20||s>L-20)return 210;let c=Math.abs(Math.atan2(Math.sin(b-a),Math.cos(b-a)))/34;return cl(Math.sqrt(210/Math.max(.0001,c)),65,210)}
 function nearest(x,y,idx){let best=1e9,res;for(let i=Math.max(0,idx-35);i<Math.min(path.length-1,idx+36);i++){let a=path[i],b=path[i+1],dx=b.x-a.x,dy=b.y-a.y,t=cl(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy||1),0,1),px=a.x+t*dx,py=a.y+t*dy,d=(x-px)**2+(y-py)**2;if(d<best){best=d;res={s:a.s+t*(b.s-a.s),x:px,y:py,d:Math.sqrt(d),idx:i}}}return res}
 return {...track,path,L,point,angle,safe,nearest};
}
export function createRace(track){let {x,y}=track.path[0];return {track,x,y,vx:0,vy:0,fuel:track.boosts,t:0,p:track.nearest(x,y,0),mode:'ready',offtime:0,flash:0,heading:track.angle(0)}}
export function boost(r){if(!['ready','race'].includes(r.mode)||r.fuel===0)return false; r.mode='race';let a=r.track.angle(r.p.s);r.vx+=Math.cos(a)*57;r.vy+=Math.sin(a)*57;let speed=Math.hypot(r.vx,r.vy);if(speed>270){r.vx*=270/speed;r.vy*=270/speed}r.fuel--;r.flash=.23;return true}
export function advance(r,dt){
 if(r.mode!=='race')return;
 let speed=Math.hypot(r.vx,r.vy),a=r.track.angle(r.p.s),tx=Math.cos(a),ty=Math.sin(a),nx=-ty,ny=tx;
 let offset=(r.x-r.p.x)*nx+(r.y-r.p.y)*ny,vn=r.vx*nx+r.vy*ny;
 let strength=260*cl(1-Math.max(0,r.p.d-17)/70,.3,1),force=cl(-30*offset-7*vn,-strength,strength);
 let friction=11+.045*speed+(r.p.d>17?48+1.1*(r.p.d-17)+.45*speed:0);
 let dv=Math.min(speed,friction*dt);if(speed>0){r.vx*=1-dv/speed;r.vy*=1-dv/speed}
 r.vx+=nx*force*dt;r.vy+=ny*force*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.p=r.track.nearest(r.x,r.y,r.p.idx);r.t+=dt;
 if(r.p.d>17)r.offtime+=dt;
 let newAngle=speed>12?Math.atan2(r.vy,r.vx):r.track.angle(r.p.s);
 r.heading+=Math.atan2(Math.sin(newAngle-r.heading),Math.cos(newAngle-r.heading))*Math.min(1,dt*15);
 r.flash=Math.max(0,r.flash-dt);
 if(r.p.d>62){r.mode='crash';return}
 if(r.p.s>=r.track.L-2&&r.p.d<24&&r.t<=r.track.limit+1e-8){r.t=Math.min(r.t,r.track.limit);r.mode='finish';return}
 if(r.t>=r.track.limit){r.mode='timeout';r.t=r.track.limit}
}
export function target(r){let s=Math.hypot(r.vx,r.vy),a=210;for(let d=0;d<Math.max(85,s*.9);d+=5)a=Math.min(a,r.track.safe(r.p.s+d));return a}
export function medal(track,t){return t<=track.gold?'gold':t<=track.silver?'silver':t<=track.limit?'bronze':null}
