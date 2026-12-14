({
 accentCard(card,play){
   play(card.querySelector('svg'),[{rotate:'-10deg',scale:'.85'},{rotate:'5deg',scale:'1.06'},{rotate:'0deg',scale:'1'}],460,1280,'ease-in-out');
 },
 enter({s,intro,batch,smooth,focus,fade,rise}){
   if(s.dataset.type==='scene'){
     intro(fade,{duration:660});
     batch('.art',[{opacity:0,transform:'perspective(1600px) rotateY(-64deg) scale(.72)'},{opacity:1,transform:'none'}],160,1110,0,'cubic-bezier(.25,1.2,.4,1)');
 batch('.copy>*',rise,280,810,180);
 batch('.art img',[{scale:'1.18'},{scale:'1'}],370,1650);
     return;
   }
   batch('.metric',[{scale:'1'},{scale:'1.045'},{scale:'1'}],2060,480,460,'ease-in-out');
   batch('.b3 h3,.b3 p',rise,860,700,110);
   intro(fade,{duration:410});
   batch('.tile',[{opacity:0,transform:'perspective(1500px) translateY(135px) rotateX(-22deg) scale(.87)'},{opacity:1,transform:'none'}],70,970,115,'cubic-bezier(.22,1.14,.32,1)');
   batch('h1,h2,.tile p',rise,420,850);
   batch('.photo img',[{transform:'scale(1.23)'},{transform:'scale(1)'}],240,1800);
   batch('svg rect',[{transform:'translateY(210px)'},{transform:'none'}],610,760,60);
   batch('svg ellipse,svg path:not(.cursor path)',[{opacity:0,translate:'35px 0'},{opacity:1,translate:'0 0'}],500,700,22);
   batch('.shape svg',[{transform:'rotate(-125deg) scale(.3)'},{transform:'none'}],490,1450,140);
   batch('.cursor',[{transform:'translate(260px,210px)'},{transform:'none'}],680,770);
   for(const delay of (s.dataset.taps==="2"?[1470,1920]:[1470])){
     batch('.cursor,.button',[{translate:'0 0'},{translate:'0 15px'},{translate:'0 0'}],delay,275,0,'ease-in-out');
   }
   batch('.metric .value',rise,1930,720,460);
   batch('.explain p',fade,2450);
 }
})
