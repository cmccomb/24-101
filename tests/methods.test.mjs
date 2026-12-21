import assert from 'node:assert/strict';
import {methods,methodFor,defaultsFor,evaluateMethod,textbook} from '../site/methods-data.js';
import {weeks,projects,courseMethods} from '../site/course.js';
import {demoLocation,demoURL} from '../site/demo-links.js';
import {
 needs,passes,planTests,requirementComparisons,slideRequirement,specifications,testBudget,
} from '../site/project-1/case.js';
import {checkNeed,checkRequirement} from '../site/project-1/feedback.js';
import {
 adjustedWeights,benchmarks,defaultRelationships,defaultGoals,roofPairs,targetShortfall,technicalPriorities,
} from '../site/project-1/quality-model.js';

assert.equal(courseMethods.length,14);
assert.equal(new Set(courseMethods.map(method=>method.id)).size,14);
assert.equal(textbook.edition,'7th edition');
assert.equal(textbook.isbn,'9781260043655');
assert.deepEqual(courseMethods.map(method=>method.project),projects.flatMap(project=>Array(project.end-project.start+1).fill(project.id)));
assert.deepEqual(weeks.map(week=>week.methodId),courseMethods.map(method=>method.id));
assert.deepEqual(weeks.map(week=>week.methodPath),courseMethods.map(method=>`methods/${method.id}/`));
for(const [catalogue,id,key] of [['systems','laser','speed'],['methods','product-family','wing']]){
 const canonical=demoURL(catalogue,id,new URLSearchParams({[key]:'4'}));
 const legacy=new URL(`../#${id}?${key}=4`,canonical);
 for(const url of [canonical,legacy]){
  const route=demoLocation(catalogue,url);
  assert.equal(route.id,id);
  assert.equal(route.parameters.get(key),'4');
 }
}
assert.deepEqual(courseMethods.map(method=>method.title),[
 'Interview to testable requirement','House of Quality','Prototype test coverage','Product-family architecture',
 'Design-by-analogy concept generator','Morphological chart','Pugh matrix + sensitivity check',
 'Failure Modes and Effects Analysis','Confidence-interval concept test','Design Structure Matrix (DSM)',
 'Monte Carlo robustness assessment','Design-for-assembly worksheet','Break-even + service reserve',
 'Requirements verification matrix'
]);

for(const method of methods){
 assert.equal(methodFor(method.id),method);
 assert.ok(method.title&&method.system&&method.claim&&method.chapter&&method.deliverable&&method.case&&method.evidence&&method.question&&method.limit);
 assert.ok(method.chapter.includes('Chapter'));
 assert.ok(method.deliverable.startsWith(`P${method.project}:`));
 assert.equal(method.steps.length,3);
 assert.ok(method.controls.length>=3);
 const defaults=defaultsFor(method),base=evaluateMethod(method.id,defaults),serialized=JSON.stringify(base);
 assert.equal(base.metrics.length,3);
 assert.ok(base.decision&&base.note&&base.visual.type);
 for(const [label,value,unit] of base.metrics){assert.ok(label);assert.ok(typeof value==='string'||Number.isFinite(value));assert.equal(typeof unit,'string');}
 for(const control of method.controls){
  let alternate;
  if(control.type==='range')alternate=defaults[control.key]===control.min?control.max:control.min;
  else if(control.type==='checkbox')alternate=!defaults[control.key];
  else alternate=control.options.find(option=>option.value!==defaults[control.key]).value;
  const changed=evaluateMethod(method.id,{...defaults,[control.key]:alternate});
  assert.notEqual(JSON.stringify(changed),serialized,`${method.id}.${control.key} must visibly change the output`);
 }
}

const family=evaluateMethod('product-family',defaultsFor(methodFor('product-family'))).visual;
assert.equal(family.members.length,4);assert.equal(family.adaptations,3);assert.equal(family.checks,0);
assert.deepEqual(family.allocations,{wing:'adapted',gear:'adapted',cockpit:'common',propulsion:'adapted'});
const expectedRequirement={syntax:true,condition:true,metric:true,threshold:true,units:true};
assert.deepEqual(checkRequirement(slideRequirement),expectedRequirement);
assert.deepEqual(checkRequirement(requirementComparisons[0].statement),expectedRequirement);
assert.deepEqual(checkRequirement(slideRequirement.replace('When ','After ')),{...expectedRequirement,syntax:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('10 N','20 N')),{...expectedRequirement,condition:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('dry laminate','wet laminate')),{...expectedRequirement,condition:false});
assert.deepEqual(checkRequirement(
 'When tape is pulled vertically with a force of 10 N on a horizontal dry laminate workbench, the dispenser shall slide no more than 5 mm.'
),{...expectedRequirement,condition:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('slide','vibrate')),{...expectedRequirement,metric:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('no more than 5','at least 5')),{...expectedRequirement,threshold:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('no more than 5','less than 5')),{...expectedRequirement,threshold:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('5 mm','5 cm')),{...expectedRequirement,units:false});
assert.deepEqual(checkRequirement(slideRequirement.replace('no more than 5 mm','≤ 5mm')),expectedRequirement);
assert.deepEqual(checkNeed('I need to tear tape one-handed while holding my jig.'),{task:true,constraint:true,feature:false});
assert.equal(checkNeed('I need rubber feet.').feature,true);
assert.deepEqual(requirementComparisons.map(item=>item.classification),['duplicate','overlap','distinct']);

