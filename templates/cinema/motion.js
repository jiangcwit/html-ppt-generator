({
 accentCard(card,play){
   play(card.querySelector('svg'),[{opacity:.28,scale:'1.16'},{opacity:1,scale:'1'}],370,2100,'ease-out');
 },
 enter({s,intro,batch,smooth,focus,fade,rise}){
   if(s.dataset.type==='scene'){
     intro(fade,{duration:660});
     batch('.art img',[{scale:'1.12'},{scale:'1'}],0,9800,0,'ease-out');
 batch('.copy .en,.copy p',fade,690,1350,870);
 batch('.copy h2',[{letterSpacing:'.22em',opacity:0,filter:'blur(14px)'},{letterSpacing:'.04em',opacity:1,filter:'blur(0)'}],360,1700);
     return;
   }
   batch('.list b',[{opacity:0,filter:'blur(9px)'},{opacity:1,filter:'blur(0)'}],1650,1050,690);
   batch('.c1 .en',[{letterSpacing:'.76em'},{letterSpacing:'.46em'}],450,1900);
   intro([{opacity:0},{opacity:1}],{duration:1150,easing:'ease-in-out'});
   batch('img',[{transform:'scale(1.003)'},{transform:'scale(1.085)'}],0,15500,0,'linear',{fill:'both'});
   batch('.en',fade,500,1650);
   batch('h1,.c3 h2',focus,650,1900);
   batch('.c1 p',fade,1590,1700);
   batch('.c2 p',focus,450,1400);
   batch('.c2 h2',focus,1670,1750);
   batch('.list p',rise,1460,1330,690);
 },
 paint({scene,ctx,tau,dust,routes,ripple,glow,t}){
   ctx.globalCompositeOperation='lighter';
   if(scene==='c2'){
     for(let n=0;n<3;n++){
       ripple(825,732,(t/5.8+n/3)%1);ripple(1095,732,((t+5.24)/5.8+n/3)%1);
     }
     glow(825,732,45,'247,186,98',.45);glow(1095,732,45,'247,186,98',.45);return;
   }
   if(scene==='c1')glow(1420,687,370,'255,180,95',.08+.05*Math.cos(t*1.15));
   for(const [a,b,c] of dust){
     const x=812+a*1108+30*Math.sin(c*20+t*.48);
     const y=(b*930+930-(20+c*23)*t%930)%930;
     ctx.fillStyle='#ffe3ac';ctx.globalAlpha=(.5+.5*Math.sin(20*b+t*1.1))*c*.78;
     const r=1+2*c;ctx.fillRect(x,y,r,r);
   }ctx.globalAlpha=1;
 }
})
