import {STEP,BEST_KEY} from './config.js';
import {createWorld,resetWorld,stepWorld} from './cars.js';
import {createInput} from './input.js';
import {createAudio} from './audio.js';
import {createRenderer} from './render.js';
import {stageShot} from './shots.js';
const params=new URLSearchParams(location.search),raw=Number.parseInt(params.get('seed')||'20261202',10),seed=Number.isFinite(raw)?raw:20261202;
const canvas=document.getElementById('game'),status=document.getElementById('status'),world=createWorld(seed),input=createInput(canvas),audio=createAudio(),renderer=createRenderer(canvas);let screen='title',acc=0,last=performance.now(),best=0,muted=false,countPlayed=false,wasRestart=false,wasPause=false,wasMute=false,countMark=3;
try{best=Number(localStorage.getItem(BEST_KEY))||0;}catch{}
function start(){resetWorld(world);world.cars.find(c=>c.id===0).bestLap=best||Infinity;screen='countdown';audio.unlock();countPlayed=false;countMark=3;}
function frame(now){requestAnimationFrame(frame);const a=input.read(),restartEdge=a.restart&&!wasRestart,pauseEdge=a.pause&&!wasPause,muteEdge=a.mute&&!wasMute;wasRestart=a.restart;wasPause=a.pause;wasMute=a.mute;if(restartEdge)start();else if(pauseEdge&&screen==='play')screen='paused';else if(pauseEdge&&screen==='paused')screen='play';if(muteEdge){muted=!muted;audio.setMuted(muted);}if((input.consumeClick()||a.confirm)&&(screen==='title'||screen==='results'))start();acc+=Math.min(.25,(now-last)/1000);last=now;if(screen==='play'||screen==='countdown'){while(acc>=STEP){stepWorld(world,STEP,a);if(world.state==='countdown'){const mark=Math.ceil(world.count);if(mark<countMark){countMark=mark;audio.beep(360+mark*110,.16);}}if(world.state==='play')screen='play';if(world.state==='results'){screen='results';const p=world.cars.find(c=>c.id===0);if(p.bestLap<best){best=p.bestLap;try{localStorage.setItem(BEST_KEY,String(best));}catch{} }audio.finish();}if(world.state==='play'&&!countPlayed){audio.start();countPlayed=true;}acc-=STEP;}}else acc=0;const p=world.cars.find(c=>c.id===0);audio.update(p.speed,p.drift);renderer.draw(world,screen);status.textContent=`${screen} lap ${p.laps+1} speed ${Math.round(p.speed*1.15)}`;}
if(params.has('shot')){const shot=stageShot(params.get('shot'),world);renderer.draw(world,shot.screen);renderer.draw(world,shot.screen);window.__shotReady=true;}else{requestAnimationFrame(frame);}
