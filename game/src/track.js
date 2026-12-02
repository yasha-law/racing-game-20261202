import {TRACK,TRACK_WIDTH} from './config.js';
const pts=TRACK.points.map(([x,y])=>({x:640+x*252,y:390+y*252}));
export function trackPoint(t,offset=0){const n=pts.length,f=((t%n)+n)%n,i=Math.floor(f),a=f-i,p=pts[i],q=pts[(i+1)%n],dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1;return{x:p.x+dx*a-dy/l*offset,y:p.y+dy*a+dx/l*offset,angle:Math.atan2(dy,dx),i,a};}
export function trackAt(x,y){let best={d:Infinity,t:0};for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],dx=q.x-p.x,dy=q.y-p.y,l2=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((x-p.x)*dx+(y-p.y)*dy)/l2)),px=p.x+u*dx,py=p.y+u*dy,d=Math.hypot(x-px,y-py);if(d<best.d)best={d,t:i+u,angle:Math.atan2(dy,dx)};}return{...best,on:best.d<TRACK_WIDTH/2-5};}
export function trackGeometry(){return pts;}
export function checkpointIndex(t){return Math.floor((((t%pts.length)+pts.length)%pts.length)/2.1)%8;}
export function racingTarget(t,ahead=1){return trackPoint(t+ahead,0);}
