import {methods,methodFor,defaultsFor,evaluateMethod,textbook} from '../methods-data.js?v=1.14.0';
import {courseMethods,weeks} from '../course.js?v=1.14.0';
import {demoLocation,demoURL,isPlainClick} from '../demo-links.js?v=1.14.0';

const $=id=>document.getElementById(id),esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=value=>typeof value==='number'?new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(value):value;
const states=Object.fromEntries(methods.map(method=>[method.id,defaultsFor(method)]));
let current=methods[0];
const retiredLinks = { mission: weeks[0], needs: weeks[0], prototype: weeks[1], 'critical-path': weeks[3] };

function bar(x,y,width,height,value,max,label,valueLabel,color='var(--red)'){
 const w=Math.max(0,Math.min(width,width*value/max));return `<text x="${x}" y="${y-5}" font-size="11">${esc(label)}</text><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="white" stroke="var(--color-line)"/><rect x="${x}" y="${y}" width="${w}" height="${height}" fill="${color}"/><text x="${x+width+8}" y="${y+height-3}" font-size="11">${esc(valueLabel)}</text>`;
}
function svg(content,view='0 0 720 230'){return `<svg viewBox="${view}" role="img" aria-label="Live method diagram">${content}</svg>`;}
function visual(result){
 const v=result.visual;
 if(v.type==='family'){
  const subsystems=[['wing','Wing'],['gear','Landing gear'],['cockpit','Cockpit'],['propulsion','Propulsion']],color=value=>value==='common'?'var(--color-brand)':value==='adapted'?'var(--color-requirement)':'var(--color-reference)';
  const modules=subsystems.map(([key,label],i)=>`<rect x="${30+i*170}" y="28" width="145" height="48" rx="6" fill="${color(v.allocations[key])}"/><text x="${102+i*170}" y="48" font-size="10" text-anchor="middle" style="fill:#fff">${label}</text><text x="${102+i*170}" y="65" font-size="9" text-anchor="middle" style="fill:#fff">${esc(v.allocations[key])}</text>`).join('');
  const maxLength=Math.max(...v.members.map(member=>member.length)),aircraft=v.members.map((member,i)=>{const y=112+i*26,width=330*member.length/maxLength;return `<text x="30" y="${y+10}" font-size="10">${esc(member.name)}</text><rect x="88" y="${y}" width="${width}" height="13" rx="6" fill="var(--color-line)"/><path d="M${88+width*.36} ${y+6.5}h90m-45-15v30" stroke="var(--color-brand)" stroke-width="4"/><text x="${448}" y="${y+10}" font-size="9" class="muted">${member.length} m · ${member.seats} seats · ${member.range.toLocaleString('en-US')} nmi</text>`;}).join('');
  const legend=`<circle cx="46" cy="218" r="5" fill="var(--color-brand)"/><text x="58" y="222" font-size="9">common</text><circle cx="132" cy="218" r="5" fill="var(--color-requirement)"/><text x="144" y="222" font-size="9">adapted</text><circle cx="224" cy="218" r="5" fill="var(--color-reference)"/><text x="236" y="222" font-size="9">variant-specific</text><text x="695" y="222" font-size="10" text-anchor="end" class="${v.checks?'red':'blue'}">${v.checks} open interface check${v.checks===1?'':'s'}</text>`;
  return svg(modules+aircraft+legend);
 }
 if(v.type==='critical'){
  const horizon=Math.max(v.total,v.deadline),scale=560/horizon,x=125,ys={Requirements:35,Frame:78,'Drive + controls':121,'Safety test':164},branchStart=x+v.req*scale,branchEnd=branchStart+Math.max(v.frame,v.drive)*scale,rows=[['Requirements',0,v.req,true],['Frame',v.req,v.frame,v.critical==='Frame'],['Drive + controls',v.req,v.drive,v.critical==='Drive + controls'],['Safety test',v.req+Math.max(v.frame,v.drive),v.safety,true]];
  return svg(rows.map(([name,start,duration,critical])=>`<text x="10" y="${ys[name]+17}" font-size="11">${name}</text><rect x="${x+start*scale}" y="${ys[name]}" width="${Math.max(2,duration*scale)}" height="24" fill="${critical?'var(--color-brand)':'var(--color-reference)'}"/><text x="${x+start*scale+6}" y="${ys[name]+17}" font-size="10" fill="white">${duration} d</text>`).join('')+`<line x1="${branchStart}" x2="${branchStart}" y1="68" y2="150" stroke="var(--color-line)"/><line x1="${branchEnd}" x2="${branchEnd}" y1="68" y2="190" stroke="var(--color-line)"/><line x1="${x+v.deadline*scale}" x2="${x+v.deadline*scale}" y1="20" y2="202" stroke="var(--color-requirement)" stroke-width="2" stroke-dasharray="5 4"/><text x="${x+v.deadline*scale}" y="215" font-size="11" text-anchor="middle" class="blue">review day ${v.deadline}</text>`);
 }
 if(v.type==='specifications'){
  const boxes=[['SOURCE',v.source],['PRINCIPLE',v.principle],['ACTUATION',v.actuation],['CONTACT',v.contact]],chain=boxes.map((box,i)=>{const x=22+i*174;return `<rect x="${x}" y="42" width="152" height="72" fill="white" stroke="${i===1?'var(--color-brand)':'var(--color-line)'}" stroke-width="${i===1?2:1}"/><text x="${x+76}" y="63" font-size="9" text-anchor="middle" class="muted">${box[0]}</text><foreignObject x="${x+9}" y="72" width="134" height="32"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12px/1.25 Open Sans;text-align:center;color:#202124">${esc(box[1])}</div></foreignObject>${i<3?`<path d="M${x+152} 78H${x+174}" stroke="var(--color-reference)"/><path d="M${x+167} 72l8 6-8 6" fill="none" stroke="var(--color-reference)"/>`:''}`;}).join('');return svg(chain+`${bar(45,148,170,18,v.fit,1,'Analogy fit',fmt(v.fit*100)+'%')}${bar(276,148,170,18,v.novelty,100,'Novelty heuristic',v.novelty+'/100','var(--color-reference)')}${bar(507,148,145,18,v.coverage,4,'Functions covered',v.coverage+'/4','var(--color-requirement)')}<text x="45" y="213" font-size="11" class="${v.flags?'red':'blue'}">${v.flags?v.flags+' interface flag'+(v.flags===1?'':'s'):'No lookup-table interface flag'}</text>`);
 }
 if(v.type==='combination'){
  const rows=[['Generate pressure',['hand','electric','air']],['Return ram',['spring','double']],['React load',['h','c']],['Locate part',['nest','vee','flat']]],keys=['source','actuator','frame','fixture'];return svg(rows.map((row,i)=>`<text x="20" y="${43+i*46}" font-size="11">${row[0]}</text>`+row[1].map((option,j)=>`<rect x="155" y="${20+i*46}" width="160" height="31" class="${v.selected[keys[i]]===option?'selected':'soft'}" transform="translate(${j*170} 0)"/><text x="235" y="${40+i*46}" font-size="10" text-anchor="middle" transform="translate(${j*170} 0)">${esc(v.labels[option])}</text>`).join('')).join('')+`<text x="20" y="215" font-size="11" class="${v.risks?'red':'blue'}">${v.risks?v.risks+' control or alignment interface'+(v.risks===1?'':'s')+' flagged':'Complete concept with no known compatibility flag'}</text>`);
 }
 if(v.type==='selection'){
  const mark=value=>value>0?'+':value<0?'−':'0',cols=[['energy','Energy'],['reliability','Prime'],['service','Service']];return svg(`<text x="28" y="28" font-size="11" class="muted">PUGH MATRIX · DATUM = FLOODED CENTRIFUGAL</text>${cols.map(([,label],j)=>`<text x="${330+j*75}" y="50" font-size="10" text-anchor="middle">${label}</text>`).join('')}<text x="575" y="50" font-size="10" text-anchor="middle">Total</text>${v.concepts.map((c,i)=>`<text x="28" y="${78+i*50}" font-size="11">${esc(c.name)}</text>${cols.map(([key],j)=>`<rect x="${292+j*75}" y="${59+i*50}" width="74" height="31" fill="white" stroke="var(--color-line)"/><text x="${329+j*75}" y="${80+i*50}" font-size="13" text-anchor="middle">${mark(c.ratings[key])}</text>`).join('')}<rect x="538" y="${59+i*50}" width="74" height="31" fill="${i===0?'var(--color-brand)':'white'}" stroke="var(--color-line)"/><text x="575" y="${80+i*50}" font-size="13" text-anchor="middle" fill="${i===0?'white':'var(--color-ink)'}">${c.score}</text><text x="28" y="${94+i*50}" font-size="8" class="muted">${c.kwh} kWh · ${c.primeEvents} prime loss · ${c.serviceHours} h service</text>`).join('')}<text x="28" y="224" font-size="11" class="muted">Weights E ${v.weights.energy} · P ${v.weights.reliability} · S ${v.weights.service}</text>`);
 }
 if(v.type==='opportunity')return svg(`<text x="25" y="29" font-size="11" class="muted">FMEA ROW</text><rect x="25" y="45" width="670" height="58" fill="white" stroke="var(--color-line)"/><text x="38" y="65" font-size="9" class="muted">FAILURE MODE</text><text x="38" y="86" font-size="12">${esc(v.mode.label)}</text>${[['S',v.severity],['O',v.occurrence],['D',v.detection],['RPN',v.rpn]].map((item,i)=>`<text x="${380+i*68}" y="65" font-size="9" text-anchor="middle" class="muted">${item[0]}</text><text x="${380+i*68}" y="88" font-size="14" text-anchor="middle">${item[1]}</text>`).join('')}<path d="M360 129H405" stroke="var(--color-reference)" stroke-width="2"/><path d="M398 123l8 6-8 6" fill="none" stroke="var(--color-reference)"/><rect x="25" y="119" width="670" height="73" fill="white" stroke="var(--color-brand)" stroke-width="2"/><text x="38" y="141" font-size="9" class="muted">MITIGATION</text><text x="38" y="164" font-size="12">${esc(v.mitigation.label)}</text><text x="38" y="183" font-size="10" class="muted">Residual O ${v.residualO} · D ${v.residualD}</text><text x="520" y="143" font-size="9" text-anchor="middle" class="muted">RESIDUAL RPN</text><text x="520" y="175" font-size="24" text-anchor="middle" class="${v.priority==='High'?'red':'blue'}">${v.residual}</text><text x="620" y="143" font-size="9" text-anchor="middle" class="muted">PRIORITY</text><text x="620" y="173" font-size="15" text-anchor="middle">${v.priority}</text><text x="25" y="218" font-size="11" class="muted">Energy consequence across 100 units: ${fmt(v.annual)} kWh/year</text>`);
 if(v.type==='concept-test'){
  const x=p=>70+p*580;return svg(`<text x="70" y="31" font-size="11" class="muted">PREFERENCE WITH 95% INTERVAL</text><line x1="${x(0)}" x2="${x(1)}" y1="95" y2="95" stroke="var(--color-line)" stroke-width="8"/><line x1="${x(v.low)}" x2="${x(v.high)}" y1="95" y2="95" stroke="var(--color-brand)" stroke-width="8"/><line x1="${x(v.threshold)}" x2="${x(v.threshold)}" y1="45" y2="145" stroke="var(--color-requirement)" stroke-width="2" stroke-dasharray="6 5"/><circle cx="${x(v.p)}" cy="95" r="9" fill="white" stroke="var(--color-brand)" stroke-width="3"/><text x="${x(v.threshold)}" y="39" font-size="11" text-anchor="middle" class="blue">preference gate ${fmt(v.threshold*100)}%</text><text x="70" y="169" font-size="11">Uncoached task success</text><rect x="70" y="180" width="580" height="20" fill="white" stroke="var(--color-line)"/><rect x="70" y="180" width="${580*v.success}" height="20" fill="var(--color-reference)"/><line x1="${x(.9)}" x2="${x(.9)}" y1="171" y2="208" stroke="var(--color-requirement)" stroke-width="2"/><text x="70" y="222" font-size="11" class="muted">${v.preferred}/${v.total} prefer · ${v.failures} task failures</text>`);
 }
 if(v.type==='architecture'){
  const count=v.modules.length,cell=Math.min(27,150/count),x0=390,y0=36,edgeSet=new Set(v.edges.flatMap(([a,b])=>[`${a}|${b}`,`${b}|${a}`]));return svg(`<text x="25" y="29" font-size="11" class="muted">DESIGN STRUCTURE MATRIX</text>${v.modules.map((name,i)=>`<text x="${x0-12}" y="${y0+i*cell+cell*.7}" font-size="9" text-anchor="end">${esc(name)}</text><text x="${x0+i*cell+cell*.5}" y="${y0-7}" font-size="8" text-anchor="middle">${i+1}</text>`).join('')}${v.modules.map((row,i)=>v.modules.map((col,j)=>`<rect x="${x0+j*cell}" y="${y0+i*cell}" width="${cell}" height="${cell}" fill="${i===j?'var(--color-reference)':edgeSet.has(`${row}|${col}`)?'var(--color-brand)':'white'}" stroke="var(--color-line)"/>`).join('')).join('')}<text x="25" y="74" font-size="12">${count} chunks</text><text x="25" y="105" font-size="12">${v.edges.length} marked interfaces</text><text x="25" y="136" font-size="12">${fmt(v.density)}% coupling density</text><text x="25" y="167" font-size="12">${v.serviceSteps} service operations</text><text x="25" y="218" font-size="11" class="muted">Rows and columns share the same module order · service priority ${esc(v.service)}</text>`);
 }
 if(v.type==='robust'){
  const low=v.mean-3*v.sigma,high=v.mean+3*v.sigma,min=Math.min(low,v.required)*.95,max=Math.max(high,v.required)*1.05,x=value=>70+(value-min)/(max-min)*580;return svg(`<text x="45" y="28" font-size="11" class="muted">500 FIXED-SEED SIMULATED BUILDS</text><line x1="70" x2="650" y1="116" y2="116" stroke="var(--color-line)" stroke-width="10"/><line x1="${x(low)}" x2="${x(high)}" y1="116" y2="116" stroke="var(--color-brand)" stroke-width="16"/><circle cx="${x(v.mean)}" cy="116" r="10" fill="white" stroke="var(--color-brand)" stroke-width="3"/><line x1="${x(v.required)}" x2="${x(v.required)}" y1="55" y2="176" stroke="var(--color-requirement)" stroke-width="3"/><text x="${x(v.required)}" y="45" font-size="11" text-anchor="middle" class="blue">required ${fmt(v.required)} N</text><text x="${x(low)}" y="151" font-size="10" text-anchor="middle">−3σ</text><text x="${x(high)}" y="151" font-size="10" text-anchor="middle">+3σ</text><text x="70" y="194" font-size="12" class="${v.simulated>=.99?'blue':'red'}">Monte Carlo pass rate ${fmt(v.simulated*100)}%</text><text x="70" y="218" font-size="11" class="muted">Mean ${fmt(v.mean)} N · total σ ${fmt(v.sigma)} N · three-sigma margin ${fmt(v.margin)} N</text>`);
 }
 if(v.type==='dfx')return svg(`${bar(55,30,450,22,v.assembly,25,'Assembly touch time',fmt(v.assembly)+' min')}${bar(55,91,450,22,v.efficiency,100,'DFA part-count efficiency',fmt(v.efficiency)+'%','var(--color-reference)')}${bar(55,152,450,22,v.service,20,'Brake-access time',fmt(v.service)+' min','var(--color-requirement)')}<text x="55" y="218" font-size="11" class="muted">${esc(v.material)} · ${esc(v.connection)} · ${v.parts} panels · ${v.joints} fasteners · handling ${v.handling}/3</text>`);
 if(v.type==='economics'){
  const maxUnits=Math.max(v.volume,Number.isFinite(v.breakEven)?v.breakEven:0,1)*1.2,x=u=>65+u/maxUnits*590,y=value=>190-Math.max(-1,Math.min(1,value/(Math.max(v.fixed,Math.abs(v.net),1)*1.25)))*130,be=Number.isFinite(v.breakEven)?v.breakEven:null;return svg(`<line x1="65" x2="655" y1="${y(0)}" y2="${y(0)}" stroke="var(--color-line)"/><line x1="65" x2="655" y1="190" y2="190" stroke="var(--color-ink)"/><line x1="65" x2="655" y1="${y(-v.fixed)}" y2="${y(v.contribution*maxUnits-v.fixed)}" stroke="var(--color-brand)" stroke-width="3"/>${be?`<line x1="${x(be)}" x2="${x(be)}" y1="35" y2="190" stroke="var(--color-requirement)" stroke-dasharray="5 4"/><text x="${x(be)}" y="25" font-size="11" text-anchor="middle" class="blue">break-even ${be}</text>`:''}<circle cx="${x(v.volume)}" cy="${y(v.net)}" r="7" fill="white" stroke="var(--color-brand)" stroke-width="3"/><text x="${x(v.volume)}" y="${y(v.net)-12}" font-size="11" text-anchor="middle">${v.volume} units</text><text x="65" y="218" font-size="11" class="muted">Cumulative contribution less fixed cost</text>`);
 }
 const nodes=[['Requirement',true],['Prediction',true],['95% t interval',v.repeats>=3],['Calibration',v.calibrated],['Risk / decision',v.riskClosed]];return svg(nodes.map((node,i)=>`<rect x="${25+i*139}" y="67" width="110" height="65" fill="white" stroke="${node[1]?'var(--color-brand)':'var(--color-reference)'}" stroke-width="${node[1]?2:1}" ${node[1]?'':'stroke-dasharray="5 4"'}/><text x="${80+i*139}" y="95" font-size="10" text-anchor="middle">${node[0]}</text><text x="${80+i*139}" y="118" font-size="16" text-anchor="middle" class="${node[1]?'red':'muted'}">${node[1]?'✓':'?'}</text>${i<4?`<path d="M${135+i*139} 99H${164+i*139}" stroke="var(--color-reference)"/><path d="M${157+i*139} 93l8 6-8 6" fill="none" stroke="var(--color-reference)"/>`:''}`).join('')+`<text x="25" y="171" font-size="11">Requirement ≤ ${v.requirement} °C · 95% CI upper edge ${fmt(v.upper)} °C</text><text x="25" y="196" font-size="11" class="muted">Prediction ${v.predicted} °C · measured ${v.measured} °C · ${v.repeats} readings</text>`);
}

