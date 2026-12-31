(function(root){
'use strict';
const controls = Object.freeze([
{id:'inventory',title:'Supplier inventory and criticality',ref:'GV.SC-04',prompt:'Is the service inventoried, with an owner and documented business impact?',evidence:'Inventory record, business impact analysis, service owner.',weight:3},
{id:'responsibility',title:'Roles and accountability',ref:'GV.SC-02',prompt:'Are vendor, security and business-owner responsibilities assigned?',evidence:'Responsibility matrix, named contacts, escalation route.',weight:2},
{id:'requirements',title:'Contractual security requirements',ref:'GV.SC-05',prompt:'Do agreed requirements address the risks of this relationship?',evidence:'Relevant contract clauses, security addendum, notification terms.',weight:3},
{id:'due-diligence',title:'Pre-engagement risk and due diligence',ref:'GV.SC-06',prompt:'Were inherent risks and the planned use of the supplier assessed?',evidence:'Risk assessment, architecture summary, decision record.',weight:3},
{id:'access-data',title:'Data protection and access controls',ref:'GV.SC-07*',prompt:'Has the reviewer evaluated safeguards for the data and access in scope?',evidence:'Data-flow summary, encryption documentation, access review evidence.',weight:3},
{id:'assurance',title:'Security assurance and remediation',ref:'GV.SC-07*',prompt:'Have relevant findings and exceptions been reviewed with remediation owners?',evidence:'Assurance report summary, finding register, remediation dates.',weight:3},
{id:'incident',title:'Incident coordination and recovery',ref:'GV.SC-08',prompt:'Can both parties coordinate incident notifications and recovery?',evidence:'Response contacts, notification process, exercise or recovery record.',weight:3},
{id:'monitoring',title:'Ongoing security monitoring',ref:'GV.SC-09',prompt:'Is there a process to revisit supplier risks when conditions change?',evidence:'Review cadence, monitoring record, risk register updates.',weight:2},
{id:'subprocessors',title:'Dependencies and subcontractors',ref:'GV.SC-07*',prompt:'Are material downstream dependencies and their risks understood?',evidence:'Dependency list, subprocessor scope, risk-review record.',weight:2},
{id:'exit',title:'Offboarding and termination',ref:'GV.SC-10',prompt:'Is there a plan for return or deletion of data and revocation of access?',evidence:'Exit plan, access removal checklist, contractual data retention terms.',weight:2}
]);
const statuses = Object.freeze({unassessed:'Not assessed',missing:'Evidence missing',partial:'Partial / outdated evidence',reviewed:'Relevant evidence reviewed'});
const tierWeights = {high:3,medium:2,low:1};
const gapWeights = {unassessed:3,missing:3,partial:2,reviewed:0};
function summarize(results={}, tier='medium'){
const items=controls.map(control=>{
 const candidate=results[control.id]||{}, state=Object.hasOwn(statuses,candidate.state)?candidate.state:'unassessed';
 return {...control,state,note:typeof candidate.note==='string'?candidate.note:'',priority: control.weight*(tierWeights[tier]||2)*gapWeights[state]};
});
const reviewed=items.filter(x=>x.state==='reviewed').length;
return {reviewed,total:items.length,open:items.length-reviewed,coverage:Math.round(100*reviewed/items.length),items,queue:items.filter(x=>x.state!=='reviewed').sort((a,b)=>b.priority-a.priority)};
}
// Neutralize formula prefixes in all spreadsheet-facing cells; escape embedded quotes.
function csvCell(value){
let s=String(value??'');
if(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;
return '"'+s.replace(/"/g,'""')+'"';
}
function toCsv(metadata,summary){
const rows=[['Supplier','Review date','Criticality','Control','Illustrative NIST mapping','Evidence status','Follow-up priority','Notes']];
for(const x of summary.items)rows.push([metadata.supplier,metadata.date,metadata.tier,x.title,x.ref,statuses[x.state],x.priority,x.note]);
return rows.map(a=>a.map(csvCell).join(',')).join('\r\n')+'\r\n';
}
const api={controls,statuses,summarize,toCsv,csvCell};
if(typeof module==='object'&&module.exports)module.exports=api;else root.EvidenceChecklist=api;
})(typeof globalThis!=='undefined'?globalThis:this);
