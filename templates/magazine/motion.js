({
 accentCard(card,play){
   play(card.querySelector('svg'),[{translate:'-18px 12px',filter:'drop-shadow(12px 0 #f85b3570)'},{translate:'0 0',filter:'drop-shadow(0 0 transparent)'}],620,880);
 },
 enter({s,intro,batch,smooth,focus,fade,rise}){
   if(s.dataset.type==='scene'){
     intro(fade,{duration:660});
     batch('.art',[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],0,1050);
 batch('.copy h2',[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],250,950);
 batch('.copy .en,.copy p',rise,610,790,200);
     return;
   }
   batch('.barcode',[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],1310,860);
   batch('.rows article>span',[{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],750,690,255);
   intro([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:750,easing:smooth});
   batch('.bg',[{clipPath:'circle(0% at 72% 42%)'},{clipPath:'circle(100% at 72% 42%)'}],90,1250);
   batch('.top,.foot',fade,320,800);
   batch('.rule',[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],430,1200);
   batch('.reveal>span',[{transform:'translateY(115%) skewY(5deg)'},{transform:'none'}],210,960,145);
   batch('.ticket',[{translate:'-220px 870px',rotate:'-22deg'},{translate:'0 0',rotate:'0deg'}],350,1050,380);
   batch('article',[{opacity:0,transform:'translateX(140px)'},{opacity:1,transform:'none'}],610,900,255);
   batch('.sub,.sub2',rise,870,1050);
 },
 paint({scene,ctx,tau,dust,routes,ripple,glow,t}){
   if(scene==='m1'){
     if(t<.7)return;
     for(const [a,b,c] of dust){
       const x=(a+t*.106)%1;
       const y=180+b*508;
       const r=2+10*c*c;
       ctx.fillStyle=b<.22?'#ed3915':'#161412';
       ctx.globalAlpha=Math.min(1,(t-.7)*2)*Math.sin(x*Math.PI)*.84;
       ctx.fillRect(1610+x*354,y,r*(c>.92?3:1),r);
     }
     ctx.globalAlpha=1;return;
   }
 }
})
