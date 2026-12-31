'use strict';
const model=EvidenceChecklist;
const $=id=>document.getElementById(id);
const form=$('controls');
const date=new Date();
$('review-date').value=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
for(const c of model.controls){
 const row=document.createElement('section');row.className='control';
 const explanation=document.createElement('div'), h=document.createElement('h3'), ref=document.createElement('div'), q=document.createElement('p'), evidence=document.createElement('p');
 h.textContent=c.title;ref.className='ref';ref.textContent=c.ref+(c.ref.endsWith('*')?' · illustrative application':'');q.textContent=c.prompt;evidence.textContent='Evidence examples: '+c.evidence; explanation.append(ref,h,q,evidence);
 const fields=document.createElement('div'), stateLabel=document.createElement('label'), select=document.createElement('select'), noteLabel=document.createElement('label'), note=document.createElement('textarea');
 stateLabel.textContent='Evidence status';select.id='status-'+c.id;select.setAttribute('aria-label',c.title+' evidence status');for(const [value,label] of Object.entries(model.statuses)){const opt=document.createElement('option');opt.value=value;opt.textContent=label;select.append(opt)}stateLabel.append(select);
 noteLabel.textContent='Evidence reference / next action';note.id='note-'+c.id;note.maxLength=1000;note.placeholder='Optional reference or action';note.setAttribute('aria-label',c.title+' evidence reference or next action');noteLabel.append(note);fields.append(stateLabel,noteLabel);row.append(explanation,fields);form.append(row);
}
function current(){
 const metadata={supplier:$('supplier').value.trim()||'Unnamed supplier',date:$('review-date').value,tier:$('tier').value};
 const results=Object.fromEntries(model.controls.map(c=>[c.id,{state:$('status-'+c.id).value,note:$('note-'+c.id).value.trim()}]));
 return {metadata,summary:model.summarize(results,metadata.tier)};
}
function render(){
 const {summary}=current();
 $('reviewed').textContent=summary.reviewed+' / '+summary.total;$('open').textContent=summary.open;$('coverage').textContent=summary.coverage+'%';
 $('priority-list').replaceChildren();for(const x of summary.queue){const item=document.createElement('li');item.textContent=x.title+' — '+model.statuses[x.state]+(x.note?' · '+x.note:'');$('priority-list').append(item)}
 if(!summary.queue.length){const item=document.createElement('li');item.textContent='All checklist items marked as reviewed. Confirm control effectiveness and residual risk separately.';$('priority-list').append(item)}
}
function save(name,mime,content){const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);$('status').textContent='Report prepared. Treat exported evidence notes as confidential.'}
function clear(){for(const c of model.controls){$('status-'+c.id).value='unassessed';$('note-'+c.id).value=''}$('supplier').value='';$('tier').value='medium';$('status').textContent='';render()}
form.addEventListener('input',render);$('tier').addEventListener('change',render);
$('csv').addEventListener('click',()=>{const {metadata,summary}=current();save('supplier-evidence-report.csv','text/csv;charset=utf-8',model.toCsv(metadata,summary))});
$('json').addEventListener('click',()=>{const {metadata,summary}=current();save('supplier-evidence-report.json','application/json',JSON.stringify({metadata,method:'Illustrative evidence triage, not a security or compliance rating',summary},null,2))});
$('print').addEventListener('click',()=>window.print());
$('reset').addEventListener('click',()=>{if(confirm('Clear all current assessment answers and notes?'))clear()});
$('sample').addEventListener('click',()=>{if(model.controls.some(c=>$('status-'+c.id).value!=='unassessed'||$('note-'+c.id).value)||$('supplier').value){if(!confirm('Replace the current assessment with a fictional example?'))return}clear();$('supplier').value='Example cloud payroll provider';$('tier').value='high';$('status-inventory').value='reviewed';$('note-inventory').value='Fictional inventory record INV-01';$('status-access-data').value='missing';$('note-access-data').value='Request encryption and access review evidence.';$('status-requirements').value='partial';$('note-requirements').value='Check incident notification terms.';render();$('status').textContent='Fictional example loaded. Nothing has been assessed about a real company.'});
render();
