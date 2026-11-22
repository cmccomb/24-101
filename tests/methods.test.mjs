import assert from 'node:assert/strict';
import {methods,methodFor,defaultsFor,evaluateMethod,textbook} from '../site/methods-data.js';
import {weeks,projects} from '../site/course.js';

assert.equal(methods.length,14);
assert.equal(new Set(methods.map(method=>method.id)).size,14);
assert.equal(textbook.edition,'7th edition');
assert.equal(textbook.isbn,'9781260043655');
assert.deepEqual(methods.map(method=>method.project),projects.flatMap(project=>Array(project.end-project.start+1).fill(project.id)));
assert.deepEqual(weeks.map(week=>week.methodId),methods.map(method=>method.id));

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
const test=evaluateMethod('concept-test',defaultsFor(methodFor('concept-test'))).visual;
assert.ok(test.low<test.p&&test.p<test.high);assert.ok(test.low<test.threshold&&test.high>test.threshold);
const specifications=evaluateMethod('specifications',defaultsFor(methodFor('specifications'))).visual;
assert.ok(specifications.required<specifications.damage);assert.ok(specifications.feasible);
const robust=evaluateMethod('robust',defaultsFor(methodFor('robust'))).visual;
assert.ok(robust.margin>0);assert.ok(robust.yieldRate>.99);
const economics=evaluateMethod('economics',defaultsFor(methodFor('economics'))).visual;
assert.equal(economics.contribution,38);assert.equal(economics.breakEven,79);
const review=evaluateMethod('review',{requirement:27,predicted:25.5,measured:26,sigma:.5,repeats:9,calibrated:true,riskClosed:true});
assert.equal(review.visual.ready,true);

const controlCount=methods.reduce((sum,method)=>sum+method.controls.length,0);
console.log(`Passed 14 textbook-supported system cases, ${controlCount} live controls, project mapping and independent decision checks.`);
