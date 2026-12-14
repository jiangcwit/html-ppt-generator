// Use independent tracks for panel position and its contents. All tracks can be
// paused and sought via getAnimations(), including the graphic's individual parts.
function enterCards({s,intro,batch,fade,rise,focus,smooth}){
 intro(fade,{duration:520});
 batch('.folio',fade,230,740);
 batch('h2',rise,270,780);
 const entry=Number(s.dataset.entry),detail=Number(s.dataset.detail);
 const ease='cubic-bezier(.2,.72,.2,1)';
 const panels=[...s.querySelectorAll('article')];
 const slide=(...steps)=>steps.map((transform,i)=>({opacity:i?1:0,transform}));
 const wipe=clipPath=>[{clipPath},{clipPath:'inset(0%)'}];
 for(const [i,card] of panels.entries()){
   const side=i-1;
   const rank=entry===4?[1,0,2][i]:i;
   const t=490+rank*(entry===3?320:235);
   const play=(node,frames,delay,duration,easing=smooth)=>
     node.animate(frames,{delay:t+delay,duration,easing,fill:'backwards'});
   const entrances=[
     slide('translateY(150px)','none'),
     slide('translate('+(-side*440)+'px,90px) rotate('+(-side*13)+'deg) scale(.72)','none'),
     slide('perspective(1500px) rotateX(-70deg)','perspective(1500px) rotateX(4deg)','none'),
     wipe(side===0?'inset(0% 50%)':side<0?'inset(0% 0% 0% 100%)':'inset(0% 100% 0% 0%)'),
     slide('translateY(-130px) scale(.83)','translateY(10px) scale(1.02)','none')
   ];
   play(card,entrances[entry-1],0,900,ease);
   const part=(selector,frames,delay,duration=720)=>play(card.querySelector(selector),frames,delay,duration);
   const spin=slide('rotate(-100deg) scale(.25)','none');
   const pop=slide('scale(.2)','scale(1.12)','none');
   const scan=wipe('inset(0% 100% 0% 0%)');
   const track=[{letterSpacing:'.22em',opacity:0},{letterSpacing:'0em',opacity:1}];
   part('.serial',[rise,pop,scan,focus,spin][detail-1],210);
   part('i',[{scale:'0 1'},{scale:'1 1'}],370,920);
   part('h3',[scan,rise,focus,track,pop][detail-1],480);
   part('p',[fade,scan,rise,fade,focus][detail-1],680,820);
   themes[s.dataset.theme].accentCard?.(card,play);
   const pieces=card.querySelectorAll('svg>*');
   pieces.forEach((piece,j)=>{
     const wave=[{scale:'1 0',opacity:0},{scale:'1 1',opacity:1}];
     const expand=[{scale:'.1',opacity:0},{scale:'1.08',opacity:1},{scale:'1'}];
     // Individual transforms preserve rotations authored in the SVG.
     const orbit=[{rotate:'-105deg',opacity:0},{rotate:'0deg',opacity:1}];
     const assemble=[{translate:(j%2?1:-1)*90+'px 0',opacity:0},{translate:'0px 0',opacity:1}];
     play(piece,[scan,expand,wave,orbit,assemble][detail-1],230+450*j/pieces.length,940,ease);
   });
 }
}
