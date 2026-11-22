export const textbook={
 title:'Product Design and Development',
 authors:'Karl T. Ulrich, Steven D. Eppinger and Maria C. Yang',
 edition:'7th edition',
 isbn:'9781260043655',
 url:'https://www.mheducation.com/highered/product/Product-Design-and-Development-7-Ulrich.html'
};

const range=(key,label,min,max,step,value,unit='',help='')=>({key,label,type:'range',min,max,step,value,unit,help});
const select=(key,label,value,options,help='')=>({key,label,type:'select',value,options:options.map(([value,label])=>({value,label})),help});
const check=(key,label,value,help='')=>({key,label,type:'checkbox',value,help});

export const methods=[
 {id:'mission',system:'Laser cutter',project:1,title:'Mission statement',short:'Bound the project',chapter:'Chapter 4 · Product Planning',claim:'A useful brief names the user, value, boundary and evidence of success.',case:'TechSpark is considering a registration aid that helps students place irregular sheet remnants consistently on a laser-cutter bed.',evidence:'Staff report repeated setup questions and avoidable scrap, but no team has yet observed a complete work session.',question:'What is the smallest credible development mission—and what must be learned before choosing a mechanism?',limit:'A well-formed mission bounds the work; it does not prove that the need is frequent or valuable.',deliverable:'P1: agree on a mission statement, primary user, scope and team roles.',steps:['Name one primary user and the job they need done.','Set a measurable use boundary without prescribing a solution.','Name the first observation or test that could invalidate the brief.'],controls:[
  select('user','Primary user','novice',[['novice','First-time student user'],['repeat','Experienced project team'],['staff','TechSpark staff member']]),
  select('job','Job to be done','align',[['align','align a remnant repeatably'],['setup','reduce setup decisions'],['scrap','avoid scrapping usable stock']]),
  range('batch','Intended batch size',1,30,1,8,'parts','Largest repeated job inside the project boundary.'),
  select('stock','Stock boundary','flat',[['flat','Flat rectangular remnants'],['irregular','Irregular flat remnants'],['warped','Warped or irregular remnants']])
 ]},
 {id:'needs',system:'FDM 3D printer',project:1,title:'Need statements',short:'Translate evidence',chapter:'Chapter 5 · Identifying Customer Needs',claim:'Preserve what the user is trying to accomplish; do not hide a solution inside the need.',case:'A student is preparing a time-critical FDM print on the TechSpark printer rack. Three synthetic observation cards capture different failure points.',evidence:'Each card records an observed statement or behavior. Frequency and consequence are provisional coding judgments, not survey results.',question:'Can the team turn the observation into a solution-neutral need and justify which need deserves attention first?',limit:'The priority product is a transparent triage rule; it does not replace additional observations or stakeholder interpretation.',deliverable:'P1: submit observed evidence, three need statements and one priority.',steps:['Keep the observation separate from the interpretation.','State the desired outcome without naming a product feature.','Trace priority back to observed frequency and consequence.'],controls:[
  select('observation','Observation card','first-layer',[['first-layer','User stays for the first layer to catch adhesion failure.'],['queue','Team cannot tell whether the job will finish before class.'],['support','Support removal damages the required surface finish.']]),
  select('framing','Need-statement form','outcome',[['outcome','Solution-neutral outcome'],['feature','Embedded feature']]),
  range('occurrences','Observed occurrences',1,8,1,3,'/ 8 sessions'),
  range('severity','Consequence if unresolved',1,5,1,4,'/ 5')
 ]},
 {id:'prototype',system:'Bicycle brake and wheel',project:1,title:'Purposeful prototype',short:'Build to answer a question',chapter:'Chapter 14 · Prototyping',claim:'Prototype resolution should be just sufficient to answer a named question.',case:'A team is deciding whether a low-cost change to a bicycle brake is worth carrying into a rideable prototype.',evidence:'Pilot stopping-distance runs show about 0.60 m single-run standard deviation on the available test surface.',question:'How many repeated runs are needed to distinguish the expected stopping-distance improvement from test noise?',limit:'The calculation treats runs as independent and addresses stopping distance only—not feel, durability or rider adaptation.',deliverable:'P1: demonstrate a prototype, report one measured comparison and reflect on the result.',steps:['Write the decision the prototype must inform.','Preserve only the behavior needed to measure that decision.','Plan repeats before building so noise cannot be mistaken for an effect.'],controls:[
  select('change','Change under test','pad',[['pad','Alternate pad compound'],['ratio','Revised lever ratio'],['tire','Lower front-tire pressure']]),
  range('effect','Expected distance reduction',.1,2,.1,.8,'m'),
  range('noise','Single-run standard deviation',.1,1.5,.1,.6,'m'),
  range('repeats','Repeated runs',1,12,1,4,''),
  range('hours','Prototype and fixture time',1,16,1,4,'h')
 ]},
 {id:'critical-path',system:'Elevator',project:2,title:'Critical-path plan',short:'Expose schedule dependencies',chapter:'Chapter 19 · Project Management',claim:'The longest dependent path—not the longest individual task—sets the earliest finish.',case:'A tabletop elevator demonstration must lift a payload, stop at two floors and pass a guarded-load test before the next review.',evidence:'Frame fabrication and drive development can begin after requirements freeze; safety integration waits for both.',question:'Which branch controls the review date, and where is schedule margin actually available?',limit:'This deterministic network omits shared people, rework and uncertain task durations; those belong in the team risk register.',deliverable:'P2: launch with task owners, dependencies, milestones and a team charter.',steps:['Name tasks as verifiable outputs.','Record predecessors before assigning dates.','Protect the critical path and make deadline margin visible.'],controls:[
  range('requirements','Requirements and interfaces',1,5,1,2,'days'),
  range('frame','Frame and guide rails',1,8,1,4,'days'),
  range('drive','Drive and controls',1,8,1,3,'days'),
  range('safety','Integration and safety test',1,6,1,2,'days'),
  range('deadline','Days until review',5,18,1,9,'days')
 ]},
 {id:'specifications',system:'Robot arm and gripper',project:2,title:'Target specifications',short:'Make needs testable',chapter:'Chapter 6 · Product Specifications',claim:'Targets become useful when their units and physical relationships expose conflicts.',case:'A gripper must lift a range of classroom objects without crushing a foam test piece.',evidence:'A coupon test estimates jaw–object friction at 0.45. The foam piece shows visible damage above 42 N total squeeze force.',question:'Is there a feasible force window between the lift requirement and the damage limit?',limit:'The force balance assumes symmetric jaws and static Coulomb friction; validate friction and damage limits with coupons.',deliverable:'P2: submit a needs-to-metrics trace with target and marginal values.',steps:['Trace each target to a stakeholder need or physical constraint.','Calculate whether targets can coexist before concept selection.','Attach a test method and evidence source to every value.'],controls:[
  range('payload','Payload target',.2,2,.1,1.2,'kg'),
  range('friction','Measured friction coefficient',.2,.8,.05,.45,''),
  range('damage','Maximum total squeeze',20,80,2,42,'N'),
  range('safety','Lift safety factor',1,2.5,.1,1.5,'×')
 ]},
 {id:'combination',system:'Hydraulic press',project:2,title:'Concept combination table',short:'Generate complete alternatives',chapter:'Chapter 7 · Concept Generation',claim:'Separate the problem into subfunctions, then deliberately recombine solution fragments.',case:'A benchtop hydraulic press must install small bearings while keeping hands outside the force path.',evidence:'The method table covers pressure source, actuator return, load frame and part location; each choice creates interfaces.',question:'Does the assembled concept cover every function without introducing an unresolved control or alignment interface?',limit:'Compatibility flags identify questions; they do not establish pressure rating, structural strength or guarding compliance.',deliverable:'P2: generate at least three complete concepts from a function-based combination table.',steps:['Describe subfunctions without naming a preferred mechanism.','Generate alternatives for each subfunction independently.','Combine complete concepts, then flag—not silently discard—interface risks.'],controls:[
  select('source','Generate pressure','hand',[['hand','Hand pump'],['electric','Electric power unit'],['air','Air-over-oil intensifier']]),
  select('actuator','Return the ram','spring',[['spring','Single-acting + spring'],['double','Double-acting cylinder']]),
  select('frame','React the load','h',[['h','H-frame'],['c','C-frame']]),
  select('fixture','Locate the part','nest',[['nest','Interchangeable nest'],['vee','V-block'],['flat','Flat platen']])
 ]},
 {id:'selection',system:'Centrifugal pump and piping loop',project:2,title:'Weighted concept selection',short:'Make tradeoffs auditable',chapter:'Chapter 8 · Concept Selection',claim:'A selection matrix is credible only when ratings remain traceable to evidence.',case:'A teaching loop must circulate water for a 60-day term and recover gracefully after students drain or mis-prime it.',evidence:'Bench estimates compare flooded-suction, self-priming and peristaltic concepts on power, expected prime-loss events and annual service time.',question:'Which concept leads under the stated use profile, and does the ranking survive a change in priorities?',limit:'The score normalizes three estimated criteria; missing safety, noise or cost criteria can reverse the recommendation.',deliverable:'P2: compare concepts against common criteria and justify the selected concept.',steps:['Agree on criteria and weights before viewing totals.','Keep each rating linked to a measurement or explicit estimate.','Perturb both weights and use assumptions to test ranking stability.'],controls:[
  range('energy','Energy weight',1,5,1,3,''),
  range('reliability','Prime reliability weight',1,5,1,5,''),
  range('service','Service-time weight',1,5,1,2,''),
  range('hours','Operating hours per day',1,8,.5,4,'h'),
  range('dryStarts','Drain / dry-start events',0,20,1,5,'/ term')
 ]},
 {id:'opportunity',system:'Refrigerator / heat pump',project:3,title:'Opportunity evidence',short:'Decide what merits discovery',chapter:'Chapter 3 · Opportunity Identification',claim:'Opportunity estimates should expose the observation base and uncertainty—not hide them in a composite score.',case:'A residence hall is considering whether prolonged mini-fridge door openings merit a student design project.',evidence:'A one-week pilot logs door-open incidents in a small sample. Power and duration values are engineering estimates.',question:'What annual energy-waste range follows from the pilot, and is the evidence mature enough for concept work?',limit:'The extrapolation assumes the monitored week and rooms represent the wider population; behavior and compressor duty may differ.',deliverable:'P3: launch with an opportunity statement, stakeholder map and discovery backlog.',steps:['State the opportunity without assuming a product.','Convert observed exposure into an interpretable range.','Choose the next discovery action before committing to a solution.'],controls:[
  range('rooms','Rooms monitored',4,40,1,12,''),
  range('incidents','Door-open incidents observed',1,80,1,18,'/ week'),
  range('minutes','Mean excess-open time',5,60,1,22,'min'),
  range('penalty','Estimated compressor penalty',30,150,5,75,'W'),
  range('population','Fridges in scope',100,1000,50,500,'')
 ]},
 {id:'concept-test',system:'Espresso machine',project:3,title:'Concept test',short:'Test the value proposition',chapter:'Chapter 9 · Concept Testing',claim:'Preference is not decision-ready without sample uncertainty and evidence that users can complete the task.',case:'Students compare a single-dial espresso interface with a conventional button panel at equal visual fidelity.',evidence:'The synthetic dataset records stated preference and whether each participant can start a drink without coaching.',question:'Does the new interface clear both the preference threshold and a 90% task-success gate?',limit:'A confidence interval cannot correct recruitment bias, novelty effects or unequal prototype fidelity.',deliverable:'P3: test an initial concept with the intended stakeholder segment and record the decision.',steps:['Define the respondent segment and decision gates first.','Present concepts at comparable fidelity and randomize order.','Report preference uncertainty alongside observed task failures.'],controls:[
  range('tested','People tested',8,80,1,30,''),
  range('preferred','Preferred single dial',0,80,1,19,''),
  range('failures','Could not start a drink',0,30,1,3,''),
  range('threshold','Preference threshold',40,75,1,50,'%')
 ]},
 {id:'architecture',system:'Washing machine suspension',project:3,title:'Architecture and interaction',short:'Define chunks and interfaces',chapter:'Chapters 10–11 · Product Architecture and Industrial Design',claim:'Architecture assigns functions to chunks; industrial design makes service and interaction consequences visible.',case:'A compact washer must control unbalance while remaining serviceable in a narrow apartment installation.',evidence:'Technicians need access to suspension wear parts; users need a legible balance-recovery interaction.',question:'Which functions should share a chunk, and which interfaces need an explicit owner?',limit:'The chunk map captures allocation and interfaces, not detailed geometry, vibration performance or control logic.',deliverable:'P3: define product chunks, interfaces, user touchpoints and subsystem budgets.',steps:['Cluster functions that should change or be serviced together.','Name every mechanical, signal and spatial interface.','Walk through use and service sequences before freezing the chunks.'],controls:[
  select('suspension','Suspension architecture','cassette',[['integral','Integrated with tub'],['cassette','Replaceable cassette']]),
  select('controls','User controls','front',[['front','Front controls'],['top','Top controls']]),
  select('sensing','Unbalance sensing','central',[['central','Central controller'],['distributed','Distributed sensor modules']]),
  select('service','Service priority','high',[['low','Low'],['high','High']])
 ]},
 {id:'robust',system:'Quadcopter',project:3,title:'Robust parameter design',short:'Design for variation',chapter:'Chapter 15 · Robust Design',claim:'A robust nominal setting preserves performance after payload, gust and motor-to-motor variation are included.',case:'A quadcopter must maintain positive vertical thrust margin during a gust at the heaviest intended payload.',evidence:'Bench thrust measurements provide a mean and rotor-to-rotor standard deviation; gust load is a bounded estimate.',question:'Does the nominal motor–propeller choice retain three-sigma thrust margin?',limit:'The model assumes independent normal thrust variation and treats the gust as a vertical load; flight dynamics remain unmodeled.',deliverable:'P3: run a repeatable test, quantify variation and revise one design parameter.',steps:['Separate the controllable nominal design from noise factors.','Propagate variation to the response that controls failure.','Choose margin from the consequence of failure, not from one successful flight.'],controls:[
  range('mass','Flight mass',.6,2.2,.05,1.2,'kg'),
  range('thrust','Mean thrust per rotor',2.5,6,.1,4.2,'N'),
  range('sigma','Rotor thrust standard deviation',.05,.8,.05,.25,'N'),
  range('gust','Vertical gust load',0,4,.1,1.5,'N')
 ]},
 {id:'dfx',system:'CMU Buggy',project:3,title:'DfE and DFM scorecard',short:'Expose lifecycle tradeoffs',chapter:'Chapters 12–13 · Design for Environment; Design for Manufacturing and Supply Chain',claim:'Part, joint and material decisions couple fabrication, inspection, repair and end-of-life separation.',case:'A Buggy team is designing a removable brake-inspection cover that will be fabricated in a small batch and opened repeatedly.',evidence:'Classroom time estimates compare common fasteners; material factors are relative screening values, not an LCA.',question:'Can the cover be fabricated quickly while preserving inspection access and material separation?',limit:'Assembly times and burden factors are teaching estimates; replace them with team trials, supplier data and an actual inventory.',deliverable:'P3: review material, part, joint, fabrication and recovery decisions with stated assumptions.',steps:['Map fabrication, use, service and end-of-life before scoring.','Count parts and fastening operations that do not add function.','Keep screening assumptions visible and verify the highest-leverage one.'],controls:[
  select('material','Cover material','birch',[['birch','Laser-cut birch plywood'],['aluminum','Sheet aluminum'],['composite','Bonded composite']]),
  range('panels','Distinct cover panels',2,12,1,5,''),
  range('fasteners','Fastening points',4,32,2,12,''),
  select('connection','Connection','quarter',[['quarter','Quarter-turn fasteners'],['screws','Machine screws'],['adhesive','Structural adhesive']]),
  check('replaceable','Wear panel replaceable',true)
 ]},
 {id:'economics',system:'Autoinjector',project:3,title:'Economics and service model',short:'Price the lifecycle',chapter:'Chapters 17–18 · Service Design and Product Development Economics',claim:'Contribution margin must pay for development and the expected cost of keeping a service promise.',case:'A skills lab is evaluating a reusable, non-drug autoinjector trainer kit for repeated instruction.',evidence:'The values are planning assumptions for tooling, assembly, internal transfer price and lost or damaged trainers.',question:'Does expected annual volume recover the fixed investment after service cost is included?',limit:'This simple break-even model omits cash timing, demand uncertainty and the clinical value of training outcomes.',deliverable:'P3: prepare a transparent unit-economics and service rationale for the selected design.',steps:['Separate fixed development cost from variable unit cost.','Translate the service promise into expected cost per unit.','Test break-even against a defensible demand range.'],controls:[
  range('fixed','Development and tooling',1000,12000,250,3000,'$'),
  range('unit','Trainer unit cost',15,80,1,35,'$'),
  range('price','Internal transfer price',30,140,2,75,'$'),
  range('volume','Expected annual trainers',20,300,10,120,''),
  range('loss','Lost / damaged rate',0,25,1,8,'%'),
  range('replacement','Replacement service cost',10,70,2,25,'$')
 ]},
 {id:'review',system:'Data-center cooling system',project:3,title:'Evidence-backed design review',short:'Connect claim to decision',chapter:'Chapters 2, 14 and 19 · Process, Prototyping and Project Management',claim:'A review is a chain from requirement to prediction, measured uncertainty, risk and recorded decision.',case:'A benchtop hot-aisle model must keep server-outlet air below a temperature requirement at the selected fan setting.',evidence:'A heat-balance model predicts outlet temperature; repeated sensor readings provide a mean and standard deviation.',question:'Does the upper confidence bound meet the requirement, and are model discrepancy and safety evidence review-ready?',limit:'The synthetic data address one operating point and one thermal requirement; they do not qualify a real facility design.',deliverable:'P3: demonstrate the integrated design and submit a traceable evidence package and retrospective.',steps:['State the requirement and prediction before revealing test data.','Report uncertainty and model discrepancy, not just a favorable mean.','Record the decision, unresolved risk, owner and next action.'],controls:[
  range('requirement','Maximum outlet temperature',24,34,.5,27,'°C'),
  range('predicted','Predicted outlet temperature',22,34,.5,25.5,'°C'),
  range('measured','Measured mean temperature',22,36,.5,26,'°C'),
  range('sigma','Measured standard deviation',.1,3,.1,.7,'°C'),
  range('repeats','Repeated readings',2,20,1,6,''),
  check('calibrated','Sensor calibration checked',true),
  check('riskClosed','Hot-surface risk reviewed',false)
 ]}
];

