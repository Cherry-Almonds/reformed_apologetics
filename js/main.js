
import { CONTENT } from "./content.js";
import { cells, nextCell } from "./engine.js";
const all=cells();
let mode="learn", sheetTheme=CONTENT.themes[0], current=nextCell(all,weak()), selectedApproach=current.approach.id, revealed=false, built=[];
const settings=JSON.parse(localStorage.getItem("apologetics-settings-v1")||'{"format":"choice","verses":true}');
function weak(){ return JSON.parse(localStorage.getItem("apologetics-weak-v1")||"{}"); }
function saveWeak(w){ localStorage.setItem("apologetics-weak-v1",JSON.stringify(w)); }
function saveSettings(){ localStorage.setItem("apologetics-settings-v1",JSON.stringify(settings)); }
const app=document.querySelector("#app");
document.querySelector("#format").value=settings.format;
document.querySelector("#verses").checked=settings.verses;
document.querySelector("#format").onchange=e=>{settings.format=e.target.value;saveSettings();render();};
document.querySelector("#verses").onchange=e=>{settings.verses=e.target.checked;saveSettings();render();};
document.querySelector("#menuBtn").onclick=()=>{const p=document.querySelector("#menuPanel");p.hidden=!p.hidden;};
document.querySelector("#resetWeak").onclick=()=>{saveWeak({});render();};
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;revealed=false;built=[];document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x===b));render();});
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function currentCell(){
  if(mode==="learn") return all.find(c=>c.question.id===current.question.id && c.approach.id===selectedApproach);
  return current;
}
function answerHtml(cell){
  const q=cell.question,a=cell.answer;
  return `<div class="answer"><h3>Correct response</h3><p><strong>${esc(a.one)}</strong></p><h4>Why this is correct</h4><p>${esc(a.explanation)}</p><ol>${a.blocks.map(b=>`<li>${esc(b)}</li>`).join("")}</ol>
  ${settings.verses?`<h4>Memory verses (ESV)</h4><ul>${q.verses.map(v=>`<li><strong>${esc(v.ref)}</strong> — ${esc(v.phrase)}</li>`).join("")}</ul>`:""}
  <p><strong>Say:</strong> ${esc(q.say)}</p><p><strong>Avoid:</strong> ${esc(q.avoid)}</p>
  <h4>Potential follow-up critique</h4><p>“${esc(a.followupCritique)}”</p><p><strong>Correct answer:</strong> ${esc(a.followupAnswer)}</p></div>`;
}
function actionsHtml(){
  return `<div class="actions"><button id="again">Again</button><button id="got">Got it</button><button id="next">Next cell</button></div>`;
}
function bindActions(cell){
  const again=document.querySelector("#again"),got=document.querySelector("#got"),next=document.querySelector("#next");
  if(again)again.onclick=()=>{const w=weak();w[cell.id]=true;saveWeak(w);advance();};
  if(got)got.onclick=()=>{const w=weak();delete w[cell.id];saveWeak(w);advance();};
  if(next)next.onclick=advance;
}
function advance(){ current=nextCell(all,weak()); selectedApproach=current.approach.id; revealed=false; built=[]; render(); }
function render(){
  if(mode==="cheatsheet") return renderSheet();
  const cell=currentCell(),q=cell.question;
  let body="";
  if(mode==="learn"){
    body=`<h3>Select approach</h3><div class="chips">${CONTENT.approaches.map(a=>`<button data-a="${a.id}" class="${a.id===selectedApproach?"active":""}">${a.name}</button>`).join("")}</div>${answerHtml(cell)}`;
  } else {
    body=`<p><strong>Approach:</strong> ${cell.approach.name} — ${cell.approach.summary}</p>`;
    if(settings.format==="choice"){
      const wrong=all.filter(c=>c.question.id===q.id&&c.approach.id!==cell.approach.id).slice(0,2);
      const opts=[cell,...wrong].sort((a,b)=>a.id.localeCompare(b.id));
      body+=opts.map(c=>`<button class="choice" data-choice="${c.id}">${esc(c.answer.one)}</button>`).join("");
    } else if(settings.format==="build"){
      body+=`<p>Tap blocks in order:</p><div class="chips">${[...cell.answer.blocks].reverse().map(b=>`<button data-block="${esc(b)}">${esc(b)}</button>`).join("")}</div><p><strong>Your build:</strong> ${built.map(esc).join(" → ")||"—"}</p>`;
    } else {
      body+=`<textarea id="typed" placeholder="Type your answer. It will not be auto-checked; reveal and compare manually."></textarea>`;
    }
    body+=`<div class="actions"><button id="check">Check / reveal correct response</button></div>`;
    if(revealed) body+=answerHtml(cell);
  }
  app.innerHTML=`<section class="card"><p class="meta">${esc(q.opponent)} • ${esc(q.tone)} • ${esc(q.topic)}</p><p class="question">“${esc(q.question)}”</p>${body}${actionsHtml()}</section>`;
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{selectedApproach=b.dataset.a;render();});
  document.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{revealed=true;render();});
  document.querySelectorAll("[data-block]").forEach(b=>b.onclick=()=>{built.push(b.dataset.block);render();});
  const check=document.querySelector("#check"); if(check)check.onclick=()=>{revealed=true;render();};
  bindActions(cell);
}
function renderSheet(){
  app.innerHTML=`<section class="card"><div class="chips" role="tablist">${CONTENT.themes.map(t=>`<button data-theme="${esc(t)}" class="${t===sheetTheme?"active":""}">${esc(t)}</button>`).join("")}</div><input type="search" id="search" placeholder="Search within ${esc(sheetTheme)}..."><div id="sheet"></div></section>`;
  document.querySelectorAll("[data-theme]").forEach(b=>b.onclick=()=>{sheetTheme=b.dataset.theme;renderSheet();});
  const draw=()=>{
    const term=document.querySelector("#search").value.toLowerCase();
    document.querySelector("#sheet").innerHTML=all.filter(c=>c.question.theme===sheetTheme&&JSON.stringify(c).toLowerCase().includes(term))
      .map(c=>`<article class="sheet"><strong>${esc(c.question.topic)} × ${esc(c.approach.name)}</strong><p class="question">“${esc(c.question.question)}”</p>${answerHtml(c)}</article>`).join("")||"<p>No matches in this theme.</p>";
  };
  document.querySelector("#search").oninput=draw; draw();
}
render();};
document.querySelector("#verses").onchange=e=>{settings.verses=e.target.checked;saveSettings();render();};
document.querySelector("#menuBtn").onclick=()=>{const p=document.querySelector("#menuPanel");p.hidden=!p.hidden;};
document.querySelector("#resetWeak").onclick=()=>{saveWeak({});render();};
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;revealed=false;built=[];document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("active",x===b));render();});
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function currentCell(){
  if(mode==="learn") return all.find(c=>c.question.id===current.question.id && c.approach.id===selectedApproach);
  return current;
}
function answerHtml(cell){
  const q=cell.question,a=cell.answer;
  return `<div class="answer"><h3>Correct response</h3><p><strong>${esc(a.one)}</strong></p><h4>Why this is correct</h4><p>${esc(a.explanation)}</p><ol>${a.blocks.map(b=>`<li>${esc(b)}</li>`).join("")}</ol>
  ${settings.verses?`<h4>Memory verses (ESV)</h4><ul>${q.verses.map(v=>`<li><strong>${esc(v.ref)}</strong> — ${esc(v.phrase)}</li>`).join("")}</ul>`:""}
  <p><strong>Say:</strong> ${esc(q.say)}</p><p><strong>Avoid:</strong> ${esc(q.avoid)}</p>
  <h4>Potential follow-up critique</h4><p>“${esc(a.followupCritique)}”</p><p><strong>Correct answer:</strong> ${esc(a.followupAnswer)}</p></div>`;
}
function actionsHtml(){
  return `<div class="actions"><button id="again">Again</button><button id="got">Got it</button><button id="next">Next cell</button></div>`;
}
function bindActions(cell){
  const again=document.querySelector("#again"),got=document.querySelector("#got"),next=document.querySelector("#next");
  if(again)again.onclick=()=>{const w=weak();w[cell.id]=true;saveWeak(w);advance();};
  if(got)got.onclick=()=>{const w=weak();delete w[cell.id];saveWeak(w);advance();};
  if(next)next.onclick=advance;
}
function advance(){ current=nextCell(all,weak()); selectedApproach=current.approach.id; revealed=false; built=[]; render(); }
function render(){
  if(mode==="cheatsheet") return renderSheet();
  const cell=currentCell(),q=cell.question;
  let body="";
  if(mode==="learn"){
    body=`<h3>Select approach</h3><div class="chips">${CONTENT.approaches.map(a=>`<button data-a="${a.id}" class="${a.id===selectedApproach?"active":""}">${a.name}</button>`).join("")}</div>${answerHtml(cell)}`;
  } else {
    body=`<p><strong>Approach:</strong> ${cell.approach.name} — ${cell.approach.summary}</p>`;
    if(settings.format==="choice"){
      const wrong=all.filter(c=>c.question.id===q.id&&c.approach.id!==cell.approach.id).slice(0,2);
      const opts=[cell,...wrong].sort((a,b)=>a.id.localeCompare(b.id));
      body+=opts.map(c=>`<button class="choice" data-choice="${c.id}">${esc(c.answer.one)}</button>`).join("");
    } else if(settings.format==="build"){
      body+=`<p>Tap blocks in order:</p><div class="chips">${[...cell.answer.blocks].reverse().map(b=>`<button data-block="${esc(b)}">${esc(b)}</button>`).join("")}</div><p><strong>Your build:</strong> ${built.map(esc).join(" → ")||"—"}</p>`;
    } else {
      body+=`<textarea id="typed" placeholder="Type your answer. It will not be auto-checked; reveal and compare manually."></textarea>`;
    }
    body+=`<div class="actions"><button id="check">Check / reveal correct response</button></div>`;
    if(revealed) body+=answerHtml(cell);
  }
  app.innerHTML=`<section class="card"><p class="meta">${esc(q.opponent)} • ${esc(q.tone)} • ${esc(q.topic)}</p><p class="question">“${esc(q.question)}”</p>${body}${actionsHtml()}</section>`;
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{selectedApproach=b.dataset.a;render();});
  document.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{revealed=true;render();});
  document.querySelectorAll("[data-block]").forEach(b=>b.onclick=()=>{built.push(b.dataset.block);render();});
  const check=document.querySelector("#check"); if(check)check.onclick=()=>{revealed=true;render();};
  bindActions(cell);
}
function renderSheet(){
  app.innerHTML=`<section class="card"><input type="search" id="search" placeholder="Search objection, approach, verse..."><div id="sheet"></div></section>`;
  const draw=()=>{
    const term=document.querySelector("#search").value.toLowerCase();
    document.querySelector("#sheet").innerHTML=all.filter(c=>JSON.stringify(c).toLowerCase().includes(term))
      .map(c=>`<article class="sheet"><strong>${esc(c.question.topic)} × ${esc(c.approach.name)}</strong><p>${esc(c.question.question)}</p><p>${esc(c.answer.one)}</p><p>${c.question.verses.map(v=>esc(v.ref)).join(" • ")}</p></article>`).join("");
  };
  document.querySelector("#search").oninput=draw; draw();
}
render();
if("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js");
