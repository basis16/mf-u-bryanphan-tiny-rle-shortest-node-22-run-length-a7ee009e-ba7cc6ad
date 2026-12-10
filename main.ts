f=require('fs'),p='/input/',i=f.readdirSync(p)[0],s=f.readFileSync(p+i)+'',f.writeFileSync('/output/'+i.slice(0,-3)+'.out',s.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
