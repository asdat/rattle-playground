import {check} from './engine.mjs'
import {examples} from './examples.mjs'
const $=id=>document.getElementById(id)
const src=$('src'), example=$('example')
function clear(title='Edited', reason='Check inputs to update the result.',bad=false){
  $('status').textContent=title
  $('reason').textContent=reason
  $('numbers').replaceChildren()
  $('bars').replaceChildren()
  document.querySelector('aside').classList.toggle('bad',bad)
  $('lines').textContent=src.value.split('\n').map((_,i)=>i+1).join('\n')
  $('lines').scrollTop=src.scrollTop
}
function row(k,v){
  const dt=document.createElement('dt'),dd=document.createElement('dd')
  dt.textContent=k
  dd.textContent=v.toLocaleString('en-US')
  $('numbers').append(dt,dd)
}
function run(){
  try{
    const r=check(src.value)
    clear(r.problem?(r.witness?'Counterexample':'Empty domain'):'All checks passed',r.problem||'Every eligible input satisfied the contract.',!!r.problem)
    for(const [j,n] of r.bins.entries()){
      const bar=document.createElement('i')
      bar.style.height=100*n*64/r.total+'%'
      if(Math.floor(r.at*64/r.total)===j){bar.style.background='#ce4830';bar.style.height='100%'}
      $('bars').append(bar)
    }
    for(const [k,v] of Object.entries(r.witness||{})) row(k,v)
    row('Inputs checked',r.tested)
    row('Skipped by requires',r.skipped)
    row('Remaining',r.total-r.tested-r.skipped)
  }catch(e){clear('Check the code',e.message,true)}
}
function load(){src.value=examples[example.selectedIndex];src.scrollTop=0;src.scrollLeft=0;run()}
example.onchange=load
$('reset').onclick=load
$('run').onclick=run
src.oninput=()=>clear()
src.onscroll=()=>{$('lines').scrollTop=src.scrollTop}
src.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}}
for(const b of document.querySelectorAll('.symbols button'))b.onclick=()=>{
  src.setRangeText(b.textContent,src.selectionStart,src.selectionEnd,'end');src.focus();clear()
}
$('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([src.value],{type:'text/plain'}))
  a.download='main.rt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
load()