function controls(){
 const state=states[current.id];
 $('method-inputs').innerHTML=current.controls.map(control=>{
  const help=control.help?`<p class="method-help" id="help-${control.key}">${esc(control.help)}</p>`:'';
  if(control.type==='select')return `<div class="method-input"><label for="input-${control.key}">${esc(control.label)}</label><select id="input-${control.key}" data-key="${control.key}" ${help?`aria-describedby="help-${control.key}"`:''}>${control.options.map(option=>`<option value="${option.value}" ${state[control.key]===option.value?'selected':''}>${esc(option.label)}</option>`).join('')}</select>${help}</div>`;
  if(control.type==='checkbox')return `<div class="method-input checkbox-input"><label class="checkbox-label" for="input-${control.key}"><input id="input-${control.key}" data-key="${control.key}" type="checkbox" ${state[control.key]?'checked':''}>${esc(control.label)}</label>${help}</div>`;
  return `<div class="method-input"><label for="input-${control.key}"><span>${esc(control.label)}</span><output id="value-${control.key}">${fmt(state[control.key])}${control.unit?' '+esc(control.unit):''}</output></label><input id="input-${control.key}" data-key="${control.key}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${state[control.key]}" ${help?`aria-describedby="help-${control.key}"`:''}>${help}</div>`;
 }).join('');
}
function output(){
 const result=evaluateMethod(current.id,states[current.id]);
 $('method-metrics').innerHTML=result.metrics.map(([label,value,unit])=>`<div class="method-metric"><span>${esc(label)}</span><strong>${fmt(value)}<small>${esc(unit)}</small></strong></div>`).join('');
 $('method-visual').innerHTML=visual(result);$('method-note').textContent=result.note;$('method-decision').textContent=result.decision;
}
function navigation(){
 $('method-list').innerHTML=courseMethods.map(method=>
  `<a class="nav-item" data-method="${method.id}" href="${demoURL('methods',method.id)}">${esc(method.title)}</a>`
 ).join('');
 $('method-select').innerHTML=courseMethods.map(method=>`<option value="${method.id}">${esc(method.title)}</option>`).join('');
}
let activeMethodRoute;
function methodParameters(){
 const state=states[current.id],defaults=defaultsFor(current),query=new URLSearchParams();
 for(const control of current.controls)if(state[control.key]!==defaults[control.key])query.set(control.key,String(state[control.key]));
 return query;
}
function updateAddress(){
 const query=methodParameters();
 history.replaceState(null,'',demoURL('methods',current.id,query));
 activeMethodRoute=`${current.id}?${query}`;
}
function load(id,query){
 const activity = Object.hasOwn(retiredLinks,id) ? retiredLinks[id] : weeks.find(week=>week.project===1&&week.methodId===id);
 $('moved-method').hidden=!activity;
 $('share').hidden=Boolean(activity);
 if(activity){
  $('moved-method-link').href=demoURL('methods',activity.methodId);
  $('moved-method-link').textContent=`Open Week ${activity.week} · ${activity.method}`;
 }
 current=methodFor(id)||methods[0];const state=states[current.id];
 if(query?.size){for(const control of current.controls){if(!query.has(control.key))continue;const raw=query.get(control.key);if(control.type==='checkbox')state[control.key]=raw==='true';else if(control.type==='range'){const value=Number(raw);if(Number.isFinite(value))state[control.key]=Math.min(control.max,Math.max(control.min,value));}else if(control.options.some(option=>option.value===raw))state[control.key]=raw;}}
 const week=weeks.find(item=>item.methodId===current.id);
 $('method-short').textContent=current.short;$('method-title').textContent=current.title;$('method-claim').textContent=current.claim;$('method-system').textContent=`System case · ${current.system}`;$('method-case').textContent=current.case;$('method-evidence').textContent=current.evidence;$('method-question').textContent=current.question;$('method-limit').textContent=current.limit;$('method-context').textContent=`Week ${week.week} · Project ${week.project}`;$('method-steps').innerHTML=current.steps.map(step=>`<li>${esc(step)}</li>`).join('');$('method-deliverable').textContent=current.deliverable;$('method-chapter').textContent=current.chapter;$('textbook-reference').innerHTML=`Supported by <a href="${textbook.url}" target="_blank" rel="noopener"><cite>${textbook.title}</cite>, ${textbook.edition}</a> (${textbook.authors}; ISBN ${textbook.isbn}). The interactive example is original course material.`;document.title=`${current.title} · 24-101 methods`;
 $('method-select').value=activity?.methodId ?? current.id;
 for(const button of document.querySelectorAll('[data-method]')){
  if(button.dataset.method===(activity?.methodId ?? current.id))button.setAttribute('aria-current','page');
  else button.removeAttribute('aria-current');
 }
 controls();output();
}

