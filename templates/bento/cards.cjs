const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
module.exports=[
  repeat(6,i=>'<ellipse cx="100" cy="100" rx="29" ry="98" transform="rotate('+i*30+' )"/>')+'<circle cx="100" cy="100" r="26" fill="#bdffda"/>',
  repeat(5,i=>'<rect x="15" y="'+(10+i*34)+'" width="170" height="28" rx="14" opacity="'+(.35+i*.16)+'"/>'),
  repeat(4,i=>'<ellipse cx="100" cy="100" rx="94" ry="34" fill="none" stroke="currentColor" stroke-width="8" transform="rotate('+i*45+' )"/>')
];
