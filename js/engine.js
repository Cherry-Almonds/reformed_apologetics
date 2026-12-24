
import { CONTENT } from "./content.js";
export function cells(content=CONTENT){
  const out=[];
  for(const q of content.questions) for(const a of content.approaches)
    out.push({id:`${q.id}:${a.id}`,question:q,approach:a,answer:q.answers[a.id]});
  return out;
}
export function cellById(id,content=CONTENT){ return cells(content).find(c=>c.id===id) || null; }
export function nextCell(list, weak={}, rng=Math.random){
  const weakList=list.filter(c=>weak[c.id]);
  const pool=weakList.length && rng()<0.6 ? weakList : list;
  return pool[Math.floor(rng()*pool.length)];
}
