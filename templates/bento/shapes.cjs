const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shapes={
 rings:many(9,i=>'<ellipse cx="'+(78+i*25)+'" cy="96" rx="57" ry="84" transform="rotate(28 '+(78+i*25)+' 96)"/>'),
 bars:many(9,i=>'<rect x="'+(i*39)+'" y="'+(148-15*i)+'" height="'+(26+15*i)+'" width="29" rx="9"/>'),
 waves:many(17,i=>'<path d="M0 '+(105+i*4)+' C95 '+(-156+i*19)+' 232 '+(308-i*20)+' 348 '+(22+i*6)+'"/>'),
 flower:many(14,i=>'<ellipse cx="120" cy="58" rx="19" ry="54" transform="rotate('+i*360/14+' 120 120)"/>'),
 stack:many(5,i=>'<path d="M12 '+(150-i*23)+'l108 -47 108 47 -108 47Z" fill="hsl(259,75%,'+(34+i*9)+'%)" stroke="#e2d9ff" stroke-width="3"/>'),
 orbit:many(9,i=>'<ellipse cx="120" cy="120" rx="62" ry="113" transform="rotate('+i*20+' 120 120)"/>')
};
module.exports=shapes;
