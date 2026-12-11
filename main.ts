F=require('fs'),i=F.readdirSync('/input')[0],s=(''+F.readFileSync('/input/'+i)).replace(/^.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c)
F.writeFileSync('/output/'+i.slice(0,-2)+'out',s)