function syncMethodRoute(){
 const route=demoLocation('methods');
 const known=courseMethods.some(method=>method.id===route.id)||Object.hasOwn(retiredLinks,route.id);
 if(route.id&&!known&&activeMethodRoute)return;
 const id=known?route.id:methods[0].id;
 const key=`${id}?${route.parameters}`;
 if(key===activeMethodRoute)return;
 activeMethodRoute=key;
 load(id,route.parameters);
}
function openMethod(id){
 const destination=demoURL('methods',id);
 if(destination.href===location.href)return;
 if(!methodFor(id)){
  location.assign(destination);
  return;
 }
 history.pushState(null,'',destination);
 syncMethodRoute();
 window.scrollTo(0,0);
}
navigation();
syncMethodRoute();
document.addEventListener('input',event=>{const input=event.target.closest('[data-key]');if(!input)return;const control=current.controls.find(c=>c.key===input.dataset.key);states[current.id][control.key]=control.type==='checkbox'?input.checked:control.type==='range'?input.valueAsNumber:input.value;if(control.type==='range')$(`value-${control.key}`).textContent=`${fmt(input.valueAsNumber)}${control.unit?' '+control.unit:''}`;output();updateAddress();});
$('method-select').addEventListener('change',event=>openMethod(event.target.value));
$('method-list').addEventListener('click',event=>{
 const link=event.target.closest('[data-method]');
 if(!link||!isPlainClick(event))return;
 event.preventDefault();
 openMethod(link.dataset.method);
});
$('reset').addEventListener('click',()=>{states[current.id]=defaultsFor(current);controls();output();updateAddress();});
$('share').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(demoURL('methods',current.id,methodParameters()).href);$('toast').textContent='Example link copied';$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1800);}catch{$('toast').textContent='Copy this page address';$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1800);}});
for(const event of ['popstate','hashchange'])window.addEventListener(event,syncMethodRoute);
