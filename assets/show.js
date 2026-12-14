'use strict';
const $=s=>document.querySelector(s),slides=[...document.querySelectorAll('section')];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ui=$('footer'),screenEl=$('#screen'),timeBar=$('#time');
const size=()=>screenEl.style.setProperty('--fit',Math.min(innerWidth/1920,innerHeight/1080));
size();addEventListener('resize',size);
// Fit each heading before its entrance animation and before the first print.
function fitTitles(){
 for(const s of slides){
   const h=s.querySelector('h1,h2');
   const width=s.matches('.focus')?(s.matches('.with-image')?1010:1610):Number(s.dataset.width);
   if(!h||!width)continue;
   s.style.display='block';
   const probe=h.cloneNode(true);
   probe.style.cssText='position:absolute;width:max-content;max-width:none;white-space:nowrap;visibility:hidden';
   h.parentNode.appendChild(probe);
   if(probe.offsetWidth>width){
     h.style.fontSize=Math.max(46,Math.floor(parseFloat(getComputedStyle(h).fontSize)*width/probe.offsetWidth))+'px';
   }
   probe.remove();s.style.removeProperty('display');
 }
}
fitTitles();
let page=-1,playing=false,elapsed=0,ambient=0,last=0,ended=false,hideTimer,removeTimer,raf,paint,freeze=false;
const duration=()=>Number(slides[page].dataset.ms);
const pad=n=>String(n).padStart(2,'0');
function showUI(){
 document.body.classList.remove('idle');
 clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>document.body.classList.add('idle'),playing?1700:3900);
}
function controls(){
 $('#counter').textContent=pad(page+1)+' / '+pad(slides.length);
 $('#prev').disabled=page===0;
 $('#next').disabled=page===slides.length-1;
 const name=ended?'重播':playing?'暂停':elapsed?'继续':'自动播放';
 const icon=playing?'M8 5v14m8-14v14':ended?'M4 10a8 8 0 1 1 1 7M4 4v6h6':'M6 4l13 8-13 8Z';
 $('#play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+icon+'"/></svg><span>'+name+'</span>';
 $('#play').title=name+' (空格)';$('#play').setAttribute('aria-label',name);
 for(const b of $('#styles').children)b.setAttribute('aria-current',page>=+b.dataset.go && (!b.nextElementSibling||page<+b.nextElementSibling.dataset.go));
 timeBar.style.transform='scaleX('+elapsed/duration()+')';
}
const smooth='cubic-bezier(.19,.85,.22,1)';
function enter(s){
 if(reduce)return;
 const batch=(selector,frames,delay=0,duration=900,gap=105,easing=smooth,opts={})=>{
   for(const [i,el] of [...s.querySelectorAll(selector)].entries())
    el.animate(frames,{duration,delay:delay+i*gap,easing,fill:'backwards',...opts});
 };
 const rise=[{opacity:0,transform:'translateY(48px)'},{opacity:1,transform:'none'}];
 const focus=[{opacity:0,filter:'blur(20px)',transform:'translateY(18px)'},{opacity:1,filter:'blur(0)',transform:'none'}];
 const fade=[{opacity:0},{opacity:1}];

 if(s.dataset.motion==='none')return;
 if(s.dataset.motion==='soft'){s.animate(fade,{duration:580});return}
 const preset=transitions[s.dataset.theme][Number(s.dataset.transition)-1];
 function intro(frames,options){
   if(!preset)return s.animate(frames,options);
   return s.animate(preset.frames,{duration:Math.min(preset.ms,Number(s.dataset.ms)),easing:'cubic-bezier(.33,.06,.22,1)'});
 }
 if(s.dataset.type==='cards')return enterCards({s,intro,batch,fade,rise,focus,smooth});
 if(s.dataset.type==='compare'){
   intro(fade,{duration:490});
   batch('.copy>*',rise,110,700,140);
   batch('.measure i',[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],520,960,210);
   batch('.measure strong',fade,990,690,210);
   return;
 }
 if(s.matches('.focus')){
   intro(fade,{duration:700});batch('.en,h2,p',focus,230,1170,235);
   return;
 }
 themes[s.dataset.theme].enter({s,intro,batch,smooth,focus,fade,rise});
}
function canvasScene(s){
 const cv=s.querySelector('canvas');if(!cv)return null;
 cv.width=1920;cv.height=1080;
 const ctx=cv.getContext('2d'),tau=2*Math.PI;
 const routes=[...s.querySelectorAll('svg path')].map(path=>({path,length:path.getTotalLength()}));
 const dust=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()]);
 function glow(x,y,r,color,strength){
   const grad=ctx.createRadialGradient(x,y,0,x,y,r);
   grad.addColorStop(0,'rgba('+color+','+strength+')');grad.addColorStop(1,'rgba('+color+',0)');
   ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
 }
 function ripple(x,y,age){
   const radius=1000*age;
   ctx.save();ctx.translate(x,y);ctx.scale(1,.235);
   for(let j=0;j<13;j++){
     const r=radius-j*9;if(r<1)break;
     const g=ctx.createLinearGradient(-r,0,r,0);
     g.addColorStop(0,'#694b2d');g.addColorStop(.32,'#ffd492');g.addColorStop(.49,'#735034');g.addColorStop(.77,'#ffebc0');g.addColorStop(1,'#462b0c');
     ctx.globalAlpha=(1-age)**1.7*(1-j/13)*.92;
     ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.lineWidth=j%3?2:6;ctx.strokeStyle=g;ctx.stroke();
   }
   ctx.restore();
 }
 const scene=s.classList[1];
 return t=>{
   ctx.clearRect(0,0,1920,1080);
   themes[s.dataset.theme].paint?.({scene,ctx,tau,dust,routes,ripple,glow,t});
 };
}
function run(){
 cancelAnimationFrame(raf);
 last=performance.now();
 if(!freeze&&!document.hidden&&(playing||(paint&&!reduce)))raf=requestAnimationFrame(frame);
}
function frame(now){
 const dt=Math.max(0,now-last);last=now;
 if(playing){
   elapsed+=dt;
   if(elapsed>=duration()){
     if(page<slides.length-1){go(page+1,true);return}
     elapsed=duration();playing=false;ended=true;freeze=true;
     controls();showUI();return;
   }
   timeBar.style.transform='scaleX('+elapsed/duration()+')';
 }
 ambient+=dt;
 if(paint&&!reduce)paint(ambient/1000);
 raf=requestAnimationFrame(frame);
}
function discard(s){
 s.classList.remove('on','old');
 for(const a of s.getAnimations({subtree:true}))a.cancel();
}
function go(index,auto=false){
 if(index<0||index>=slides.length)return;
 clearTimeout(removeTimer);
 document.querySelectorAll('.old').forEach(discard);
 if(page>=0){
   const old=slides[page];old.setAttribute('aria-hidden','true');
   if(index===page||reduce)discard(old);
   else{
     old.classList.replace('on','old');

     removeTimer=setTimeout(()=>discard(old),1200);
   }
 }
 playing=auto;ended=freeze=false;page=index;elapsed=ambient=0;
 const s=slides[page];s.classList.add('on');s.removeAttribute('aria-hidden');
 paint=canvasScene(s);
 if(paint&&(reduce||s.dataset.motion!=='full')){paint(2.15);paint=null}
 if(paint)paint(0);
 enter(s);controls();run();
 if(location.hash!=='#'+(page+1))history.replaceState(null,'','#'+(page+1));
 if(!auto)showUI();
}
function pause(){
 playing=false;freeze=true;
 slides[page].getAnimations({subtree:true}).forEach(a=>a.pause());
 controls();run();showUI();
}
function toggle(){
 if(playing){pause();return}
 if(ended){go(0,true);showUI();return}
 freeze=false;playing=true;
 slides[page].getAnimations({subtree:true}).forEach(a=>{if(a.playState==='paused')a.play()});
 controls();run();showUI();
}
async function full(){
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{ $('#full').title='当前浏览器不支持全屏，请横屏观看' }
}
function step(n){
 if(page+n<0||page+n>=slides.length){if(playing)pause();showUI();return}
 go(page+n);
}
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#play').onclick=toggle;$('#full').onclick=full;
if(!document.fullscreenEnabled)$('#full').hidden=true;
for(const btn of $('#styles').children)btn.onclick=()=>go(+btn.dataset.go);
ui.addEventListener('click',e=>{if(e.detail)document.activeElement.blur();showUI()});
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.key.toLowerCase();
 if(['arrowright','pagedown','arrowdown'].includes(k))step(1);
 else if(['arrowleft','pageup','arrowup'].includes(k))step(-1);
 else if(k===' '&&!e.repeat)toggle();
 else if(k==='f'&&!e.repeat)full();
 else if(k==='home')go(0);
 else if(k==='end')go(slides.length-1);
 else if(/^[1-9]$/.test(k)){const nav=$('#styles').children; if(!nav.length)go(+k-1);else if(nav[+k-1])go(+nav[+k-1].dataset.go)}
 else return;
 e.preventDefault();
});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse')showUI()});
let finger;
screenEl.addEventListener('pointerdown',e=>{finger=[e.clientX,e.clientY]});
screenEl.addEventListener('pointerup',e=>{
 if(!finger)return;
 const dx=e.clientX-finger[0],dy=e.clientY-finger[1];finger=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))step(dx>0?-1:1);
 else if(e.pointerType==='touch')showUI();
 else if(playing)pause();else if(e.clientX<innerWidth*.24)step(-1);else if(page===slides.length-1)go(0);else step(1);
});
screenEl.addEventListener('pointercancel',()=>finger=null);
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')showUI()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause();else run()});
addEventListener('beforeprint',()=>{if(playing)pause();slides.forEach(s=>s.getAnimations({subtree:true}).forEach(a=>a.finish()))});
function start(){go(Math.max(0,Math.min(slides.length-1,parseInt(location.hash.slice(1),10)-1||0)))}
addEventListener('hashchange',start);
start();
