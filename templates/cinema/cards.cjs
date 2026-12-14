const line=d=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="2.4"/>';
module.exports=[
  line('M36 158V42H164V158')+line('M6 158H194')+'<circle cx="100" cy="114" r="19"/>',
  [0,1,2,3,4].map(i=>'<ellipse cx="100" cy="120" rx="'+(22+18*i)+'" ry="'+(6+6*i)+'" fill="none" stroke="currentColor" stroke-width="2"/>').join('')+'<circle cx="100" cy="63" r="9"/>',
  line('M12 142L84 43L155 142M112 82L133 60L190 142')+line('M2 153H198')+'<circle cx="158" cy="35" r="17"/>'
];
