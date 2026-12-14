({
 accentCard(card,play){
   play(card.querySelector('svg'),[{filter:'brightness(1)'},{filter:'brightness(2) drop-shadow(0 0 16px #379aff)'},{filter:'brightness(1) drop-shadow(0 0 9px #227cff)'}],1100,970,'ease-in-out');
 },
 enter({s,intro,batch,smooth,focus,fade,rise}){
   if(s.dataset.type==='scene'){
     intro(fade,{duration:660});
     batch('.art',[{clipPath:'inset(50% 0)'},{clipPath:'inset(0)'}],0,950);
 batch('.beam',[{translate:'0 -540px',opacity:0},{opacity:1},{translate:'0 540px',opacity:0}],70,1170,0,'ease-in-out');
 batch('.copy>*',focus,360,860,200);
     return;
   }
   batch('svg circle[stroke-dasharray]',[{strokeDashoffset:184},{strokeDashoffset:0}],1100,3300);
   batch('.caps article span',[{opacity:0,filter:'blur(12px)'},{opacity:1,filter:'blur(0)'}],760,720,260);
   intro(fade,{duration:500});
   batch('.bg',[{opacity:.2,transform:'scale(1.28)',filter:'brightness(2.8)'},{opacity:1,transform:'scale(1)',filter:'brightness(1)'}],0,1700);
   batch('.label,.stamp',fade,270);
   batch('h1 span,h2',focus,310,1100,170);
   batch('.t1 p',rise,1000);
   batch('.node:not(.right)',rise,650,880,240);
   batch('.gate',focus,1150);
   batch('.right',rise,1780);
   batch('.caps article',rise,570,1050,260);
   batch('svg',[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],800,1400,0,'ease-in-out');
 },
 paint({scene,ctx,tau,dust,routes,ripple,glow,t}){
   ctx.globalCompositeOperation='lighter';
   if(scene==='t2'){
     const tick=(t+2.35)%3.4;
     routes.forEach(({path,length},i)=>{
       let k=(tick-[0,.32,1.64][i])/1.08;
       if(k<0||k>1)return;
       const pt=path.getPointAtLength(length*k);
       glow(pt.x,pt.y,44,'44,154,255',.85);
       ctx.beginPath();ctx.arc(pt.x,pt.y,7,0,tau);ctx.fillStyle='#c9ffff';ctx.fill();
     });
     glow(960,636,211,'32,121,255',.1+.32*Math.exp(-((tick-1.52)**2)*15));return;
   }
   if(scene==='t3'){
     for(let j=0;j<30;j++){
       ctx.strokeStyle='rgba(37,157,255,'+(.09+.24*(1-j/30))+')';
       ctx.lineWidth=j%5===0?1.9:1;ctx.beginPath();
       for(let x=0;x<=1920;x+=8){
         const y=926+2*j+55*Math.sin(x*.004+t*.84+j*.075)+44*Math.cos(x*.006-t*.6-j*.04);
         ctx.lineTo(x,y);
       }ctx.stroke();
     }return;
   }
   const blue=scene==='t1';
   if(blue)glow(1360,460,255,'34,145,255',.25+.2*Math.sin(t*2.1));
   for(const [a,b,c] of dust){
     const x=812+a*1108+30*Math.sin(c*20+t*.48);
     const y=(b*930+930-(20+c*23)*t%930)%930;
     ctx.fillStyle=blue?'#90dbff':'#ffe3ac';ctx.globalAlpha=(.5+.5*Math.sin(20*b+t*1.1))*c*.78;
     const r=1+2*c;ctx.fillRect(x,y,r,r);
   }ctx.globalAlpha=1;
 }
})
