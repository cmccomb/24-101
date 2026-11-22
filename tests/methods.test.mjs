import assert from 'node:assert/strict';
import {methods,methodFor,defaultsFor,evaluateMethod,textbook} from '../site/methods-data.js';
import {weeks,projects} from '../site/course.js';

assert.equal(methods.length,14);
assert.equal(new Set(methods.map(method=>method.id)).size,14);
assert.equal(textbook.edition,'7th edition');
assert.equal(textbook.isbn,'9781260043655');
assert.deepEqual(methods.map(method=>method.project),projects.flatMap(project=>Array(project.end-project.start+1).fill(project.id)));
assert.deepEqual(weeks.map(week=>week.methodId),methods.map(method=>method.id));
assert.deepEqual(methods.map(method=>method.title),[
 'Opportunity sizing worksheet','Affinity diagram','House of Quality (QFD)','Critical Path Method (CPM)',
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

const critical=evaluateMethod('critical-path',defaultsFor(methodFor('critical-path'))).visual;
assert.equal(critical.total,8);assert.equal(critical.critical,'Frame');assert.equal(critical.margin,1);
const sizing=evaluateMethod('mission',defaultsFor(methodFor('mission'))).visual;
assert.equal(sizing.hours,160);assert.ok(Math.abs(sizing.material-28.8)<1e-9);assert.ok(sizing.clears);
const affinity=evaluateMethod('needs',defaultsFor(methodFor('needs'))).visual;
assert.equal(affinity.coverage,3);assert.equal(affinity.weak,0);assert.ok(affinity.fit>.8);
const qfd=evaluateMethod('prototype',defaultsFor(methodFor('prototype'))).visual;
assert.equal(qfd.scores[0].name,'Pad friction');assert.ok(qfd.gap>5);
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
console.log(`Passed 14 textbook-supported system cases, ${controlCount} live controls, project mapping and independent decision checks.`);