export const methodFor=id=>methods.find(method=>method.id===id);
export const defaultsFor=method=>Object.fromEntries(method.controls.map(control=>[control.key,control.value]));
const n=value=>Number(value),round=(value,digits=1)=>Number(value.toFixed(digits));
const erf=x=>{const sign=x<0?-1:1,a=Math.abs(x),t=1/(1+.3275911*a);return sign*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a));};
const phi=x=>(1+erf(x/Math.SQRT2))/2;
const wilson=(preferred,total)=>{const p=preferred/total,z=1.96,den=1+z*z/total,center=(p+z*z/(2*total))/den,half=z*Math.sqrt(p*(1-p)/total+z*z/(4*total*total))/den;return {p,low:Math.max(0,center-half),high:Math.min(1,center+half)};};

export function evaluateMethod(id,state){
 const s=state,method=methodFor(id);if(!method)throw Error(`Unknown method: ${id}`);
 if(id==='mission'){
  const users={novice:'First-time student users',repeat:'Experienced project teams',staff:'TechSpark staff'},jobs={align:'align a sheet remnant repeatably',setup:'make fewer setup decisions',scrap:'retain more usable stock'},stocks={flat:'flat rectangular remnants',irregular:'irregular flat remnants',warped:'warped or irregular remnants'},validation={novice:'Observe five novice setups from stock selection through job start.',repeat:'Compare setup time and placement error across three repeated jobs.',staff:'Log one week of setup interventions before fixing the brief.'};
  const risks=(n(s.batch)>18?1:0)+(s.stock==='warped'?1:0)+(s.user==='novice'&&s.stock!=='flat'?1:0);
  return {metrics:[['Mission choices',4,'/ 4'],['Boundary tensions',risks,''],['Batch boundary',n(s.batch),'parts']],decision:risks?'Keep the mission, but make the flagged boundary the first validation task.':'The mission is narrow enough to begin observation without choosing a mechanism.',note:`${users[s.user]} need a way to ${jobs[s.job]} for batches up to ${s.batch} using ${stocks[s.stock]}.`,visual:{type:'mission',user:users[s.user],job:jobs[s.job],batch:n(s.batch),stock:stocks[s.stock],validation:validation[s.user],risks}};
 }
 if(id==='needs'){
  const records={
   'first-layer':{observation:'User stays beside the printer until the first layer adheres.',outcome:'The user can begin a print with confidence that the first layer is viable.',feature:'The printer sends a first-layer camera alert.'},
   queue:{observation:'Team cannot tell whether the job will finish before class.',outcome:'The team can plan around a credible completion window.',feature:'The printer rack has a countdown display.'},
   support:{observation:'Support removal marks the required surface.',outcome:'The printed part retains the required surface after support removal.',feature:'The slicer uses soluble support.'}
  },record=records[s.observation],solution=s.framing==='feature',priority=n(s.occurrences)*n(s.severity);
  return {metrics:[['Evidence frequency',n(s.occurrences),'/ 8'],['Triage priority',priority,'/ 40'],['Solution-bias flags',solution?1:0,'']],decision:solution?'Rewrite the statement as an outcome before generating features.':priority>=20?'Carry this need forward as a high-priority hypothesis.':'Retain the need, but collect more evidence before calling it high priority.',note:solution?record.feature:record.outcome,visual:{type:'needs',observation:record.observation,need:solution?record.feature:record.outcome,solution,frequency:n(s.occurrences),severity:n(s.severity),priority}};
 }
 if(id==='prototype'){
  const effect=n(s.effect),uncertainty=n(s.noise)/Math.sqrt(n(s.repeats)),ratio=effect/uncertainty,ready=ratio>=2,changes={pad:'alternate pad compound',ratio:'revised lever ratio',tire:'lower front-tire pressure'};
  return {metrics:[['Effect / uncertainty',round(ratio,2),'×'],['Uncertainty of mean',round(uncertainty,2),'m'],['Build + test time',n(s.hours),'h']],decision:ready?'The test plan should distinguish the expected stopping-distance change.':'The planned result will be difficult to separate from run-to-run noise.',note:`Test ${changes[s.change]} for a ${effect} m reduction using ${s.repeats} repeated runs.`,visual:{type:'prototype',effect,uncertainty,repeats:n(s.repeats),hours:n(s.hours),change:changes[s.change],ready}};
 }
 if(id==='critical-path'){
  const req=n(s.requirements),frame=n(s.frame),drive=n(s.drive),safety=n(s.safety),deadline=n(s.deadline),branch=Math.max(frame,drive),total=req+branch+safety,critical=frame>=drive?'Frame':'Drive + controls',margin=deadline-total;
  return {metrics:[['Earliest finish',total,'days'],['Deadline margin',margin,'days'],['Critical branch',critical,'']],decision:margin<0?`The current plan misses review by ${Math.abs(margin)} day${Math.abs(margin)===1?'':'s'}.`:`Protect Requirements → ${critical} → Safety test; ${margin} day${margin===1?' remains':'s remain'}.`,note:`The noncritical branch has ${Math.abs(frame-drive)} day${Math.abs(frame-drive)===1?'':'s'} of float before it delays integration.`,visual:{type:'critical',req,frame,drive,safety,deadline,total,critical,margin}};
 }
 if(id==='specifications'){
  const payload=n(s.payload),friction=n(s.friction),damage=n(s.damage),safety=n(s.safety),required=safety*payload*9.81/friction,margin=damage-required,feasible=margin>=0;
  return {metrics:[['Required squeeze',round(required,1),'N'],['Force-window margin',round(margin,1),'N'],['Payload target',payload,'kg']],decision:feasible?'The lift and damage targets leave a feasible force window.':'The current targets conflict: required grip exceeds the damage limit.',note:'Required total squeeze = safety factor × weight ÷ measured friction coefficient.',visual:{type:'specifications',payload,friction,damage,safety,required,margin,feasible}};
 }
 if(id==='combination'){
  const labels={hand:'Hand pump',electric:'Electric power unit',air:'Air-over-oil',spring:'Single-acting + spring',double:'Double-acting cylinder',h:'H-frame',c:'C-frame',nest:'Interchangeable nest',vee:'V-block',flat:'Flat platen'},selected={source:s.source,actuator:s.actuator,frame:s.frame,fixture:s.fixture},risks=(s.source==='electric'&&s.frame==='c'?1:0)+(s.actuator==='double'&&s.source==='hand'?1:0)+(s.fixture==='flat'&&s.frame==='c'?1:0),manual=(s.source==='hand'?1:0)+(s.fixture==='flat'?1:0),code=[s.source,s.actuator,s.frame,s.fixture].map(value=>value[0].toUpperCase()).join('');
  return {metrics:[['Design space',36,'combinations'],['Interface flags',risks,''],['Manual interventions',manual,'']],decision:risks?'Retain the concept for comparison, but resolve the flagged control or alignment interface.':'The concept covers all four subfunctions without a known compatibility flag.',note:`${labels[s.source]} · ${labels[s.actuator]} · ${labels[s.frame]} · ${labels[s.fixture]} · code ${code}`,visual:{type:'combination',selected,labels,risks,manual}};
 }
 if(id==='selection'){
  const weights={energy:n(s.energy),reliability:n(s.reliability),service:n(s.service)},termHours=n(s.hours)*60,dryStarts=n(s.dryStarts),raw=[
   {name:'Flooded centrifugal',kw:.45,primeRate:.08,serviceHours:2},
   {name:'Self-priming centrifugal',kw:.60,primeRate:.015,serviceHours:3},
   {name:'Peristaltic',kw:.75,primeRate:0,serviceHours:8}
  ].map(c=>({...c,kwh:round(c.kw*termHours,1),primeEvents:round(c.primeRate*dryStarts,2)}));
  const normalize=(value,values)=>{const min=Math.min(...values),max=Math.max(...values);return max===min?1:1-(value-min)/(max-min);},energies=raw.map(c=>c.kwh),failures=raw.map(c=>c.primeEvents),services=raw.map(c=>c.serviceHours),weightTotal=Object.values(weights).reduce((a,b)=>a+b,0),scores=raw.map(c=>({...c,score:round(100*(weights.energy*normalize(c.kwh,energies)+weights.reliability*normalize(c.primeEvents,failures)+weights.service*normalize(c.serviceHours,services))/weightTotal,1)})).sort((a,b)=>b.score-a.score),gap=round(scores[0].score-scores[1].score,1);
  return {metrics:[['Leading concept',scores[0].name,''],['Score lead',gap,'points'],['Leader term energy',scores[0].kwh,'kWh']],decision:gap<8?'The ranking is fragile; measure the criterion driving the top two concepts apart.':`${scores[0].name} leads under the stated evidence and priorities.`,note:'Ratings derive from displayed term energy, expected prime-loss events and service hours—not hidden +/− judgments.',visual:{type:'selection',scores,weights,termHours,dryStarts}};
 }
 if(id==='opportunity'){
  const rooms=Math.max(1,n(s.rooms)),incidents=n(s.incidents),minutes=n(s.minutes),penalty=n(s.penalty),population=n(s.population),weeks=30,rate=incidents/rooms,annual=rate*minutes/60*penalty/1000*weeks*population,lowerIncidents=Math.max(0,incidents-1.96*Math.sqrt(incidents)),lower=lowerIncidents/rooms*minutes/60*penalty/1000*weeks*population,relative=1.96/Math.sqrt(incidents)*100;
  return {metrics:[['Estimated annual waste',round(annual,0),'kWh'],['Conservative lower bound',round(lower,0),'kWh'],['Rate uncertainty',round(relative,0),'%']],decision:incidents<20?'Extend monitoring before committing to concept work; the event count is still thin.':lower>=1000?'The conservative estimate clears 1,000 kWh/year; open a bounded concept study.':'Compare this opportunity with alternatives before committing a project.',note:`Observed ${incidents} incidents across ${rooms} room-weeks; extrapolated to ${population} fridges and ${weeks} academic weeks.`,visual:{type:'opportunity',rooms,incidents,annual,lower,threshold:1000,minutes,penalty,population}};
 }
 if(id==='concept-test'){
  const total=Math.max(1,n(s.tested)),preferred=Math.min(total,n(s.preferred)),failures=Math.min(total,n(s.failures)),interval=wilson(preferred,total),threshold=n(s.threshold)/100,success=(total-failures)/total,passesPreference=interval.low>=threshold,passesTask=success>=.9;
  return {metrics:[['Observed preference',round(interval.p*100,1),'%'],['95% interval low',round(interval.low*100,1),'%'],['Task success',round(success*100,1),'%']],decision:passesPreference&&passesTask?'The interface clears both predeclared decision gates.':interval.high<threshold||success<.8?'The concept fails at least one decision gate; revise before another test.':'The result is inconclusive; do not convert preference into a launch claim.',note:`${preferred} of ${total} preferred the single dial; ${failures} could not start a drink without coaching.`,visual:{type:'concept-test',...interval,threshold,total,preferred,success,failures}};
 }
 if(id==='architecture'){
  const modules=['Cabinet','Tub'],edges=[['Cabinet','Tub']];
  if(s.suspension==='cassette'){modules.push('Suspension cassette');edges.push(['Cabinet','Suspension cassette'],['Suspension cassette','Tub']);}else{modules[0]='Cabinet + suspension';edges[0]=['Cabinet + suspension','Tub'];}
  modules.push(s.controls==='front'?'Front control module':'Top control module');edges.push([modules[0],modules.at(-1)]);
  if(s.sensing==='distributed'){modules.push('Tub sensor','Frame sensor');edges.push(['Tub','Tub sensor'],[modules[0],'Frame sensor'],['Tub sensor',modules[modules.length-3]],['Frame sensor',modules[modules.length-3]]);}else{modules.push('Unbalance controller');edges.push(['Tub','Unbalance controller'],['Unbalance controller',modules[modules.length-2]]);}
  const serviceSteps=(s.suspension==='cassette'?3:7)+(s.controls==='front'?0:2),conflict=s.service==='high'&&s.suspension==='integral',decision=conflict?'High service priority conflicts with the integrated suspension chunk.':s.service==='high'?'The architecture supports the stated service priority; assign interface owners and verify the sequence with a technician.':'Low service priority weakens the case for added service interfaces; verify that modularity earns its complexity.';
  return {metrics:[['Product chunks',modules.length,''],['Named interfaces',edges.length,''],['Suspension service',serviceSteps,'steps']],decision,note:`Service sequence: isolate power → open ${s.controls==='front'?'front':'top'} access → remove suspension ${s.suspension==='cassette'?'cassette':'components'}.`,visual:{type:'architecture',modules,edges,service:s.service,serviceSteps,suspension:s.suspension,controls:s.controls,sensing:s.sensing}};
 }
 if(id==='robust'){
  const mass=n(s.mass),mean=4*n(s.thrust),sigma=2*n(s.sigma),required=mass*9.81+n(s.gust),z=(required-mean)/Math.max(.001,sigma),yieldRate=1-phi(z),margin=mean-required-3*sigma,reserve=(mean-required)/required*100;
  return {metrics:[['Hover yield estimate',yieldRate>.9999?'>99.99':round(yieldRate*100,2),'%'],['Three-sigma margin',round(margin,2),'N'],['Nominal thrust reserve',round(reserve,1),'%']],decision:margin>=0?'The nominal choice retains positive three-sigma vertical thrust margin.':'Noise reaches the required thrust; reduce mass or gust load, or increase and stabilize thrust.',note:'Total-thrust standard deviation is propagated from four independent rotor measurements.',visual:{type:'robust',mass,mean,sigma,required,yieldRate,margin,reserve,gust:n(s.gust)}};
 }
 if(id==='dfx'){
  const material={birch:{label:'Birch plywood',burden:1,recovery:.75},aluminum:{label:'Sheet aluminum',burden:2.8,recovery:.95},composite:{label:'Bonded composite',burden:4.2,recovery:.15}}[s.material],joint={quarter:{label:'Quarter-turn',time:.12,recovery:1},screws:{label:'Machine screws',time:.30,recovery:.95},adhesive:{label:'Adhesive',time:.50,recovery:.15}}[s.connection],panels=n(s.panels),fasteners=n(s.fasteners),assembly=panels*.25+fasteners*joint.time,service=(s.replaceable?1.2:4)+fasteners*joint.time,recovery=Math.max(0,100*material.recovery*joint.recovery*(s.replaceable?1:.82)),burden=material.burden*panels;
  return {metrics:[['Assembly touch time',round(assembly,1),'min'],['Brake-access time',round(service,1),'min'],['Recovery potential',round(recovery,0),'/ 100']],decision:service>8?'Inspection access is too slow for the stated use; reduce fastening work or isolate a service panel.':recovery<50?'Fast fabrication is being purchased with poor separation and repair access.':'The concept is plausible for a small batch; verify the time assumptions with one build.',note:`Screening basis: ${material.label} · ${joint.label} · relative material burden ${round(burden,1)}.`,visual:{type:'dfx',assembly,service,recovery,burden,material:material.label,connection:joint.label,parts:panels,joints:fasteners,replaceable:Boolean(s.replaceable)}};
 }
 if(id==='economics'){
  const serviceExpected=n(s.loss)/100*n(s.replacement),contribution=n(s.price)-n(s.unit)-serviceExpected,breakEven=contribution>0?Math.ceil(n(s.fixed)/contribution):Infinity,net=contribution*n(s.volume)-n(s.fixed);
  return {metrics:[['Contribution per trainer',round(contribution,2),'$'],['Break-even volume',Number.isFinite(breakEven)?breakEven:'—','trainers'],['Annual scenario net',round(net,0),'$']],decision:contribution<=0?'Each trainer loses money before fixed cost; revise price, unit cost or service promise.':breakEven<=n(s.volume)?'Expected annual volume clears simple break-even under these assumptions.':'Expected annual volume does not recover the fixed investment.',note:`Expected loss-and-damage service cost is $${round(serviceExpected,2)} per trainer.`,visual:{type:'economics',fixed:n(s.fixed),contribution,breakEven,volume:n(s.volume),net,serviceExpected}};
 }
 const requirement=n(s.requirement),predicted=n(s.predicted),measured=n(s.measured),sigma=n(s.sigma),repeats=n(s.repeats),upper=measured+2*sigma/Math.sqrt(repeats),margin=requirement-upper,discrepancy=Math.abs(measured-predicted),links=3+(s.calibrated?1:0)+(s.riskClosed?1:0),ready=margin>=0&&discrepancy<=2&&links===5&&repeats>=3;
 return {metrics:[['Upper-bound margin',round(margin,2),'°C'],['Model–test difference',round(discrepancy,1),'°C'],['Evidence links',links,'/ 5']],decision:ready?'The thermal claim is ready for this design review.':margin<0?'The upper confidence bound misses the outlet-temperature requirement.':'The performance result is promising, but calibration, risk or model discrepancy remains unresolved.',note:`Predicted ${predicted} °C; measured ${measured} ± ${round(2*sigma/Math.sqrt(repeats),2)} °C (approximate 95% half-width).`,visual:{type:'review',requirement,predicted,measured,sigma,repeats,upper,margin,discrepancy,calibrated:Boolean(s.calibrated),riskClosed:Boolean(s.riskClosed),links,ready}};
}
