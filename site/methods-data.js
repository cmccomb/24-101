export const textbook={
 title:'Product Design and Development',
 authors:'Karl T. Ulrich, Steven D. Eppinger and Maria C. Yang',
 edition:'7th edition',
 isbn:'9781260043655',
 url:'https://www.mheducation.com/highered/product/Product-Design-and-Development-7-Ulrich.html'
};

const cart='Synthetic example: a campus prototype cart for moving fragile student builds between TechSpark and class. The example is instructional, not user research or supplier data.';
const range=(key,label,min,max,step,value,unit='',help='')=>({key,label,type:'range',min,max,step,value,unit,help});
const select=(key,label,value,options,help='')=>({key,label,type:'select',value,options:options.map(([value,label])=>({value,label})),help});
const check=(key,label,value,help='')=>({key,label,type:'checkbox',value,help});

export const methods=[
 {id:'mission',project:1,title:'Mission statement',short:'Bound the project',chapter:'Chapter 4 · Product Planning',claim:'A useful brief names the user, value, boundary and evidence of success.',case:cart,deliverable:'P1: agree on a mission statement, primary user, scope and team roles.',steps:['Name the primary user and the job they need done.','Set one measurable boundary without prescribing a solution.','Record risks and what the project will not attempt.'],controls:[
  select('user','Primary user','student',[['student','Student project team'],['staff','TechSpark staff member'],['courier','Campus courier']]),
  select('benefit','Primary benefit','protect',[['protect','protect a fragile prototype'],['hands','keep one hand free'],['time','reduce transport time']]),
  range('payload','Payload boundary',2,25,1,12,'kg','Maximum intended cargo mass.'),
  select('route','Route boundary','thresholds',[['smooth','Smooth indoor floors'],['thresholds','Doors and thresholds'],['stairs','Stairs and thresholds']])
 ]},
 {id:'needs',project:1,title:'Need statements',short:'Translate evidence',chapter:'Chapter 5 · Identifying Customer Needs',claim:'Preserve what the user is trying to accomplish; do not hide a solution inside the need.',case:cart,deliverable:'P1: submit observed evidence, three need statements and one priority.',steps:['Keep the observation or quotation separate from interpretation.','State the need as an outcome, not a product feature.','Assign importance only after the team can trace the statement to evidence.'],controls:[
  select('quote','Observed evidence','door',[['door','“I carry the prototype in one arm so I can open doors.”'],['threshold','“The cart catches at the doorway strip and the parts tip.”'],['grip','“I cannot tell where to grab it when it is loaded.”']]),
  select('framing','Statement form','outcome',[['outcome','Solution-neutral outcome'],['feature','Embedded product feature']]),
  range('importance','Importance',1,5,1,4,'/ 5','Relative priority for this synthetic example.')
 ]},
 {id:'prototype',project:1,title:'Purposeful prototype',short:'Build to answer a question',chapter:'Chapter 14 · Prototyping',claim:'Prototype resolution should be just sufficient to answer a named question.',case:cart,deliverable:'P1: demonstrate a prototype, report one measured comparison and reflect on the result.',steps:['Write the decision the prototype must inform.','Choose the cheapest representation that preserves the relevant behavior.','Plan repeats so the expected effect can be separated from measurement noise.'],controls:[
  select('question','Question','threshold',[['threshold','Will it cross a 20 mm threshold?'],['tip','Will the load remain stable in a turn?'],['handle','Can a user steer it with one hand?']]),
  range('effect','Expected difference',5,40,1,20,'%','Difference the prototype must reveal.'),
  range('noise','Measurement noise',3,30,1,12,'%','One-repeat standard deviation.'),
  range('repeats','Test repeats',1,10,1,4,'','Independent repeats.'),
  range('hours','Build time',1,12,1,3,'h','Time to construct the prototype.')
 ]},
 {id:'critical-path',project:2,title:'Critical-path plan',short:'Expose schedule dependencies',chapter:'Chapter 19 · Project Management',claim:'The longest dependent path—not the longest individual task—sets the earliest finish.',case:cart,deliverable:'P2: launch with task owners, dependencies, milestones and a team charter.',steps:['Name tasks as verifiable outputs.','Record predecessors before assigning dates.','Protect the critical path and make parallel work visible.'],controls:[
  range('requirements','Requirements',1,5,1,2,'days'),range('chassis','Chassis after requirements',1,8,1,4,'days'),range('wheels','Wheel module after requirements',1,8,1,3,'days'),range('integration','Integration and test',1,6,1,2,'days')
 ]},
 {id:'specifications',project:2,title:'Target specifications',short:'Make needs testable',chapter:'Chapter 6 · Product Specifications',claim:'A specification needs a metric, units, a target and a test—not an adjective.',case:cart,deliverable:'P2: submit a needs-to-metrics trace with target and marginal values.',steps:['Link each target to a need before choosing a value.','Use compatible units and state whether larger or smaller is better.','Record a test method and revisit the targets as evidence improves.'],controls:[
  range('payload','Payload minimum',5,25,1,12,'kg'),range('push','Push force maximum',10,40,1,25,'N'),range('threshold','Threshold height minimum',5,35,1,20,'mm'),range('mass','Empty mass maximum',2,12,.5,6,'kg')
 ]},
 {id:'combination',project:2,title:'Concept combination table',short:'Generate complete alternatives',chapter:'Chapter 7 · Concept Generation',claim:'Separate the problem into subfunctions, then deliberately recombine solution fragments.',case:cart,deliverable:'P2: generate at least three complete concepts from a function-based combination table.',steps:['Describe subfunctions without naming a preferred mechanism.','Search internally and externally for options for each subfunction.','Combine options into complete concepts; screen compatibility only after generation.'],controls:[
  select('support','Support cargo','tray',[['tray','Open tray'],['box','Rigid box'],['sling','Fabric sling']]),
  select('mobility','Move over ground','four',[['two','Two large wheels'],['four','Four swivel wheels'],['track','Short track modules']]),
  select('restraint','Restrain load','strap',[['strap','Adjustable strap'],['net','Elastic net'],['clamp','Sliding clamp']]),
  select('brake','Stop motion','parking',[['drag','Drag foot'],['parking','Parking brake'],['hand','Hand brake']])
 ]},
 {id:'selection',project:2,title:'Weighted concept selection',short:'Make tradeoffs auditable',chapter:'Chapter 8 · Concept Selection',claim:'A selection matrix structures judgment; sensitivity reveals when the decision is fragile.',case:cart,deliverable:'P2: compare concepts against common criteria and justify the selected concept.',steps:['Use the same criteria and reference concept for every alternative.','Agree on weights before seeing the total score.','Vary the weights and investigate any ranking that changes easily.'],controls:[
  range('stability','Stability weight',1,5,1,5,''),range('portability','Portability weight',1,5,1,3,''),range('cost','Cost weight',1,5,1,2,'')
 ]},
 {id:'opportunity',project:3,title:'Opportunity evidence',short:'Decide what merits discovery',chapter:'Chapter 3 · Opportunity Identification',claim:'An opportunity is stronger when the need is frequent, consequential, widespread and supported by evidence.',case:'Synthetic opportunity: student teams report damage while transporting prototypes across campus. Values below are hypothetical and should be replaced with discovery evidence.',deliverable:'P3: launch with an opportunity statement, stakeholder map and discovery backlog.',steps:['State the opportunity without assuming a product.','Estimate frequency, consequence and affected population separately.','Discount the estimate when evidence confidence is weak and plan the next discovery step.'],controls:[
  range('frequency','Events per person per term',1,20,1,6,''),range('severity','Consequence',1,5,1,3,'/ 5'),range('people','People affected',5,150,5,60,''),range('confidence','Evidence confidence',20,100,5,55,'%')
 ]},
 {id:'concept-test',project:3,title:'Concept test',short:'Test the value proposition',chapter:'Chapter 9 · Concept Testing',claim:'A preference estimate without its sample size and uncertainty is not decision-ready evidence.',case:cart,deliverable:'P3: test an initial concept with the intended stakeholder segment and record the decision.',steps:['Present concepts at comparable fidelity.','Define the intended respondent segment and the decision threshold first.','Report the observed preference with an uncertainty interval and retain dissenting evidence.'],controls:[
  range('tested','People tested',8,80,1,30,''),range('preferred','Preferred the concept',0,80,1,19,'','The calculation limits this count to the number tested.'),range('threshold','Decision threshold',40,75,1,50,'%')
 ]},
 {id:'architecture',project:3,title:'Architecture and interaction',short:'Define chunks and interfaces',chapter:'Chapters 10–11 · Product Architecture and Industrial Design',claim:'Architecture assigns functions to chunks; industrial design makes the resulting interaction legible to people.',case:cart,deliverable:'P3: define product chunks, interfaces, user touchpoints and subsystem budgets.',steps:['Cluster functions that must change or be serviced together.','Name every material, energy, signal and spatial interface.','Walk through the use sequence and make controls, grips and hazards perceptible.'],controls:[
  select('brake','Brake control','handle',[['handle','Control at handle'],['wheel','Control at wheel module']]),
  select('cargo','Cargo module','removable',[['integral','Integral cargo bay'],['removable','Removable cargo bay']]),
  select('wheels','Wheel architecture','pairs',[['axle','Shared axle'],['pairs','Independent wheel modules']]),
  select('service','Service priority','high',[['low','Low'],['high','High']])
 ]},
 {id:'robust',project:3,title:'Robust parameter design',short:'Design for variation',chapter:'Chapter 15 · Robust Design',claim:'A robust nominal value leaves margin to both specification limits under process and environmental variation.',case:'Synthetic example: the cart uses a sliding latch with an acceptable clearance from 0 to 1.0 mm.',deliverable:'P3: run a repeatable test, quantify variation and revise one design parameter.',steps:['Separate controllable design factors from noise factors.','Measure the response, not just whether one prototype happened to work.','Choose a nominal setting with margin to both failure modes.'],controls:[
  range('clearance','Nominal clearance',.05,.95,.05,.5,'mm'),range('sigma','Process standard deviation',.02,.25,.01,.1,'mm'),range('temperature','Environmental shift',0,.35,.01,.12,'mm')
 ]},
 {id:'dfx',project:3,title:'DfE and DFM scorecard',short:'See lifecycle tradeoffs',chapter:'Chapters 12–13 · Design for Environment; Design for Manufacturing and Supply Chain',claim:'Part, joint, material and process decisions couple assembly effort, material burden and recovery.',case:'Synthetic scorecard for the cart chassis. Burden factors and assembly times are classroom indices, not supplier or life-cycle inventory data.',deliverable:'P3: review material, part, joint, fabrication and recovery decisions with stated assumptions.',steps:['Map the product life cycle before optimizing one stage.','Reduce unnecessary parts and assembly operations.','Prefer interfaces that allow repair and material separation when performance permits.'],controls:[
  select('material','Primary material','steel',[['steel','Steel index 1.0'],['aluminum','Aluminum index 3.0'],['polymer','Polymer index 2.0']]),
  range('mass','Material mass',1,12,.5,6,'kg'),range('parts','Distinct parts',3,24,1,12,''),range('joints','Joints',2,30,1,16,''),
  select('connection','Connection','screws',[['screws','Reversible screws'],['snaps','Molded snaps'],['adhesive','Structural adhesive']])
 ]},
 {id:'economics',project:3,title:'Economics and service model',short:'Price the lifecycle',chapter:'Chapters 17–18 · Service Design and Product Development Economics',claim:'The contribution margin must pay for fixed development and the expected cost of service.',case:'Synthetic economics for a small production run of the campus cart. Values are planning assumptions, not quotes.',deliverable:'P3: prepare a transparent unit-economics and service rationale for the selected design.',steps:['Separate fixed development or tooling cost from variable unit cost.','Include expected service cost in the contribution margin.','Compare break-even volume with a credible demand scenario.'],controls:[
  range('fixed','Fixed cost',500,8000,100,3000,'$'),range('unit','Unit cost',20,140,5,70,'$'),range('price','Transfer price',50,240,5,140,'$'),range('volume','Expected units',10,300,10,100,''),range('returns','Service rate',0,25,1,8,'%'),range('service','Cost per service event',10,120,5,45,'$')
 ]},
 {id:'review',project:3,title:'Evidence-backed design review',short:'Connect claim to decision',chapter:'Chapters 2, 14 and 19 · Process, Prototyping and Project Management',claim:'A review is a chain from stakeholder need to specification, prediction, measurement and recorded decision.',case:cart,deliverable:'P3: demonstrate the integrated design and submit a traceable evidence package and retrospective.',steps:['State the requirement and prediction before showing the test.','Report measured evidence, discrepancy and model limitations.','Record the decision, unresolved risk, owner and next action.'],controls:[
  range('requirement','Push-force requirement',10,40,1,25,'N'),range('predicted','Predicted push force',10,45,1,22,'N'),range('measured','Measured push force',10,45,1,24,'N'),range('repeats','Test repeats',1,10,1,4,''),check('userEvidence','User evidence attached',true),check('riskClosed','Safety risk reviewed',false)
 ]}
];