const weights=needs.map(need=>need.weight);
const priorities=technicalPriorities(weights,defaultRelationships);
assert.deepEqual(priorities.map(spec=>spec.score),[81,59,23]);
assert.equal(priorities.find(spec=>spec.leads).id,'R1');
assert.ok(Math.abs(priorities.reduce((sum,spec)=>sum+spec.share,0)-100)<1e-9);
assert.equal(technicalPriorities([5,1,2],[[1,9,1],[9,3,0],[0,1,9]]).find(spec=>spec.leads).id,'R2');
assert.ok(technicalPriorities(weights,[[0,0,0],[0,0,0],[0,0,0]]).every(spec=>spec.share===0&&!spec.leads));
assert.deepEqual(technicalPriorities(weights,[[9,9,0],[0,0,0],[0,0,0]]).filter(spec=>spec.leads).map(spec=>spec.id),['R1','R2']);
assert.deepEqual(adjustedWeights(weights,defaultGoals),[10,8,2]);
assert.deepEqual(technicalPriorities(adjustedWeights(weights,defaultGoals),defaultRelationships).map(spec=>spec.score),[162,116,28]);
assert.deepEqual(roofPairs.map(pair=>pair.metrics.join('–')).sort(),['R1–R2','R1–R3','R2–R3']);
for (const benchmark of benchmarks) {
 assert.equal(benchmark.ratings.length,needs.length);
 assert.deepEqual(Object.keys(benchmark.estimates),specifications.map(spec=>spec.id));
}
assert.equal(targetShortfall(specifications[0],benchmarks[0].estimates.R1),3);
assert.equal(targetShortfall(specifications[0],benchmarks[1].estimates.R1),0);
assert.equal(targetShortfall(specifications[2],benchmarks[2].estimates.R3),3);

const labPlan=planTests(['pull','partner']);
assert.equal(labPlan.minutes,7);
assert.equal(labPlan.remaining,1);
assert.ok(labPlan.validatesTask);
assert.deepEqual(labPlan.coverage.filter(spec=>!spec.tests.length).map(spec=>spec.id),['R3']);
const overlappingPlan=planTests(['tear-tab','partner','partner']);
assert.equal(overlappingPlan.minutes,testBudget);
assert.deepEqual(overlappingPlan.coverage.map(spec=>spec.tests.length),[0,2,1]);
assert.equal(planTests(['tear-tab','partner','pull']).remaining,-3);
assert.equal(passes(specifications[0],7),false);
assert.equal(passes(specifications[0],5),true);
assert.equal(passes(specifications[2],14),true);
assert.equal(passes(specifications[2],11.9),false);

const test=evaluateMethod('concept-test',defaultsFor(methodFor('concept-test'))).visual;
assert.ok(test.low<test.p&&test.p<test.high);assert.ok(test.low<test.threshold&&test.high>test.threshold);
const analogy=evaluateMethod('specifications',defaultsFor(methodFor('specifications'))).visual;
assert.equal(analogy.fit,.95);assert.equal(analogy.novelty,88);assert.equal(analogy.coverage,3);
const pugh=evaluateMethod('selection',defaultsFor(methodFor('selection'))).visual;
assert.equal(pugh.concepts[0].name,'Self-priming centrifugal');assert.equal(pugh.concepts[0].score,2);
const fmea=evaluateMethod('opportunity',defaultsFor(methodFor('opportunity'))).visual;
assert.equal(fmea.rpn,294);assert.equal(fmea.residual,84);
const dsm=evaluateMethod('architecture',defaultsFor(methodFor('architecture'))).visual;
assert.equal(dsm.modules.length,5);assert.equal(dsm.edges.length,6);
const robust=evaluateMethod('robust',defaultsFor(methodFor('robust'))).visual;
assert.ok(robust.margin>0);assert.ok(robust.simulated>.99);assert.ok(robust.analytic>.99);
const dfa=evaluateMethod('dfx',defaultsFor(methodFor('dfx'))).visual;
assert.equal(dfa.efficiency,100*2/17);assert.ok(dfa.assembly<3);
const economics=evaluateMethod('economics',defaultsFor(methodFor('economics'))).visual;
assert.equal(economics.contribution,38);assert.equal(economics.breakEven,79);
const review=evaluateMethod('review',{requirement:27,predicted:25.5,measured:26,sigma:.5,repeats:9,calibrated:true,riskClosed:true});
assert.equal(review.visual.ready,true);

const controlCount=methods.reduce((sum,method)=>sum+method.controls.length,0);
console.log(`Passed Project 1 feedback, priorities and test planning, and 11 other system cases with ${controlCount} live controls.`);
