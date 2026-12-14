// Three printable geometric marks.
module.exports=[
  '<circle cx="100" cy="100" r="87"/><path d="M2 166L190 42" stroke="var(--ink)" stroke-width="16"/>',
  Array.from({length:7},(_,i)=>'<rect x="'+(12+26*i)+'" y="'+(72-i*10)+'" width="17" height="122"/>').join(''),
  [90,62,34].map(r=>'<circle cx="100" cy="100" r="'+r+'" stroke="currentColor" stroke-width="14" fill="none"/>').join('')
];
