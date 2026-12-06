// Validasi bank soal: struktur, kunci jawaban, id unik, marker Written Expression
const vm=require('vm'),fs=require('fs'),path=require('path');
const root=process.argv[2]; const ctx={window:{}}; ctx.window=ctx; vm.createContext(ctx);
for(const f of ['toefl-itp.js','toefl-ibt.js','toeic.js','ielts.js','marlins.js','vocab-grammar.js']) vm.runInContext(fs.readFileSync(path.join(root,'js/data',f),'utf8'),ctx);
const TB=ctx.TB; let err=0,ids=new Set(),n=0; const bad=m=>{console.log('ERR',m);err++};
for(const k of ['itp','ibt','toeic','ielts','marlins']) for(const s of TB[k].sections) for(const p of s.parts) for(const g of p.groups){
  if(ids.has(g.id)) bad('dup '+g.id); ids.add(g.id);
  const kind=g.kind||'mcq';
  if(kind==='mcq'){ if(!g.items?.length) bad('no items '+g.id);
    for(const it of g.items){ n++; if(!(it.a>=0&&it.a<it.o.length)) bad('key '+g.id); if(!it.x) bad('no expl '+g.id);
      if(p.we){ const m=[...it.q.matchAll(/\[\[(.+?)\|([A-D])\]\]/g)].map(x=>x[2]).join(''); if(m!=='ABCD') bad('we markers '+g.id+' '+m); }
      if(p.spokenOpts||s.listening){ if(!g.audio&&!p.spokenOpts) bad('no audio '+g.id); }
      if(new Set(it.o).size!==it.o.length) bad('dup opts '+g.id);
      if(!TB.tags[it.t]) bad('unknown tag '+it.t+' '+g.id); } }
  if(kind==='ctw'){ const c=(g.text.match(/\{\{/g)||[]).length; n+=c; if(c<8) bad('ctw few '+g.id); }
  if(kind==='gap'){ for(const it of g.items||[]){ n++; if(!it.ans?.length||!it.x||!it.q) bad('gap '+g.id); if(!TB.tags[it.t]) bad('unknown tag '+it.t+' '+g.id); } if(!g.items?.length) bad('gap empty '+g.id); }
  if(kind==='write'&&g.chart&&!g.chart.series?.length) bad('chart '+g.id);
  if(kind==='bas'){ n++; if(!g.ans?.length||!g.ctx) bad('bas '+g.id); }
  if(['write','interview'].includes(kind)){ n++; if(!g.sample||!g.rubric) bad('w '+g.id); }
  if(kind==='repeat'){ n++; if(!g.audio) bad('rep '+g.id); }
}
const dist={}; for(const k of ['itp','ibt','toeic','ielts','marlins']) for(const s of TB[k].sections) for(const p of s.parts) for(const g of p.groups) for(const it of g.items||[]) if(!p.we&&it.a!=null) dist[it.a]=(dist[it.a]||0)+1;
console.log('items',n,'groups',ids.size,'vocab',TB.vocab.length,'answer distribution',dist,'errors',err);
process.exit(err?1:0);
