const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
module.exports=[
  repeat(4,i=>'<path d="M8 '+(54+i*29)+'l92 -42 92 42 -92 42Z" fill="#2c7fff" fill-opacity=".35" stroke="currentColor" stroke-width="2"/>'),
  repeat(16,i=>{const h=24+114*Math.sin(i*.53)**2;return '<rect x="'+(5+i*12)+'" y="'+(100-h/2)+'" width="6" height="'+h+'" rx="3"/>'}),
  repeat(4,i=>'<circle cx="100" cy="100" r="'+(20+i*24)+'" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="'+(i%2?'8 6':'65 15')+'"/>')
];
