const fs=require('fs');
const J=process.argv[2];
const lines=fs.readFileSync(J,'utf8').split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch(e){return null}}).filter(Boolean);
const res=lines.filter(l=>l.type==='result');
console.log('lines',lines.length,'results',res.length);
res.forEach((r,i)=>{
  const keys=Object.keys(r);
  const v=r.result!==undefined?r.result:r.value;
  const s=typeof v==='string'?v:JSON.stringify(v);
  console.log(i,keys.join(','),'label=',r.label||r.name||'', 'len=',s?s.length:0, typeof v==='object'&&v?Object.keys(v).join('|'):'');
});