export const methodFor=id=>methods.find(method=>method.id===id);
export const defaultsFor=method=>Object.fromEntries(method.controls.map(control=>[control.key,control.value]));
const n=value=>Number(value),round=(value,digits=1)=>Number(value.toFixed(digits));
const erf=x=>{const sign=x<0?-1:1,a=Math.abs(x),t=1/(1+.3275911*a);return sign*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a));};
const phi=x=>(1+erf(x/Math.SQRT2))/2;

export function evaluateMethod(id,state){
 const s=state,method=methodFor(id);if(!method)throw Error(`Unknown method: ${id}`);
 if(id==='mission'){
  const users={student:'A student project team',staff:'A TechSpark staff member',courier:'A campus courier'},benefits={protect:'protect a fragile prototype',hands:'keep one hand free while moving a prototype',time:'reduce prototype transport time'},routes={smooth:'smooth indoor floors',thresholds:'doors and thresholds',stairs:'stairs and thresholds'};
  const risks=(s.route==='stairs'?1:0)+(n(s.payload)>18?1:0);
  return {metrics:[['Boundaries named',4,'/ 4'],['Payload target',n(s.payload),'kg'],['Scope risks',risks,'']],decision:risks?'Narrow the scope or plan an early risk test.':'The brief is bounded enough to begin discovery.',note:`${users[s.user]} needs a way to ${benefits[s.benefit]} with up to ${s.payload} kg over ${routes[s.route]}.`,visual:{type:'mission',user:users[s.user],benefit:benefits[s.benefit],payload:n(s.payload),route:routes[s.route],risks}};
 }
 if(id==='needs'){
  const records={door:{quote:'One arm is occupied at doors.',outcome:'The user keeps one hand available while transporting the prototype.',feature:'The cart has a shoulder strap.'},threshold:{quote:'The load tips at doorway thresholds.',outcome:'The prototype remains stable while crossing floor discontinuities.',feature:'The cart has 150 mm wheels.'},grip:{quote:'The grasp point is unclear when loaded.',outcome:'The user can identify and reach a safe grasp point.',feature:'The cart has a red rubber handle.'}},record=records[s.quote],solution=s.framing==='feature';
  return {metrics:[['Importance',n(s.importance),'/ 5'],['Evidence links',1,''],['Solution bias flags',solution?1:0,'']],decision:solution?'Rewrite the statement as a desired outcome before generating concepts.':'The statement preserves the need without selecting a mechanism.',note:solution?record.feature:record.outcome,visual:{type:'needs',observation:record.quote,need:solution?record.feature:record.outcome,solution,importance:n(s.importance)}};
 }
 if(id==='prototype'){
  const ratio=n(s.effect)/(n(s.noise)/Math.sqrt(n(s.repeats))),info=ratio/n(s.hours),ready=ratio>=2,questions={threshold:'threshold-crossing behavior',tip:'turning stability',handle:'one-hand steering'};
  return {metrics:[['Signal / uncertainty',round(ratio,2),'×'],['Information rate',round(info,2),'per h'],['Repeats',n(s.repeats),'']],decision:ready?'The planned test should separate the expected effect from noise.':'Increase the effect fidelity or repeats, or reduce measurement noise.',note:`Build only enough fidelity to test ${questions[s.question]}.`,visual:{type:'prototype',effect:n(s.effect),uncertainty:round(n(s.noise)/Math.sqrt(n(s.repeats)),2),repeats:n(s.repeats),ready}};
 }
 if(id==='critical-path'){
  const req=n(s.requirements),chassis=n(s.chassis),wheels=n(s.wheels),integration=n(s.integration),branch=Math.max(chassis,wheels),total=req+branch+integration,critical=chassis>=wheels?'Chassis':'Wheel module';
  return {metrics:[['Earliest finish',total,'days'],['Parallel work saved',Math.min(chassis,wheels),'days'],['Critical branch',critical,'']],decision:`Protect Requirements → ${critical} → Integration and test.`,note:`The noncritical branch has ${Math.abs(chassis-wheels)} day${Math.abs(chassis-wheels)===1?'':'s'} of float.`,visual:{type:'critical',req,chassis,wheels,integration,total,critical}};
 }
 if(id==='specifications'){
  const challenge=(n(s.payload)/12+25/n(s.push)+n(s.threshold)/20+6/n(s.mass))/4;
  return {metrics:[['Linked needs',4,'/ 4'],['Challenge index',round(challenge,2),'× baseline'],['Test methods',4,'']],decision:challenge>1.25?'The combined targets are aggressive; identify conflicts and evidence for each value.':'The target set is a credible baseline for concept work.',note:'Each value is a target, not a measured property of the current concept.',visual:{type:'specifications',values:{payload:n(s.payload),push:n(s.push),threshold:n(s.threshold),mass:n(s.mass)},challenge}};
 }
 if(id==='combination'){
  const labels={tray:'Open tray',box:'Rigid box',sling:'Fabric sling',two:'Two large wheels',four:'Four swivel wheels',track:'Short track modules',strap:'Adjustable strap',net:'Elastic net',clamp:'Sliding clamp',drag:'Drag foot',parking:'Parking brake',hand:'Hand brake'},risks=(s.support==='tray'&&s.mobility==='two'?1:0)+(s.support==='sling'&&s.restraint==='clamp'?1:0)+(s.mobility==='track'&&s.brake==='drag'?1:0),code=[s.support,s.mobility,s.restraint,s.brake].map(v=>v[0].toUpperCase()).join('');
  return {metrics:[['Design space',81,'combinations'],['Compatibility flags',risks,''],['Concept code',code,'']],decision:risks?'Keep the concept, but resolve the flagged interface before selection.':'This is a complete concept ready for rough comparison.',note:`${labels[s.support]} · ${labels[s.mobility]} · ${labels[s.restraint]} · ${labels[s.brake]}`,visual:{type:'combination',selected:{support:s.support,mobility:s.mobility,restraint:s.restraint,brake:s.brake},labels,risks}};
 }
 if(id==='selection'){
  const weights={stability:n(s.stability),portability:n(s.portability),cost:n(s.cost)},scores=[{name:'Two-wheel',values:{stability:0,portability:1,cost:1}},{name:'Four-wheel',values:{stability:1,portability:0,cost:0}},{name:'Folding',values:{stability:0,portability:1,cost:-1}}].map(c=>({...c,score:Object.entries(weights).reduce((sum,[key,w])=>sum+w*c.values[key],0)})).sort((a,b)=>b.score-a.score),gap=scores[0].score-scores[1].score;
  return {metrics:[['Leading concept',gap===0?'Tie':scores[0].name,''],['Lead',gap,'points'],['Weight total',Object.values(weights).reduce((a,b)=>a+b,0),'']],decision:gap===0?'The weighted scores tie; the matrix does not support a selection yet.':gap<=2?'The ranking is sensitive; collect evidence on the highest-weight criteria.':`${scores[0].name} has a defensible lead under these weights.`,note:'Scores are relative to a datum: −1 worse, 0 same, +1 better.',visual:{type:'selection',scores,weights}};
 }
 if(id==='opportunity'){
  const raw=n(s.frequency)*n(s.severity)*n(s.people),score=raw*n(s.confidence)/100;
  return {metrics:[['Evidence-adjusted impact',round(score,0),'points'],['Uncertainty discount',100-n(s.confidence),'%'],['Affected people',n(s.people),'']],decision:n(s.confidence)<50?'Run discovery before committing a project.':score>500?'The opportunity merits a bounded concept study.':'Keep the opportunity in discovery; its current impact case is modest.',note:'This score ranks discovery effort; it is not a financial value.',visual:{type:'opportunity',frequency:n(s.frequency),severity:n(s.severity),people:n(s.people),confidence:n(s.confidence),raw,score}};
 }
 if(id==='concept-test'){
  const total=Math.max(1,n(s.tested)),preferred=Math.min(total,n(s.preferred)),p=preferred/total,z=1.96,den=1+z*z/total,center=(p+z*z/(2*total))/den,half=z*Math.sqrt(p*(1-p)/total+z*z/(4*total*total))/den,low=Math.max(0,center-half),high=Math.min(1,center+half),threshold=n(s.threshold)/100;
  return {metrics:[['Observed preference',round(p*100,1),'%'],['95% interval low',round(low*100,1),'%'],['People tested',total,'']],decision:low>=threshold?'The concept clears the decision threshold with this sample.':high<threshold?'The concept falls below the decision threshold.':'The result is inconclusive at the stated threshold.',note:`${preferred} of ${total} respondents preferred the concept; 95% Wilson interval ${round(low*100,1)}–${round(high*100,1)}%.`,visual:{type:'concept-test',p,low,high,threshold,total,preferred}};
 }
 if(id==='architecture'){
  const modules=['Frame'],edges=[];if(s.cargo==='removable'){modules.push('Cargo');edges.push(['Frame','Cargo']);}else modules[0]='Frame + cargo';if(s.wheels==='pairs'){modules.push('Left wheels','Right wheels');edges.push([modules[0],'Left wheels'],[modules[0],'Right wheels']);}else{modules.push('Axle + wheels');edges.push([modules[0],'Axle + wheels']);}modules.push(s.brake==='handle'?'Handle control':'Wheel brake control');edges.push([modules.at(-1),s.wheels==='pairs'?'Left wheels':'Axle + wheels']);const serviceable=(s.cargo==='removable'?1:0)+(s.wheels==='pairs'?2:1)+(s.service==='high'?1:0);
  return {metrics:[['Product chunks',modules.length,''],['Named interfaces',edges.length,''],['Serviceable modules',serviceable,'']],decision:s.service==='high'&&s.cargo==='integral'?'Service priority conflicts with the integral cargo bay.':'The architecture is explicit enough to assign interface owners.',note:'User sequence: grasp → load → move → brake → unload.',visual:{type:'architecture',modules,edges,service:s.service,brake:s.brake,cargo:s.cargo,wheels:s.wheels}};
 }
 if(id==='robust'){
  const nominal=n(s.clearance),sigma=n(s.sigma),shift=n(s.temperature),yieldAt=offset=>Math.max(0,phi((1-nominal-offset)/sigma)-phi((0-nominal-offset)/sigma)),cold=yieldAt(-shift),hot=yieldAt(shift),yieldWorst=Math.min(cold,hot),margin=Math.min(nominal-shift-3*sigma,1-(nominal+shift+3*sigma));
  return {metrics:[['Worst-case yield',round(yieldWorst*100,1),'%'],['Three-sigma margin',round(margin,2),'mm'],['Environmental shift',shift,'mm']],decision:margin>=0?'The nominal setting retains three-sigma margin at both limits.':'Variation reaches a specification limit; recenter or reduce noise.',note:'Yield assumes normally distributed process variation and the stated hot/cold shift.',visual:{type:'robust',nominal,sigma,shift,cold,hot,margin}};
 }
 if(id==='dfx'){
  const factors={steel:1,aluminum:3,polymer:2},joint={screws:{time:.45,recovery:1},snaps:{time:.2,recovery:.7},adhesive:{time:.12,recovery:.1}}[s.connection],burden=n(s.mass)*factors[s.material]+n(s.parts)*.08+n(s.joints)*.03,assembly=n(s.parts)*.22+n(s.joints)*joint.time,recovery=Math.max(0,100*(joint.recovery-.012*Math.max(0,n(s.parts)-6)));
  return {metrics:[['Assembly touch time',round(assembly,1),'min'],['Relative burden index',round(burden,1),''],['Recovery score',round(recovery,0),'/ 100']],decision:recovery<50?'Fast assembly is being purchased with poor separation and repair access.':n(s.parts)>16?'Reduce part count or justify the added functions and service benefit.':'The scorecard exposes a plausible lifecycle tradeoff for review.',note:'Indices support comparison inside this example only; replace them with process and supplier evidence.',visual:{type:'dfx',burden,assembly,recovery,material:s.material,connection:s.connection,parts:n(s.parts),joints:n(s.joints)}};
 }
 if(id==='economics'){
  const serviceExpected=n(s.returns)/100*n(s.service),contribution=n(s.price)-n(s.unit)-serviceExpected,breakEven=contribution>0?Math.ceil(n(s.fixed)/contribution):Infinity,net=contribution*n(s.volume)-n(s.fixed);
  return {metrics:[['Contribution per unit',round(contribution,2),'$'],['Break-even volume',Number.isFinite(breakEven)?breakEven:'—','units'],['Scenario net',round(net,0),'$']],decision:contribution<=0?'The unit loses money before fixed cost; revise price, cost or service assumptions.':breakEven<=n(s.volume)?'The expected volume clears break-even under these assumptions.':'The expected volume does not recover fixed cost.',note:`Expected service cost is $${round(serviceExpected,2)} per unit.`,visual:{type:'economics',fixed:n(s.fixed),contribution,breakEven,volume:n(s.volume),net}};
 }
 const discrepancy=Math.abs(n(s.measured)-n(s.predicted))/Math.max(1,Math.abs(n(s.measured)))*100,margin=n(s.requirement)-n(s.measured),links=3+(s.userEvidence?1:0)+(s.riskClosed?1:0),ready=margin>=0&&discrepancy<=15&&links===5&&n(s.repeats)>=3;
 return {metrics:[['Requirement margin',margin,'N'],['Model–test discrepancy',round(discrepancy,1),'%'],['Evidence links',links,'/ 5']],decision:ready?'The claim is ready for an evidence-backed design review.':margin<0?'The measured design misses the requirement; revise before review.':'The evidence chain is incomplete or the model–test discrepancy needs explanation.',note:`Prediction ${s.predicted} N; measurement ${s.measured} N from ${s.repeats} repeat${n(s.repeats)===1?'':'s'}.`,visual:{type:'review',requirement:n(s.requirement),predicted:n(s.predicted),measured:n(s.measured),repeats:n(s.repeats),userEvidence:Boolean(s.userEvidence),riskClosed:Boolean(s.riskClosed),links,ready}};
}
