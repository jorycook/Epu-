const fs=require('fs');
const [J,idx,out]=process.argv.slice(2);
const res=fs.readFileSync(J,'utf8').split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch(e){return null}}).filter(l=>l&&l.type==='result');
const v=res[+idx].result;
let t='';
const w=(k,x)=>{
  if(Array.isArray(x)){t+=`\n## ${k} (${x.length})\n`;x.forEach((e,i)=>{t+=(typeof e==='string'?`- ${e}`:`\n### ${k}[${i}]\n`+Object.entries(e).map(([a,b])=>`**${a}:** ${typeof b==='string'?b:JSON.stringify(b)}`).join('\n'))+'\n'})}
  else t+=`\n## ${k}\n${typeof x==='string'?x:JSON.stringify(x,null,1)}\n`;
};
Object.entries(v).forEach(([k,x])=>w(k,x));
fs.writeFileSync(out,t);
console.log(out,t.length,'chars',t.split('\n').length,'lines');
